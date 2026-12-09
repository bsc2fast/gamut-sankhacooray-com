"""Narration: one WAV per line in content.json -> voice/<scene>.wav, lengths in voice/durations.json.
Local Kokoro speech (kokoro-onnx, Apache-2.0); nothing leaves this machine.
Run from the teaser folder:  .venv-tts/bin/python voice/make.py
"""
import json, pathlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

here = pathlib.Path(__file__).parent
v = json.loads((here.parent / "content.json").read_text())["voice"]
k = Kokoro(str(here / "models/kokoro-v1.0.onnx"), str(here / "models/voices-v1.0.bin"))
out = {}
for scene, text in v["lines"].items():
    samples, sr = k.create(text, voice=v["name"], speed=v["speed"], lang=v["lang"])
    # Trim silence at both ends so a line starts exactly where it is placed.
    loud = np.where(np.abs(samples) > 0.01)[0]
    samples = samples[max(0, loud[0] - int(0.03 * sr)): loud[-1] + int(0.12 * sr)]
    sf.write(here / f"{scene}.wav", samples, sr)
    out[scene] = round(len(samples) / sr, 3)
    print(f"{scene:8} {out[scene]:5.2f} s  {text}")
(here / "durations.json").write_text(json.dumps(out, indent=2))
