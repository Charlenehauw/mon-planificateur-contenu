"""Génère les reels HWL en motion design (1080x1920) à partir d'une spec JSON.

Usage : python3 reels.py spec.json sortie.mp4 [--frames dossier_captures]
Chaque scène : {"dur": secondes, "type": hook|text|list|notifs|big|quiz|cta, ...}
Le HTML expose render(t) ; capture image par image avec Playwright puis ffmpeg (H.264).
"""
import json, sys, pathlib, subprocess
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).parent
FONTS = ROOT / "node_modules/@fontsource"
FPS = 30

def ff(fam, path, w, style="normal"):
    return f"@font-face{{font-family:'{fam}';src:url('file://{FONTS / path}') format('woff2');font-weight:{w};font-style:{style};}}"

CSS = "".join([
    ff("Anton", "anton/files/anton-latin-400-normal.woff2", 400),
    ff("Playfair", "playfair-display/files/playfair-display-latin-400-italic.woff2", 400, "italic"),
    ff("Inter", "inter/files/inter-latin-400-normal.woff2", 400),
    ff("Inter", "inter/files/inter-latin-600-normal.woff2", 600),
    ff("Inter", "inter/files/inter-latin-700-normal.woff2", 700),
]) + """
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;background:#F0EFEE;font-family:Inter;color:#2F3437;position:relative;overflow:hidden}
.halo{position:absolute;border-radius:50%;filter:blur(70px);opacity:.75}
.top{position:absolute;top:120px;left:0;right:0;text-align:center;font:600 24px Inter;letter-spacing:6px;color:#4E6F94}
.top:before,.top:after{content:"";display:inline-block;width:60px;height:2px;background:#C9B98A;vertical-align:middle;margin:0 22px}
.bar{position:absolute;top:0;left:0;height:10px;background:#E6B93A;width:0}
.sc{position:absolute;left:90px;right:90px;top:240px;bottom:240px;display:flex;flex-direction:column;justify-content:center;opacity:0}
.k{font:600 34px/1.3 Inter;letter-spacing:5px;color:#E6B93A;text-transform:uppercase;margin-bottom:28px}
.T{font:400 132px/1.06 Anton;color:#6F8FB3;text-transform:uppercase}
.T em{font-style:normal;color:#E6B93A}
.T.m{font-size:112px}.T.s{font-size:96px}
.S{font:italic 400 62px/1.3 Playfair;color:#4E6F94;margin-top:36px}
.B{font:400 50px/1.45 Inter;color:#2F3437;margin-top:34px}.B b{font-weight:700}
.hl{background-image:linear-gradient(#F3DC8E,#F3DC8E);background-repeat:no-repeat;background-position:0 88%;background-size:0% 40%;padding:0 6px;color:#4E6F94}
.it{background:#fff;border-radius:60px;padding:34px 44px;font:600 46px/1.25 Inter;box-shadow:0 14px 36px rgba(78,111,148,.13);display:flex;align-items:center;gap:26px;margin-top:28px;opacity:0}
.it i{color:#E6B93A;font-style:normal;flex:none}
.num{font:400 44px Anton;color:#fff;background:#6F8FB3;border-radius:50%;width:74px;height:74px;display:flex;align-items:center;justify-content:center;flex:none}
.nt{background:#fff;border-radius:40px;padding:30px 36px;display:flex;gap:28px;align-items:center;box-shadow:0 16px 40px rgba(78,111,148,.16);margin-top:26px;opacity:0}
.nt .ic{width:92px;height:92px;border-radius:26px;background:#DCE5EF;display:flex;align-items:center;justify-content:center;flex:none}
.nt .tx{flex:1}.nt .t1{font:700 40px/1.25 Inter}.nt .t2{font:400 30px Inter;color:#8A8F94;margin-top:6px}
.q{background:#fff;border-radius:56px;padding:60px 56px;box-shadow:0 18px 50px rgba(78,111,148,.16)}
.qh{display:flex;justify-content:space-between;font:600 30px Inter;letter-spacing:3px;color:#8A8F94;text-transform:uppercase}
.qp{height:14px;border-radius:7px;background:#F0EFEE;margin-top:22px;overflow:hidden}.qp div{height:100%;background:#6F8FB3;width:20%}
.qq{font:700 54px/1.3 Inter;margin-top:44px}
.op{border:4px solid #DCE5EF;border-radius:999px;padding:28px 38px;font:600 42px Inter;margin-top:26px;display:flex;gap:22px;align-items:center}
.op b{font:400 40px Anton;color:#6F8FB3}
.op.on{border-color:#E6B93A;background:#FBF1D2}
.btnx{display:inline-block;white-space:nowrap;background:#E6B93A;color:#fff;font:400 78px Anton;text-transform:uppercase;padding:46px 74px;border-radius:38px;box-shadow:0 14px 34px rgba(230,185,58,.4);margin-top:64px;letter-spacing:1px}
.center{text-align:center;align-items:center}
.handle{position:absolute;bottom:130px;left:0;right:0;text-align:center;font:400 30px Inter;color:#8A8F94}
.sp{position:absolute}
.grid{display:grid;gap:6px;margin-top:40px;justify-content:center}
.grid span{font:400 58px/1 Anton;color:#4E6F94;width:70px;height:78px;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:14px;opacity:0;box-shadow:0 4px 10px rgba(78,111,148,.08)}
"""

STAR = '<svg width="{s}" height="{s}" viewBox="0 0 100 100"><path d="M50 0 C55 35 65 45 100 50 C65 55 55 65 50 100 C45 65 35 55 0 50 C35 45 45 35 50 0Z" fill="#E6B93A"/>{face}</svg>'
FACE = '<circle cx="42" cy="48" r="3.2" fill="#2F3437"/><circle cx="58" cy="48" r="3.2" fill="#2F3437"/><path d="M43 56 Q50 62 57 56" stroke="#2F3437" stroke-width="2.6" fill="none" stroke-linecap="round"/>'

ICONS = {  # pictos simples façon interface, trait bleu foncé
"mail": '<rect x="8" y="14" width="40" height="28" rx="5" fill="none" stroke="#4E6F94" stroke-width="4"/><path d="M10 17 L28 31 L46 17" fill="none" stroke="#4E6F94" stroke-width="4" stroke-linejoin="round"/>',
"phone": '<path d="M16 8 h8 l4 12 -6 4 c3 6 7 10 13 13 l4 -6 12 4 v8 c0 3 -3 5 -6 5 C24 48 8 32 8 14 c0 -3 3 -6 8 -6Z" fill="none" stroke="#4E6F94" stroke-width="4" stroke-linejoin="round"/>',
"facture": '<rect x="13" y="6" width="30" height="44" rx="4" fill="none" stroke="#4E6F94" stroke-width="4"/><path d="M20 18 h16 M20 27 h16 M20 36 h9" stroke="#4E6F94" stroke-width="4" stroke-linecap="round"/>',
"agenda": '<rect x="8" y="12" width="40" height="36" rx="6" fill="none" stroke="#4E6F94" stroke-width="4"/><path d="M8 22 h40 M18 6 v10 M38 6 v10" stroke="#4E6F94" stroke-width="4" stroke-linecap="round"/><rect x="30" y="30" width="10" height="9" rx="2" fill="#E6B93A"/>',
"chat": '<path d="M10 12 h36 a4 4 0 0 1 4 4 v20 a4 4 0 0 1 -4 4 H24 l-10 8 v-8 h-4 a4 4 0 0 1 -4 -4 V16 a4 4 0 0 1 4 -4Z" fill="none" stroke="#4E6F94" stroke-width="4" stroke-linejoin="round"/>',
"cadeau": '<rect x="9" y="22" width="38" height="26" rx="4" fill="none" stroke="#4E6F94" stroke-width="4"/><rect x="6" y="15" width="44" height="9" rx="3" fill="#E6B93A"/><path d="M28 15 v33" stroke="#4E6F94" stroke-width="4"/><path d="M28 15 c-4 -8 -14 -8 -12 -2 c1 3 8 2 12 2 c4 -8 14 -8 12 -2 c-1 3 -8 2 -12 2" fill="none" stroke="#4E6F94" stroke-width="3.5"/>',
}

def icon(name):
    return f'<svg width="56" height="56" viewBox="0 0 56 56">{ICONS[name]}</svg>'

def scene_html(s, i):
    t = s["type"]
    k = f'<div class="k">{s["k"]}</div>' if s.get("k") else ""
    T = f'<div class="T {s.get("size","")}">{s["T"]}</div>' if s.get("T") else ""
    S = f'<div class="S">{s["S"]}</div>' if s.get("S") else ""
    B = f'<div class="B">{s["B"]}</div>' if s.get("B") else ""
    cls = "sc center" if t == "cta" or s.get("center") else "sc"
    body = ""
    if t in ("hook", "text", "big"):
        body = k + T + S + B
        if s.get("star"):
            body += f'<div class="sp st" style="right:-10px;top:-40px">{STAR.format(s=190, face=FACE)}</div>'
    elif t == "list":
        body = k + T + "".join(
            f'<div class="it">{"<span class=num>%d</span>" % (n+1) if s.get("numbered") else "<i>✦</i>"}<span>{x}</span></div>'
            for n, x in enumerate(s["items"])) + B
    elif t == "notifs":
        body = k + T + "".join(
            f'<div class="nt"><div class="ic">{icon(n[0])}</div><div class="tx"><div class="t1">{n[1]}</div><div class="t2">{n[2]}</div></div></div>'
            for n in s["notifs"])
    elif t == "quiz":
        ops = "".join(f'<div class="op" data-on="{1 if n == s.get("pick",1) else 0}"><b>{"ABC"[n]}</b>{o}</div>' for n, o in enumerate(s["options"]))
        body = k + f'<div class="q"><div class="qh"><span>{s["head"]}</span><span class="qn">{s["qnum"]}</span></div><div class="qp"><div></div></div><div class="qq">{s["question"]}</div>{ops}</div>' + S
    elif t == "grid":
        cols = len(s["rows"][0])
        cells = "".join(f'<span data-r="{r}">{ch}</span>' for r, row in enumerate(s["rows"]) for ch in row)
        body = k + T + f'<div class="grid" style="grid-template-columns:repeat({cols},70px)">{cells}</div>' + S
    elif t == "cta":
        body = k + T + f'<div><div class="btnx">{s["btn"]}</div></div>' + S + f'<div style="margin-top:56px" class="st">{STAR.format(s=170, face=FACE)}</div>'
    return f'<div class="{cls}" id="s{i}" data-type="{t}">{body}</div>'

JS = """
const SC=__SC__, TOTAL=__TOTAL__;
function ease(x){x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)}
function back(x){x=Math.max(0,Math.min(1,x));const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
window.render=function(t){
 document.getElementById('bar').style.width=(100*t/TOTAL)+'%';
 SC.forEach(([a,b],i)=>{
  const el=document.getElementById('s'+i); let o=0,y=70;
  if(t>=a&&t<b){const ti=(i==0)?1:Math.min(1,(t-a)/0.45), to=(i<SC.length-1)?Math.min(1,(b-t)/0.35):1; o=Math.min(ti,to); y=70*(1-ease(ti));}
  el.style.opacity=o; el.style.transform=`translateY(${y}px)`;
  const lt=t-a;
  el.querySelectorAll('.it,.nt').forEach((l,k)=>{const d=(lt-0.55-k*0.6)/0.4; l.style.opacity=Math.max(0,Math.min(1,d)); l.style.transform=l.classList.contains('nt')?`translateY(${-50*(1-back(d))}px) scale(${0.92+0.08*back(d)})`:`translateX(${60*(1-ease(d))}px)`});
  el.querySelectorAll('.hl').forEach((h,k)=>{h.style.backgroundSize=`${100*ease((lt-0.6-k*0.5)/0.6)}% 40%`});
  el.querySelectorAll('.op').forEach((p,k)=>{const d=(lt-0.5-k*0.25)/0.35; p.style.opacity=Math.max(0,Math.min(1,d)); p.classList.toggle('on', p.dataset.on=='1' && lt>2.2)});
  el.querySelectorAll('.grid span').forEach(c=>{const d=(lt-0.4-(+c.dataset.r)*0.12)/0.3; c.style.opacity=Math.max(0,Math.min(1,d));});
  const qp=el.querySelector('.qp div'); if(qp) qp.style.width=(20+10*ease((lt-2.4)/0.5))+'%';
  const btn=el.querySelector('.btnx'); if(btn){const d=ease((lt-0.4)/0.5); btn.style.transform=`scale(${(0.7+0.3*back((lt-0.4)/0.5))*(1+0.035*Math.sin(lt*6))})`; btn.style.opacity=d;}
  el.querySelectorAll('.st').forEach(s=>{s.style.transform=`scale(${1+0.08*Math.sin(t*3)}) rotate(${Math.sin(t*1.5)*14}deg)`});
 });
 document.querySelectorAll('.fl').forEach((f,k)=>{f.style.transform=`translateY(${Math.sin(t*1.2+k*2)*26}px) rotate(${t*(20+k*8)}deg)`});
};
render(0);
"""

def build_html(spec):
    scenes, a = [], 0.0
    for s in spec["scenes"]:
        scenes.append([round(a, 3), round(a + s["dur"], 3)]); a += s["dur"]
    total = a
    flo = "".join(f'<div class="sp fl" style="left:{x}px;top:{y}px;opacity:.55">{STAR.format(s=sz, face="")}</div>'
                  for x, y, sz in [(70, 300, 46), (930, 520, 34), (880, 1600, 52), (110, 1720, 30)])
    html = (f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>'
            '<div class="halo" style="width:720px;height:720px;background:#DCE5EF;right:-240px;top:-200px"></div>'
            '<div class="halo" style="width:660px;height:660px;background:#F5E7C2;left:-260px;bottom:-200px"></div>'
            f'<div class="bar" id="bar"></div><div class="top">HWL · ASSISTANTE VIRTUELLE</div>{flo}'
            + "".join(scene_html(s, i) for i, s in enumerate(spec["scenes"]))
            + '<div class="handle">@hwl.assistantevirtuelle</div>'
            + "<script>" + JS.replace("__SC__", json.dumps(scenes)).replace("__TOTAL__", str(total)) + "</script></body></html>")
    return html, total

def nbsp(raw):
    for a, b in [(" :", " :"), (" ?", " ?"), (" !", " !"), (" %", " %"), (" €", " €"), ("« ", "« "), (" »", " »")]:
        raw = raw.replace(a, b)
    return raw

def render(spec_path, out_mp4, frames_dir=None):
    spec = json.loads(nbsp(pathlib.Path(spec_path).read_text()))
    html, total = build_html(spec)
    out = pathlib.Path(out_mp4).resolve(); out.parent.mkdir(parents=True, exist_ok=True)
    hf = out.with_suffix(".html"); hf.write_text(html)
    n = int(round(total * FPS))
    ffm = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
                            "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo", "-shortest",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
                            "-c:a", "aac", "-b:a", "64k", "-movflags", "+faststart", str(out)], stdin=subprocess.PIPE)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.goto(f"file://{hf}"); pg.wait_for_timeout(400)
        for f in range(n):
            t = f / FPS
            pg.evaluate(f"render({t})")
            img = pg.screenshot(type="jpeg", quality=92)
            ffm.stdin.write(img)
            if frames_dir and f % FPS == 0:
                d = pathlib.Path(frames_dir); d.mkdir(parents=True, exist_ok=True)
                (d / f"t{f // FPS:02d}.jpg").write_bytes(img)
        b.close()
    ffm.stdin.close(); ffm.wait()
    return total

if __name__ == "__main__":
    fd = sys.argv[sys.argv.index("--frames") + 1] if "--frames" in sys.argv else None
    print(render(sys.argv[1], sys.argv[2], fd))
