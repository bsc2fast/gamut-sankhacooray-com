// Shared recorder: one scene = one clip (picture from a CDP screencast at 1920x1080,
// sound from the page's own Web Audio output). Usage: see the scene files.
import { chromium } from 'playwright';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
export const BASE = process.env.GAMUT_URL || 'https://gamut.sankhacooray.com';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Runs in the page before its scripts: a visible cursor, and a tap on the audio output.
function inject() {
  addEventListener('DOMContentLoaded', () => {
    const c = document.createElement('div');
    c.id = '__cur';
    c.style.cssText = 'position:fixed;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(255,255,255,.9);box-shadow:0 0 0 2px rgba(0,0,0,.35),0 2px 10px rgba(0,0,0,.5);z-index:2147483647;pointer-events:none;transform:translate(640px,360px);transition:width .12s,height .12s,margin .12s,background .12s';
    document.documentElement.appendChild(c);
    addEventListener('mousemove', e => { c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; }, true);
    addEventListener('mousedown', () => { c.style.width = c.style.height = '14px'; c.style.margin = '-7px 0 0 -7px'; c.style.background = 'rgba(255,220,150,.95)'; }, true);
    addEventListener('mouseup', () => { c.style.width = c.style.height = '22px'; c.style.margin = '-11px 0 0 -11px'; c.style.background = 'rgba(255,255,255,.9)'; }, true);
  });
  const connect = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (dest, ...rest) {
    const ctx = this.context;
    if (dest === ctx.destination && !ctx.__tap) {
      ctx.__tap = ctx.createMediaStreamDestination();
      const rec = new MediaRecorder(ctx.__tap.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 256000 });
      const chunks = [];
      rec.ondataavailable = e => chunks.push(e.data);
      rec.onstart = () => { window.__audioStart = Date.now(); };
      window.__audioStop = () => new Promise(res => {
        rec.onstop = async () => {
          const buf = new Uint8Array(await new Blob(chunks).arrayBuffer());
          let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
          res(btoa(s));
        };
        rec.stop();
      });
      rec.start();
    }
    if (dest === ctx.destination && ctx.__tap) connect.call(this, ctx.__tap);
    return connect.call(this, dest, ...rest);
  };
}

export async function scene(name, hash, run, { setup, init } = {}) {
  const frames = path.join(ROOT, 'frames', name);
  rmSync(frames, { recursive: true, force: true }); mkdirSync(frames, { recursive: true });
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--force-device-scale-factor=1.5'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5, colorScheme: 'dark' });
  await ctx.addInitScript(inject);
  if (init) await ctx.addInitScript(init);
  const page = await ctx.newPage();
  await page.goto(`${BASE}/${hash}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  let pos = { x: 640, y: 360 };

  const h = {
    page, sleep,
    async move(x, y, ms = 550) {
      const n = Math.max(8, Math.round(ms / 16)), a = { ...pos };
      for (let i = 1; i <= n; i++) {
        const t = i / n, e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        await page.mouse.move(a.x + (x - a.x) * e, a.y + (y - a.y) * e);
        await sleep(ms / n);
      }
      pos = { x, y };
    },
    async at(sel, ms) {
      const loc = typeof sel === 'string' ? page.locator(sel).first() : sel;
      const b = await loc.boundingBox();
      if (!b) throw new Error('not visible: ' + sel);
      await h.move(b.x + b.width / 2, b.y + b.height / 2, ms);
    },
    async click(sel, ms) { await h.at(sel, ms); await sleep(120); await page.mouse.down(); await sleep(90); await page.mouse.up(); },
    text: (css, t) => page.locator(css, { hasText: t }).first(),
    // Computer-keyboard scale degrees: '135' plays degrees 1, 3 and 5.
    async keys(seq, gap = 170) { for (const k of seq) { await page.keyboard.press(k); await sleep(gap); } },
  };
  if (setup) await setup(h);
  await sleep(400);

  const cdp = await ctx.newCDPSession(page);
  const shots = []; let n = 0;
  cdp.on('Page.screencastFrame', f => {
    const file = path.join(frames, String(n++).padStart(5, '0') + '.jpg');
    writeFileSync(file, Buffer.from(f.data, 'base64'));
    shots.push({ file, t: f.metadata.timestamp * 1000 });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, everyNthFrame: 1 });
  await sleep(250);
  const t0 = Date.now();
  await run(h);
  const t1 = Date.now();
  await sleep(150);
  await cdp.send('Page.stopScreencast');
  const audioStart = await page.evaluate(() => window.__audioStart || 0);
  const b64 = audioStart ? await page.evaluate(() => window.__audioStop()) : null;
  await browser.close();

  // Frames -> constant 30 fps clip covering [t0, t1].
  const use = shots.filter(s => s.t <= t1);
  let first = 0; while (first + 1 < use.length && use[first + 1].t <= t0) first++;
  const list = [];
  for (let i = first; i < use.length; i++) {
    const start = Math.max(use[i].t, t0), end = i + 1 < use.length ? use[i + 1].t : t1;
    if (end > start) list.push(`file '${use[i].file}'\nduration ${((end - start) / 1000).toFixed(4)}`);
  }
  list.push(`file '${use[use.length - 1].file}'`);
  const listFile = path.join(frames, 'list.txt'); writeFileSync(listFile, list.join('\n'));
  const dur = (t1 - t0) / 1000, out = path.join(ROOT, 'clips', name + '.mp4');
  const args = ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', listFile];
  if (b64) {
    const webm = path.join(frames, 'audio.webm'); writeFileSync(webm, Buffer.from(b64, 'base64'));
    const off = (audioStart - t0) / 1000; // audio began this long after the clip start (negative: before)
    args.push(...(off < 0 ? ['-ss', String(-off)] : []), '-i', webm);
    args.push('-af', `${off > 0 ? `adelay=${Math.round(off * 1000)}:all=1,` : ''}apad`, '-c:a', 'aac', '-b:a', '256k');
  } else args.push('-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-c:a', 'aac');
  args.push('-vf', 'fps=30,scale=1920:1080:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-t', dur.toFixed(3), out);
  execFileSync('ffmpeg', args, { stdio: 'inherit' });
  const fps = (use.length - first) / dur;
  console.log(`${name}: ${dur.toFixed(2)} s, ${use.length - first} frames captured (${fps.toFixed(1)} fps), audio ${b64 ? 'yes' : 'none'} -> ${out}`);
}
