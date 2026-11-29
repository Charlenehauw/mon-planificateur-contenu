import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');
const css=`*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Quicksand;color:#FFE4D8;text-align:center;
background:radial-gradient(260px 520px at -40px 420px,rgba(255,105,180,.75),transparent 70%),radial-gradient(260px 520px at 1120px 420px,rgba(255,105,180,.75),transparent 70%),radial-gradient(240px 480px at -40px 1500px,rgba(255,105,180,.6),transparent 70%),radial-gradient(240px 480px at 1120px 1500px,rgba(255,105,180,.6),transparent 70%),radial-gradient(900px 1300px at 50% 45%,#881144 0%,#5a0a26 55%,#2e0410 100%);position:relative}
.grain{position:absolute;inset:0;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")}
.frame{position:absolute;inset:44px;border:1.5px solid rgba(255,105,180,.45);border-radius:28px}
.frame2{position:absolute;inset:58px;border:1px solid rgba(255,105,180,.18);border-radius:22px}
.arch{position:absolute;left:140px;right:140px;border:1.5px solid rgba(255,159,203,.4);border-radius:400px 400px 30px 30px}
.wrap{position:absolute;left:0;right:0}
.kick{letter-spacing:.5em;font-weight:600;font-size:26px;color:#FF9FCB;padding-left:.5em}
.big{font-weight:700;line-height:.95;background:linear-gradient(180deg,#fff 0%,#FFE4D8 100%);-webkit-background-clip:text;color:transparent}
.sc{font-family:'Dancing Script';color:#FF9FCB;font-weight:600}
.orn{display:flex;align-items:center;justify-content:center;gap:20px;color:#C24366;font-size:26px}.orn i{width:140px;height:1.5px;background:linear-gradient(90deg,transparent,#C24366)}.orn i:last-child{background:linear-gradient(90deg,#C24366,transparent)}
.card{margin:0 auto;background:linear-gradient(180deg,rgba(255,228,216,.08),rgba(255,228,216,.03));border:1.5px solid rgba(255,105,180,.4);border-radius:36px;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 40px 90px rgba(30,0,10,.45)}
.spark{position:absolute;color:#FF9FCB;opacity:.7}`;
const deco=`<div class="grain"></div><div class="frame"></div><div class="frame2"></div>
<span class="spark" style="left:150px;top:180px;font-size:30px">✦</span><span class="spark" style="right:170px;top:260px;font-size:20px">✦</span><span class="spark" style="right:140px;bottom:220px;font-size:28px">✦</span><span class="spark" style="left:180px;bottom:300px;font-size:18px">✦</span>`;
const orn=`<div class="orn"><i></i>✦<i></i></div>`;
const s1=`${deco}<div class="arch" style="top:190px;height:860px"></div>
<div class="wrap" style="top:330px"><div class="kick">CODE LIBERTÉ</div><div class="kick" style="margin-top:14px;font-size:22px;opacity:.85">— BLACK FRIDAY —</div>
<div class="big" style="font-size:250px;margin-top:60px">397<span style="font-size:150px">€</span></div>
<div style="font-size:46px;margin-top:30px;font-weight:500;opacity:.9">au lieu de <s style="text-decoration-color:#C24366;text-decoration-thickness:3px">497 €</s></div>
<div class="sc" style="font-size:80px;margin-top:20px">ou 3 × 132,33 €</div></div>
<div class="wrap" style="top:1180px"><div class="card" style="width:720px;padding:60px 50px">
<div class="kick" style="font-size:24px">JUSQU'AU</div>
<div class="big" style="font-size:72px;margin-top:22px;line-height:1.05">JEUDI 3 DÉCEMBRE</div>
<div class="sc" style="font-size:84px;margin:6px 0 30px">à 23 h 59</div>${orn}
<div style="font-size:46px;font-weight:700;margin-top:30px">Après, c'est fini.</div></div></div>`;
const li=(t)=>`<div style="display:flex;gap:28px;align-items:baseline;margin:0 0 30px"><span style="color:#C24366;font-size:34px">✦</span><span>${t}</span></div>`;
const s2=`${deco}<div class="arch" style="top:170px;height:520px"></div>
<div class="wrap" style="top:300px"><div class="kick">CODE LIBERTÉ</div>
<div class="big" style="font-size:140px;margin-top:40px">CE QUE</div><div class="sc" style="font-size:150px;margin-top:-4px">c'est</div></div>
<div class="wrap" style="top:790px"><div class="card" style="width:900px;padding:70px 64px;font-size:44px;line-height:1.4;text-align:left">
${li('une <b>formation en ligne</b> au marketing digital')}${li('une <b>communauté</b>')}${li('des <b>lives</b> pour poser tes questions')}
<div style="margin:40px 0">${orn}</div>
<div style="text-align:center;opacity:.92">Moi, ce qui m'a le plus servi :</div>
<div class="sc" style="text-align:center;font-size:68px;line-height:1.25;margin-top:22px">le mindset, et toute la partie identité, niche et personal branding.</div></div></div>`;
const s3=`${deco}<div class="arch" style="top:220px;height:640px"></div>
<div class="wrap" style="top:380px"><div class="kick">CODE LIBERTÉ</div>
<div class="big" style="font-size:118px;margin-top:50px">TU HÉSITES</div><div class="sc" style="font-size:160px;margin-top:-6px">encore ?</div></div>
<div class="wrap" style="top:980px"><div class="card" style="width:820px;padding:64px 60px;font-size:48px;line-height:1.5">
<div class="kick" style="font-size:24px;margin-bottom:26px">LIVE GRATUIT</div>
<b style="color:#FF9FCB">Mercredi à 21 h</b>, Ornella, la fondatrice, fait un <b>live gratuit d'une heure</b> pour répondre à toutes tes questions.</div></div>
<div class="wrap" style="top:1560px"><div style="display:inline-block;background:linear-gradient(90deg,#C24366,#FF69B4,#C24366);color:#FFE4D8;font-weight:700;font-size:40px;letter-spacing:.16em;padding:34px 70px;border-radius:999px;box-shadow:0 0 0 8px rgba(255,105,180,.15),0 24px 60px rgba(30,0,10,.5)">TA PLACE EST ICI 👇</div></div>`;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of [['1',s1],['2',s2],['3',s3]]){await p.setContent(`<style>${css}</style>${h}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`story-code-liberte-${n}.png`});}
await b.close();
