// Scene 2: around the world. Step down the region list; each region sounds three notes in its own voice.
import { scene } from './lib.mjs';
await scene('03-world', '#lydian-dominant/C', async h => {
  await h.sleep(300);
  for (let i = 0; i < 8; i++) {
    await h.page.keyboard.press('ArrowDown');
    await h.sleep(260);
    await h.keys('135', 190);
    await h.sleep(330);
  }
  await h.sleep(500);
}, { setup: async h => { await h.page.locator('#tab-world').click(); await h.page.mouse.move(700, 640); } });
