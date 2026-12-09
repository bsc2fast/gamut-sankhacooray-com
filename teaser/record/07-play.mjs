// Scene 6: play along. A simulated MIDI keyboard plays a C major run into Maqam Hijaz; Snap bends the wrong keys.
import { scene } from './lib.mjs';
function midiStub() {
  const input = { name: 'Digital Keyboard', state: 'connected', manufacturer: 'Demo' };
  const output = { name: 'Digital Keyboard', state: 'connected', manufacturer: 'Demo', send() {} };
  window.__midiIn = input;
  navigator.requestMIDIAccess = async () => ({ inputs: new Map([['i', input]]), outputs: new Map([['o', output]]) });
}
await scene('07-play', '#hijaz/C', async h => {
  const key = async (n, ms = 190) => {
    await h.page.evaluate(n => window.__midiIn.onmidimessage({ data: new Uint8Array([0x90, n, 96]) }), n);
    await h.sleep(ms);
    await h.page.evaluate(n => window.__midiIn.onmidimessage({ data: new Uint8Array([0x80, n, 0]) }), n);
  };
  await h.sleep(500);
  for (const n of [60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62, 60]) await key(n);
  await h.sleep(400);
  await h.click('#thru-btn', 600);
  await h.sleep(1400);
}, { init: midiStub, setup: async h => { await h.page.evaluate(() => localStorage.setItem('gamut-assist', JSON.stringify({ mode: 'snap', follow: false, thru: false }))); await h.page.reload({ waitUntil: 'networkidle' }); await h.page.locator('#assist-btn').click(); await h.page.locator('#midi-connect').click(); await h.page.mouse.move(640, 640); } });
