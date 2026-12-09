// Scene 1a: a scale is a shape you can hear. Major runs up.
import { scene } from './lib.mjs';
await scene('01-shape', '#ionian/C', async h => {
  await h.sleep(300);
  await h.click('#play-btn', 600);
  await h.move(900, 600, 600);
  await h.sleep(3600);
}, { setup: async h => { await h.page.locator('#patterns button', { hasText: /^Up$/ }).click(); await h.page.mouse.move(640, 360); } });
