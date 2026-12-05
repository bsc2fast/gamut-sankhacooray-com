# Gamut

Scales of the world on one chromatic wheel. Each scale is drawn as a polygon
(C on top) over a cinematic landscape from its homeland, and every scale is
playable with synthesised voices (pluck, koto, gamelan bell, reed, keys) and a
tanpura or pad drone.

Live: https://gamut.sankhacooray.com

- About 250 scales across 12 regions: Western modes, blues (including microtonal
  blue notes), jazz, Arabic maqamat, Persian dastgahs and a Turkish makam with
  true quarter tones, folk Europe (klezmer, Greek dromoi, Gaelic hexatonics),
  Hindustani thaats and some forty ragas grouped by time of day, all 72
  Carnatic melakartas plus well-known janya ragas, China and Korea, Japan,
  Southeast Asia (pelog and its pathet, slendro, Thai 7-equal), Africa
  (Ethiopian qenet, kora, mbira, Gnawa, Chopi) and symmetric scales.
- Long regions are split into sub-tabs (thaats and ragas by time of day;
  melakartas and janyas; quarter-tone and 12-tone maqamat) so the list never
  scrolls.
- "Same shape elsewhere" links scales with identical notes or modes across
  cultures (Kafi = Dorian = Kharaharapriya).
- "Draw a shape" lets you tap sockets to add notes and tap lit notes to remove
  them, building a scale and seeing what it is called around the world.

- "Genre" in the left pane lists scales by the music that uses them (jazz,
  metal, flamenco, klezmer, Indian film music and 14 more), each with a line
  on how the genre uses it.

- "Play along" connects a MIDI keyboard (Chrome, Edge, Firefox). Keys outside
  the scale can snap to the nearest scale note, stay silent, or sound as
  played; white keys can play any scale in order; and a Fading guide withdraws
  the help as you improve. A piano diagram shows what every key will sound.
  "Sound from keyboard" turns the keyboard's Local Control off and plays the
  corrected notes back on its own voice (quarter tones round to the nearest key).

- "Sources" (book button or I) shows what the scale data rests on: fact
  cards by topic with numbered citations, the corrections made in the
  research pass, what is still a guess, and the reference list.

- "Remix a song" (experimental) loads a MIDI file, notes exported from Cadence,
  or the built-in Happy Birthday, shows the scale of each stretch on a
  timeline, and replays it through the synths in any other scale: major turned
  minor, a pop tune in Hijaz. See docs/REMIX.md.

## Layout

```
public/
  index.html          shell + share metadata
  css/app.css         theme tokens (light/dark), floating panes, wheel styles
  js/scales.js        scale data, melakarta generator, cross-culture matching
  js/audio.js         Web Audio engine (MIDI-number API, microtone-safe)
  js/assist.js        play-along key mapping, assist modes, fading guide
  js/midi.js          Web MIDI input, and thru back to the keyboard
  js/remap.js         scale-to-scale note mapping, key detection (pure logic)
  js/songfile.js      song input: Cadence note export, MIDI file parser, demo
  js/song.js          remix player: scheduler, timeline dock
  js/sources.js       Sources view: REFS (references), KNOW (fact cards), paging
  js/wheel.js         SVG chromatic wheel with morphing polygon
  js/scene.js         procedural landscapes, particles, camera drift
  js/app.js           state, UI, keyboard, URL hash (#hijaz/D)
scripts/shoot.mjs     headless Chrome screenshots + console errors
```

## Run locally

```
cd public && python3 -m http.server 8810 --bind 127.0.0.1
```

## Hue lights

Philips Hue lamps on the same network take each scene's colours and flash with
every note.

```
node scripts/hue-relay.mjs      # reads ~/.config/hue/bridge.json
```

Then open https://gamut.sankhacooray.com/?hue in Chrome and allow local network
access if asked. Shift+H toggles the lights.

## Deploy

Cloudflare Worker `gamut-sankhacooray` (static assets only):

```
CLOUDFLARE_ACCOUNT_ID=9a1da48a0f61e7cebcba39517856d87e npx wrangler deploy
```

## Docs

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how each module works, the data format, how to add a scale, region or scene, and testing pitfalls
- [docs/ASSIST.md](docs/ASSIST.md): the play-along modes, the research behind fading help, and how it differs from existing scale modes
- [docs/GENRES.md](docs/GENRES.md): scales by genre, the rules for the lists, what the research says and its sources
- [docs/REMIX.md](docs/REMIX.md): the song remix player, how notes are mapped from one scale to another and why
- [docs/SOURCES.md](docs/SOURCES.md): the research pass on the scale data, what was corrected, what is still unverified
- [docs/ROADMAP.md](docs/ROADMAP.md): the MIDI plan (input quantised to the scale, output with pitch-bend microtones), other ideas and known limits
