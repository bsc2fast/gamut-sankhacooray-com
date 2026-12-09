"""Narration with ElevenLabs: the whole script is spoken in one request, so each line follows on
from the last, then cut into voice/<scene>.wav with lengths in voice/durations.json.
The text goes to api.elevenlabs.io. Key: ~/.config/elevenlabs/key (never in the repo).
Voice and model come from content.json -> voice.eleven {voiceId, model, seed?}.
Run from the teaser folder:  python3 voice/make_eleven.py
"""
import base64, json, os, pathlib, subprocess, sys, urllib.request

here = pathlib.Path(__file__).parent
v = json.loads((here.parent / "content.json").read_text())["voice"]
el = v["eleven"]
key = open(os.path.expanduser("~/.config/elevenlabs/key")).read().strip()

scenes = list(v["lines"])
SEP = "\n\n"
text, spans, pos = "", [], 0
for s in scenes:
    line = v["lines"][s]
    spans.append((pos, pos + len(line)))
    pos += len(line) + len(SEP)
text = SEP.join(v["lines"][s] for s in scenes)

body = {"text": text, "model_id": el["model"]}
if "seed" in el:
    body["seed"] = el["seed"]
req = urllib.request.Request(
    f"https://api.elevenlabs.io/v1/text-to-speech/{el['voiceId']}/with-timestamps?output_format=mp3_44100_128",
    data=json.dumps(body).encode(), headers={"xi-api-key": key, "Content-Type": "application/json"})
full = here / "full.mp3"
if "--recut" in sys.argv:  # cut the saved take again; no request, no credits
    al = json.loads((here / "alignment.json").read_text())
else:
    with urllib.request.urlopen(req, timeout=300) as f:
        res = json.load(f)
        print("credits used:", f.headers.get("character-cost"))
    al = res["alignment"]
    full.write_bytes(base64.b64decode(res["audio_base64"]))
    (here / "alignment.json").write_text(json.dumps(al))
assert "".join(al["characters"]) == text, "alignment text differs from the script"
t0, t1 = al["character_start_times_seconds"], al["character_end_times_seconds"]

out = {}
for i, s in enumerate(scenes):
    a, b = spans[i]
    start, end = t0[a], t1[b - 1]
    # Keep a little air around the line, but never reach into the neighbouring line.
    lo = max(start - 0.05, (t1[spans[i - 1][1] - 1] + start) / 2 if i else 0)
    hi = min(end + 0.25, (end + t0[spans[i + 1][0]]) / 2 if i + 1 < len(scenes) else end + 0.25)
    d = hi - lo
    # Trim inside the filter chain and reset the clock, so the fades are timed from the cut, not from the full take.
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(full),
                    "-af", f"atrim={lo:.3f}:{hi:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={d - 0.06:.3f}:d=0.06",
                    "-ac", "1", "-ar", "44100", str(here / f"{s}.wav")], check=True)
    out[s] = round(d, 3)
    print(f"{s:8} {d:5.2f} s  {v['lines'][s]}")
(here / "durations.json").write_text(json.dumps(out, indent=2))
