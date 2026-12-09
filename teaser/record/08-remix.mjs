// Scene 7: remix a song. Happy Birthday in major, then flipped to Phrygian dominant while it plays.
import { scene } from './lib.mjs';
await scene('08-remix', '#ionian/C/flamenco', async h => {
  await h.sleep(200);
  await h.click('#song-btn', 600);
  await h.sleep(600);
  await h.click('#song-demo', 600);
  await h.sleep(500);
  await h.click('#play-btn', 600);
  await h.sleep(3600);
  await h.click(h.text('#scales .chip', 'Phrygian dominant'), 700);
  await h.move(700, 330, 600);
  await h.sleep(4800);
});
