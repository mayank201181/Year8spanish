#!/usr/bin/env python3
"""Build public/lessons/claude-sitcom.html: the Claude-inspired Sitcom episode guide for Year 8 Spanish."""
import glob, html, json, os, re, sys

ENGINE = os.path.dirname(os.path.abspath(__file__))
LESSONS = os.path.dirname(ENGINE)
REPO = os.path.dirname(LESSONS)
sys.path.insert(0, ENGINE)
from build import load_script  # noqa: E402

STRAND = {
    "mi-casa": "Home",
    "mi-dormitorio": "Home",
    "rutina-diaria": "Home",
    "donde-vivo": "Home",
    "deportes": "FreeTime",
    "tiempo-libre": "FreeTime",
    "tareas": "FreeTime",
    "el-tiempo": "MyTown",
    "la-ciudad": "MyTown",
    "mi-ciudad": "MyTown",
    "presente": "Grammar",
    "futuro-inmediato": "Grammar",
    "preterito": "Grammar",
}

STRAND_LABEL = {
    "Home": "Home & Routine",
    "FreeTime": "Free Time",
    "MyTown": "My Town",
    "Grammar": "Grammar",
}


def main():
    eps = []
    for d in sorted(glob.glob(os.path.join(LESSONS, "sitcom-*"))):
        topic = os.path.basename(d)
        if not os.path.exists(os.path.join(REPO, "public", "lessons", f"{topic}.html")):
            continue
        meta = load_script(topic).META
        tl = json.load(open(os.path.join(d, "timeline.json")))
        m = re.search(r"Ep (\d+) · (.+)$", meta["kicker"])
        ep, subject_name = (int(m.group(1)), m.group(2)) if m else (len(eps) + 1, meta["name"])
        lab = meta.get("lab", topic[7:])
        words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"]
        n_ch = len(tl["chapters"])
        ch_word = words[n_ch] if n_ch < len(words) else str(n_ch)
        area = STRAND.get(lab, "Home")
        eps.append(dict(
            ep=ep, topic=topic, lab=lab, show=meta["name"], subject=subject_name,
            dek=meta["dek"].replace("{chapters}", ch_word),
            minutes=max(1, round(tl["total"] / 60)), area=area, label=STRAND_LABEL.get(area, area),
        ))
    eps.sort(key=lambda e: e["ep"])
    esc = lambda s: html.escape(s, quote=True)
    cards = "\n".join(f'''<a class="ep {e['area'].lower()}" href="/lessons/{e['topic']}.html">
  <span class="num">Ep {e['ep']} · 🎬 Claude-inspired</span>
  <span class="show">{esc(e['show'])}</span>
  <span class="topic">{esc(e['subject'])} · {esc(e['label'])}</span>
  <span class="dek">{esc(e['dek'])}</span>
  <span class="len">▶ {e['minutes']} min</span>
</a>''' for e in eps)
    doc = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Claude-inspired Sitcom · Year 8 Spanish episode guide</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Atkinson+Hyperlegible+Next:wght@400;700&display=swap" rel="stylesheet">
<style>
:root {{ --bg:#121324; --card:#1B1F3B; --line:#3A3E6E; --ink:#FFF7EB; --muted:#BFC4D9; --accent:#F5B731; }}
* {{ box-sizing:border-box; }}
body {{ margin:0; background:var(--bg); color:var(--ink); font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif; }}
main {{ max-width:1100px; margin:0 auto; padding:32px 16px 64px; }}
.kicker {{ color:var(--accent); font-weight:700; letter-spacing:.08em; text-transform:uppercase; font-size:14px; }}
h1 {{ font-family:Fredoka,system-ui,sans-serif; font-size:clamp(34px,6vw,56px); margin:6px 0 8px; }}
p.lede {{ color:var(--muted); max-width:740px; font-size:18px; line-height:1.5; margin:0 0 28px; }}
.grid {{ display:grid; gap:14px; grid-template-columns:repeat(auto-fill,minmax(250px,1fr)); }}
.ep {{ display:flex; flex-direction:column; gap:6px; padding:18px; border-radius:18px; background:var(--card); border:1px solid var(--line); color:inherit; text-decoration:none; border-top:5px solid #F5B731; transition:transform .15s; }}
.ep.home {{ border-top-color:#5AB4E0; }} .ep.freetime {{ border-top-color:#F5B731; }} .ep.mytown {{ border-top-color:#2EC4B6; }} .ep.grammar {{ border-top-color:#A882FF; }}
.ep:hover, .ep:focus-visible {{ transform:translateY(-3px); outline:2px solid var(--accent); outline-offset:2px; }}
.num {{ font-size:13px; font-weight:700; color:var(--muted); text-transform:uppercase; letter-spacing:.06em; }}
.show {{ font-family:Fredoka,system-ui,sans-serif; font-size:24px; font-weight:700; line-height:1.15; }}
.topic {{ font-weight:700; color:#FFE45C; font-size:15px; }}
.dek {{ color:var(--muted); font-size:15px; line-height:1.45; flex:1; }}
.len {{ font-weight:700; font-size:14px; }}
a.back {{ color:var(--muted); font-size:15px; }}
</style>
</head>
<body>
<main>
<a class="back" href="/">← Year 8 Spanish</a>
<p class="kicker">🎬 Claude-inspired Sitcom · {len(eps)} episode{"s" if len(eps) != 1 else ""}</p>
<h1>¡No Me Digas!</h1>
<p class="lede">Mockumentary Spanish comedies built in the Year 8 Claude Sitcom format — Room S3 at Marina Cove School, Singapore, with verb tables, accents, extended sentences and exam traps straight from the study guide.</p>
<div class="grid">
{cards}
</div>
</main>
</body>
</html>
'''
    out = os.path.join(REPO, "public", "lessons", "claude-sitcom.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w").write(doc)
    print(f"wrote {out}: {len(eps)} episodes")


if __name__ == "__main__":
    main()
