// Scene 8: sources and themes.
import { scene } from './lib.mjs';
await scene('09-sources', '#rast/C', async h => {
  await h.sleep(200);
  await h.click('#sources-btn', 600);
  await h.sleep(2200);
  await h.page.keyboard.press('Escape');
  await h.sleep(500);
  await h.click('#theme-btn', 600);
  await h.move(900, 620, 500);
  await h.sleep(1800);
});
