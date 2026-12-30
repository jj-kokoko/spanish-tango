"""変わった文だけ音声を作り直し、audio*.json と texts.json を更新する。

  .venv/bin/python tools/audio/generate.py              文が変わったもの・足りないものを作る
  .venv/bin/python tools/audio/generate.py --list       作る対象を見るだけ
  .venv/bin/python tools/audio/generate.py w0563 p0394  指定したものを作り直す
  .venv/bin/python tools/audio/generate.py --check x0027 今の音声を聞き取らせて、文と比べるだけ

声はラテンアメリカ発音（es-419）、話者28。作るたびに音声認識で聞き取り、文に一番近いものを採用する。
短い単語は正しくても点が低く出るので、0.8未満は必ず人が聞いて決める。
"""
import argparse, base64, difflib, json, pathlib, re, subprocess, unicodedata
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[2]
MODELS = ROOT / ".audio"
TEXTS = ROOT / "tools/audio/texts.json"
PER_FILE = 25


def pack_path(key):
    return ROOT / f"audio{(int(key[1:]) - 1) // PER_FILE}.json"


def load_pack(path):
    return json.loads(path.read_text())[0] if path.exists() else {}


def normal(text):
    text = unicodedata.normalize("NFD", text.lower().replace("ñ", "\0")).replace("\0", "n")
    return re.sub(r"[^a-z0-9 ]", "", text).strip()


def ffmpeg(args, data):
    return subprocess.run(["ffmpeg", "-loglevel", "error", *args], input=data, capture_output=True, check=True).stdout


class Voice:
    def __init__(self):
        import sherpa_onnx as s
        m = MODELS / "kokoro-multi-lang-v1_0"
        self.tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=2, kokoro=s.OfflineTtsKokoroModelConfig(
            model=str(m / "model.onnx"), voices=str(m / "voices.bin"), tokens=str(m / "tokens.txt"), data_dir=str(m / "espeak-ng-data"), lang="es-419"))))

    def say(self, text, speed):
        a = self.tts.generate(text, sid=28, speed=speed)
        y = np.array(a.samples, dtype=np.float32)
        loud = np.where(abs(y) > .02 * abs(y).max())[0]
        y = y[max(0, loud[0] - 800):loud[-1] + 1500]
        y = y / abs(y).max() * .89
        return np.concatenate([np.zeros(2400), y, np.zeros(4000)]).astype(np.float32), a.sample_rate


class Ear:
    def __init__(self):
        import sherpa_onnx as s
        w = str(MODELS / "sherpa-onnx-whisper-small/small")
        self.asr = s.OfflineRecognizer.from_whisper(encoder=w + "-encoder.int8.onnx", decoder=w + "-decoder.int8.onnx", tokens=w + "-tokens.txt", language="es", num_threads=2)

    def score(self, wave, rate, text):
        q = self.asr.create_stream()
        q.accept_waveform(rate, wave)
        self.asr.decode_stream(q)
        heard = q.result.text.strip()
        return difflib.SequenceMatcher(None, normal(heard), normal(text)).ratio(), heard


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("keys", nargs="*")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    need = json.loads(subprocess.run(["node", str(ROOT / "tools/words.mjs")], capture_output=True, check=True).stdout)["audio"]
    have = json.loads(TEXTS.read_text()) if TEXTS.exists() else {}
    packs = {}
    pack = lambda k: packs.setdefault(pack_path(k), load_pack(pack_path(k)))
    unknown = [k for k in a.keys if k not in need]
    if unknown:
        ap.error(f"使われていないキー: {' '.join(unknown)}")
    todo = a.keys or [k for k in need if have.get(k) != need[k] or k not in pack(k)]
    print(f"対象 {len(todo)} 件")
    if a.list:
        for k in todo:
            print(k, need[k])
        return
    if not todo:
        return
    ear, low = Ear(), []
    if a.check:
        for k in todo:
            raw = ffmpeg(["-i", "-", "-f", "f32le", "-ar", "16000", "-ac", "1", "-"], base64.b64decode(pack(k)[k]))
            z, heard = ear.score(np.frombuffer(raw, dtype=np.float32), 16000, need[k])
            print(k, f"{z:.2f}", need[k], "→", heard, sep="\t")
        return
    voice = Voice()
    for k in todo:
        text, best = need[k], None
        tries = [(text, .9), (text + ".", .8), (text, 1)] if k[0] == "w" else [(text, .9), (text, 1), (text, .8)]
        for t, speed in tries:
            wave, rate = voice.say(t, speed)
            z, heard = ear.score(wave, rate, text)
            if best is None or z > best[0]:
                best = (z, wave, rate, heard)
            if z == 1:
                break
        z, wave, rate, heard = best
        mp3 = ffmpeg(["-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-", "-b:a", "40k", "-f", "mp3", "-"], wave.tobytes())
        pack(k)[k] = base64.b64encode(mp3).decode()
        have[k] = text
        print(k, f"{z:.2f}", text, "→", heard, sep="\t", flush=True)
        if z < .8:
            low.append(k)
        # 途中で止めても、できた分は残るようにする
        pack_path(k).write_text(json.dumps([pack(k)], separators=(",\n", ": ")))
        order = {key: i for i, key in enumerate(need)}
        kept = sorted((key for key in have if key in need), key=order.get)
        TEXTS.write_text("{\n" + ",\n".join(f"{json.dumps(key)}: {json.dumps(have[key], ensure_ascii=False)}" for key in kept) + "\n}\n")
    print("\nsw.js の VERSION を変えてください。" + (f" 人が聞いて確認するもの: {' '.join(low)}" if low else ""))


if __name__ == "__main__":
    main()
