# Gamut teaser: storyboard

Built 2026-12-08: 58 s · 16:9 at 1920×1080, 30 fps · dark theme · recorded from the live site.
Sound: Gamut's own notes over a quiet C drone pad (option C). Every scene is on root C so the pad fits.
Actual shot timings are in `timeline.json`; all on-screen text is in `content.json`.

Changes from the plan below: the genre scene shows Klezmer, Ethio-jazz and Indian film (three different
landscapes; Flamenco and Metal looked the same), the remix scene flips Major to Phrygian dominant, and
scene 8 has two captions ("Every fact has a source", "Light and dark themes").

| # | Scene | On-screen action | Caption | Time |
|---|---|---|---|---|
| 0 | Title card | Gamut logo over the gold wheel, fading in | **Gamut** · Scales of the world | 3 s |
| 1 | A scale is a shape | Major on the wheel, press "Hear this scale", notes light in turn; switch to Maqam Hijaz and the polygon and landscape change | Every scale is a shape you can hear | 5 s |
| 2 | Around the world | World tab: Japan (In scale), Hindustani (Yaman), Arabic (Rast, quarter tones sit between sockets), Southeast Asia (Pelog). Landscape and colour change each time | 250 scales · 12 regions · true quarter tones | 7 s |
| 3 | By genre | Genre tab: Flamenco, then Metal, then Indian film; the caption under the wheel explains each | Or browse by genre: 19 of them | 5 s |
| 4 | Same shape elsewhere | Dorian, then click Kafi and Kharaharapriya in "Same shape elsewhere"; the polygon stays, the landscape changes | One shape, many names | 4 s |
| 5 | Draw a shape | Turn on "Draw a shape", tap sockets; the name of the scale appears on the plate | Draw a shape. See what the world calls it | 4 s |
| 6 | Play along | Open Play along; pick Snap; keys light as a keyboard plays, wrong keys bend to the scale; "Sound from keyboard" switches on | Play along on a MIDI keyboard. Wrong notes snap to the scale | 6 s |
| 7 | Remix a song | Open Remix, load the Happy Birthday demo, switch the scale to Hijaz while the piano roll plays | Remix any song into another scale | 5 s |
| 8 | Sources and themes | Sources view opens for a moment, then the theme switches to light | Every fact has a source | 3 s |
| 9 | End card | Logo, wheel, address | gamut.sankhacooray.com · Free, in your browser | 3 s |

## Left out

- Hue lights: they change real lamps, which a screen recording cannot show.
- The drone, tempo, voice and run-pattern controls: visible in passing, no scene of their own.
- The Cadence hand-off for Remix: needs a second app on screen.

## Notes

- Scene 6 uses a simulated MIDI keyboard (scripted key presses), since a recording script cannot play a real one.
- No customer data appears anywhere; Gamut has no accounts.

## Decision needed: sound

Gamut is a sound app, and the recording tool captures picture only.

- **A. Music track only (the skill's default).** A background track; the scales themselves are not heard.
- **B. Gamut's own sound, no music.** I capture what the app plays in each scene and lay it under the picture. The teaser sounds like the product. More work, and scene cuts follow the notes, not a beat.
- **C. Both.** A quiet pad or drone track under Gamut's own notes.

## Narration (9 Dec 2026)

Voice: ElevenLabs "Lily", model eleven_v3, set in content.json -> voice.eleven. `python3 voice/make_eleven.py` speaks the whole script in one request and cuts it into voice/<scene>.wav (key in ~/.config/elevenlabs/key; the script text goes to ElevenLabs). The earlier Kokoro lines are kept in voice/kokoro/. Outputs: out/*-teaser-lily.mp4.
