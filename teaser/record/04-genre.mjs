// Scene 3: browse by genre. Klezmer, Ethio-jazz, Indian film: three genres, three landscapes.
import { scene } from './lib.mjs';
await scene('04-genre', '#dorian/C', async h => {
  await h.sleep(200);
  for (const g of ['Klezmer', 'Ethio-jazz', 'Indian film']) {
    await h.click('#tab-genre', 500);
    await h.sleep(350);
    await h.click(h.text('#genres .chip', g), 450);
    await h.sleep(250);
    await h.keys('1234', 170);
    await h.sleep(700);
  }
  await h.sleep(400);
});
