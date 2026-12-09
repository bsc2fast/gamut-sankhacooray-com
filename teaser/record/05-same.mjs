// Scene 4: same shape elsewhere. Dorian = Kafi = Kharaharapriya: the polygon stays, the place changes.
import { scene } from './lib.mjs';
await scene('05-same', '#dorian/C', async h => {
  await h.sleep(200);
  await h.keys('1357', 170);
  await h.click(h.text('#matches .chip', 'Kafi'), 600);
  await h.sleep(300);
  await h.keys('1357', 170);
  await h.sleep(500);
  await h.click(h.text('#matches .chip', 'Kharaharapriya'), 600);
  await h.sleep(300);
  await h.keys('1357', 170);
  await h.sleep(1200);
});
