// Scene 5: draw a shape. Start from the major pentatonic, add F then B: the plate names each result.
import { scene } from './lib.mjs';
await scene('06-draw', '#major-pent/C', async h => {
  await h.sleep(200);
  await h.click('#edit-btn', 600);
  await h.sleep(400);
  const hit = pc => h.page.locator('#wheel .w-hit').nth(pc);
  await h.click(hit(5), 700);   // F
  await h.sleep(1100);
  await h.click(hit(11), 700);  // B
  await h.sleep(1100);
  await h.click(hit(4), 600);   // E off
  await h.sleep(500);
  await h.click(hit(3), 500);   // E flat on
  await h.sleep(1500);
});
