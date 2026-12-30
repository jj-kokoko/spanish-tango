"""words.js のスペイン語を辞書と機械的に照合する。

  python3 tools/spanish/check.py        全部
  python3 tools/spanish/check.py 601    601番以降だけ

出てきたものは「間違い」ではなく「人が見直す候補」。何も出なくても、自然さや日本語訳の正しさは保証しない。
"""
import collections, csv, json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
DATA = ROOT / ".cache/spanish_data"
if not DATA.exists():
    sys.exit("先に bash tools/spanish/setup.sh を実行してください。")
start = int(sys.argv[1]) if len(sys.argv) > 1 else 1
words = json.loads(subprocess.run(["node", str(ROOT / "tools/words.mjs")], capture_output=True, check=True).stdout)["words"]

gender = collections.defaultdict(set)
heads = set()
for block in (DATA / "es-en.data").read_text().split("_____\n"):
    lines = block.split("\n")
    heads.add(lines[0])
    pos = ""
    for line in lines[1:]:
        s = line.strip()
        if line.startswith("pos:"):
            pos = s[4:].strip()
        elif s.startswith("g:") and pos in ("n", "prop"):
            gender[lines[0]].add(s[2:].strip())
forms = collections.defaultdict(set)
for r in csv.reader((DATA / "es_allforms.csv").open()):
    if len(r) >= 3:
        for lemma in r[2].split("|"):
            forms[r[0].lower()].add((r[1], lemma))

ARTICLE = {"el": "m", "los": "m", "la": "f", "las": "f"}
END = {"yo": "o|oy|é", "tú": "s", "usted": "a|e", "él / ella": "a|e", "nosotros": "mos", "ellos": "n"}
found = 0


def report(w, kind, detail):
    global found
    found += 1
    print(f"No.{w['no']}\t{kind}\t{detail}")


def split(x):
    x = re.sub(r"（.*?）", "", x).strip()
    m = re.match(r"^(el|la|los|las) (.+)$", x)
    return (m[1], m[2]) if m else ("", x)


def lemmas(x):
    return {x} & heads | {l for _, l in forms.get(x.lower(), ())}


for w in words:
    if w["no"] < start:
        continue
    for field in ("es", "syn", "ant"):
        for item in filter(None, re.split(r"[,、/]", w[field])):
            art, base = split(item)
            ls = lemmas(base) or lemmas(base.split()[0]) or lemmas(re.sub("se$", "", base))
            if not ls:
                report(w, "辞書にない", f"{field}: {item.strip()}")
            elif art and not any(ARTICLE[art] in g for l in ls | {base} for g in gender.get(l, ())):
                report(w, "性を確認", f"{field}: {item.strip()} 辞書={sorted({g for l in ls for g in gender.get(l, ())})}")
    for field in ("ph", "ex"):
        for t in re.findall(r"[a-záéíóúñü]+", w[field].lower()):
            if t not in forms and t not in heads:
                report(w, "見慣れない綴り", f"{t}: {w[field]}")
    if w["who"]:
        verb = re.search(r"\*(.+?)\*", w["ph"])[1].lower().split()
        inf = {w["es"], re.sub("se$", "", w["es"])}
        if not inf & {l for p, l in forms.get(verb[-1], ()) if p == "v"}:
            report(w, "活用の元を確認", f"{verb[-1]} ← {w['es']}")
        if not re.search(f"({END[w['who']]})$", verb[-1]):
            report(w, "主語を確認", f"{' '.join(verb)}（{w['who']}）")
        if w["es"].endswith("se") and verb[0] not in ("me", "te", "se", "nos"):
            report(w, "再帰代名詞がない", w["ph"])
print(f"\n見直す候補 {found} 件")
