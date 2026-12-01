import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');
import fs from 'fs';
const b64=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const css=`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=Montserrat:wght@400;500;600;700&display=block');
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:Montserrat;color:#FFE9E3;
background:radial-gradient(300px 560px at -60px 560px,rgba(255,105,180,.55),transparent 70%),radial-gradient(300px 560px at 1140px 560px,rgba(255,105,180,.55),transparent 70%),radial-gradient(320px 420px at -40px 1820px,rgba(255,105,180,.35),transparent 70%),radial-gradient(320px 420px at 1120px 1820px,rgba(255,105,180,.35),transparent 70%),radial-gradient(1000px 1400px at 50% 42%,#881144 0%,#5e0a2a 55%,#33040f 100%)}
.k{font-weight:600;letter-spacing:.42em;font-size:28px;color:#E6BE95;text-transform:uppercase;padding-left:.42em}
.t{font-family:'Playfair Display';font-weight:400;font-size:104px;line-height:1.08;color:#FFE9E3}.t i{font-style:italic}
.s{font-size:38px;line-height:1.45;color:#FFE9E3;opacity:.94}
.sc{font-family:'Playfair Display';font-style:italic;color:#FFE9E3;font-size:50px}
.ar{font-family:Amiri;color:#E6BE95;font-size:84px}
.w{position:absolute;left:90px;right:90px;text-align:center}
.row,.card .row{text-align:left}.grid .card{text-align:left}
.c{text-align:center}
.card{background:linear-gradient(180deg,#fffaf8,#fde6dd);border-radius:44px;box-shadow:0 24px 60px rgba(30,0,10,.35);color:#881144}
.card h3{text-wrap:balance;font-family:'Playfair Display';font-weight:500;font-size:44px;line-height:1.15}
.card p{font-size:30px;color:#7d5662;margin-top:10px;line-height:1.4}
.row{display:flex;gap:34px;align-items:center;padding:40px 44px;margin-bottom:28px}
.em{font-size:62px;flex:none;width:76px;text-align:center}
.tag{flex:none;min-width:150px;padding:14px 18px;border-radius:20px;background:#881144;color:#FFE9E3;font-weight:600;font-size:24px;text-align:center;line-height:1.25}
.lst{display:inline-flex;flex-direction:column;text-align:left;max-width:860px}.li{display:flex;gap:28px;font-size:40px;line-height:1.4;margin-bottom:30px}.li b{color:#FF69B4;font-weight:400;flex:none}
.btn{display:inline-block;padding:36px 64px;border-radius:999px;background:linear-gradient(90deg,#FFE9E3,#FFD3E2);color:#881144;font-weight:600;font-size:44px;box-shadow:0 20px 50px rgba(30,0,10,.4)}
.sep{width:300px;height:1.5px;margin:0 auto;background:linear-gradient(90deg,transparent,#E6BE95,transparent)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:30px}.grid .card{padding:40px 36px}.grid .card h3{font-size:44px;margin-top:14px}.grid .card p{font-size:27px}
.tl{display:flex;gap:34px;align-items:center;padding:30px 40px}.tl .tag{width:150px;min-width:150px;font-size:26px}.tl h3{font-size:40px}.tl p{font-size:27px;margin-top:6px}
.sig{position:absolute;bottom:120px;left:0;right:0;text-align:center;font-size:24px;letter-spacing:.3em;color:#E6BE95;opacity:.8}`;
const sig='<div class="sig">@MON.JARDIN.DE.FOI</div>';
const Q=[
`<div class="w c" style="top:520px"><div class="k">Qui je suis</div><div class="sc" style="margin-top:70px">Salam alaykoum 🌷</div>
<div class="t" style="margin-top:30px">Moi, c'est<br><i>Oum Imran</i></div><div class="sep" style="margin:60px auto"></div>
<div class="s">Maman de deux garçons,<br>assistante virtuelle<br>et créatrice de <b>Mon Jardin de Foi</b></div></div>${sig}`,
`<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;text-align:center"><div class="k">Mon chemin vers l'islam</div><div class="t" style="margin-top:28px">Mon <i>histoire</i></div><div style="display:flex;flex-direction:column;gap:22px;margin-top:70px;text-align:left"><div class="card tl"><div class="tag">Avant</div><div><h3>Une famille chrétienne</h3><p>c'est là que j'ai grandi</p></div></div><div class="card tl"><div class="tag">18 ans</div><div><h3>En ménage très jeune</h3><p>dès mes 18 ans</p></div></div><div class="card tl"><div class="tag">23 ans</div><div><h3>Je me pose des questions</h3><p>sur la vie, à quoi je sers…</p></div></div><div class="card tl"><div class="tag">24 ans</div><div><h3>Je me sépare</h3><p>et je rencontre mon homme</p></div></div><div class="card tl"><div class="tag">Puis</div><div><h3>Il me parle d'islam</h3><p>lui-même converti et un peu perdu, il me laisse faire mon chemin</p></div></div><div class="card tl"><div class="tag">Enfin</div><div><h3>Je lis le Coran, j'apprends</h3><p>je me convertis, et on se marie</p></div></div></div><div class="sc" style="margin-top:56px">Alhamdulillah 🤍</div></div>`,
`<div class="w c" style="top:430px"><div class="k">Une invocation exaucée</div><div class="t" style="margin-top:40px">Ramadan<br><i>2021</i></div>
<div class="s" style="margin-top:70px">J'ai demandé à Allah<br>de m'accorder un enfant.</div>
<div class="sc" style="margin-top:50px;font-size:62px">Un mois plus tard,<br>j'étais enceinte.</div>
<div class="card" style="margin-top:110px;padding:56px 50px"><div class="ar" style="font-size:64px;color:#881144">ٱدْعُونِىٓ أَسْتَجِبْ لَكُمْ</div><h3 style="margin-top:20px">« Invoquez-Moi, Je vous répondrai »</h3><p>Sourate Ghafir, 40:60</p></div></div>`,
`<div class="w" style="top:400px"><div class="k">Ma vie</div><div class="t" style="margin-top:40px">Simple,<br><i>en famille</i></div></div>
<div class="w" style="top:900px">
<div class="card row"><div class="em">🚐</div><div><h3>1 an en camping-car</h3><p>avec mon homme et mon fils</p></div></div>
<div class="card row"><div class="em">🏡</div><div><h3>Installés dans le Var</h3><p>pour une nouvelle étape</p></div></div>
<div class="card row"><div class="em">💻</div><div><h3>Assistante virtuelle</h3><p>administratif et création de contenu</p></div></div>
<div class="card row"><div class="em">🎨</div><div><h3>Les Cosy Colors</h3><p>mes livres de coloriage, sur Amazon</p></div></div></div>`,
`<div class="w c" style="top:360px"><div class="k">Pourquoi cette appli</div><div class="t" style="margin-top:40px">Née en plein<br><i>post-partum</i></div>
<div class="card" style="margin-top:90px;padding:64px 56px;text-align:left"><p style="font-size:36px;color:#5e0a2a;margin:0">Mon cerveau avait du mal à suivre. Le Coran sur une appli, mes objectifs dans un carnet, mes notes partout…</p>
<h3 style="margin-top:36px;font-style:italic">Alors j'ai créé un seul endroit, doux et organisé, pour faire grandir ma foi.</h3>
<p style="font-size:36px;color:#5e0a2a;margin-top:36px">Puis je me suis dit que d'autres sœurs vivaient la même chose. Alors je vous l'ai ouvert 🫶</p></div>
<div class="s" style="margin-top:60px;font-size:32px">Un projet bénéfique qui participe<br>à notre projet de hijra, in shaa Allah 🌍</div></div>`,
`<div class="w" style="top:430px"><div class="k">Ici, tu trouveras</div><div class="t" style="margin-top:40px">Un jardin<br><i>pour ta foi</i></div></div>
<div class="w" style="top:970px"><div class="lst">
<div class="li"><b>✦</b><span>Des rappels doux, des versets et des hadiths sourcés</span></div>
<div class="li"><b>✦</b><span>Du bien-être et du glow up, selon la sunnah</span></div>
<div class="li"><b>✦</b><span>Le post-partum et la vie de maman</span></div>
<div class="li"><b>✦</b><span>L'organisation et la préparation du Ramadan</span></div>
<div class="li"><b>✦</b><span>Des récitations du Coran</span></div></div>
<div class="sc c" style="margin-top:70px">Bienvenue chez toi 🌸</div></div>`];
const ACC=b64('sources/tel-accueil.png'),GR=b64('sources/tel-gratuit.png');
const A=[
`<div class="w c" style="top:230px"><div class="ar">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div><div class="k" style="margin-top:40px;font-size:26px">L'appli de la femme musulmane</div>
<div class="t" style="margin-top:30px;font-size:128px;font-style:italic">Mon Jardin<br>de Foi</div><div class="s" style="margin-top:36px">Fais grandir ta foi, chaque jour,<br>avec douceur</div></div>
<img src="${ACC}" style="position:absolute;left:-40px;width:1160px;top:960px">`,
`<div class="w" style="top:380px"><div class="k">Tu te reconnais ?</div><div class="t" style="margin-top:40px">Tu as tant de<br>belles <i>intentions…</i></div></div>
<div class="w" style="top:880px">
<div class="card row"><div class="em">📖</div><div><h3>«&nbsp;Cette année, je lis tout le Coran&nbsp;»</h3><p>Puis les jours passent et tu ne sais plus où tu en es</p></div></div>
<div class="card row"><div class="em">📚</div><div><h3>«&nbsp;Je veux enfin apprendre ma religion&nbsp;»</h3><p>Entre les livres et les réseaux, par où commencer ?</p></div></div>
<div class="card row"><div class="em">🌙</div><div><h3>«&nbsp;Il me reste des jours à rattraper&nbsp;»</h3><p>Combien déjà ? Tu as oublié de les noter</p></div></div>
<div class="sc c" style="margin-top:60px">Et si tout tenait dans une seule appli ? 🌸</div></div>`,
`<div class="w c" style="top:240px"><div class="k">Ce qu'il y a dans ton jardin</div><div class="t" style="margin-top:40px">6 espaces pour<br><i>cultiver ta foi</i></div></div>
<div class="w grid" style="top:700px">
<div class="card"><div class="em" style="text-align:left">🌸</div><h3>Ma journée</h3><p>Objectifs rangés par moment de prière</p></div>
<div class="card"><div class="em" style="text-align:left">📖</div><h3>Coran</h3><p>Arabe, français, audio et plan de lecture</p></div>
<div class="card"><div class="em" style="text-align:left">🌙</div><h3>Jeûne</h3><p>Ramadan, rattrapages et jeûnes sunna</p></div>
<div class="card"><div class="em" style="text-align:left">🤍</div><h3>Apprendre</h3><p>Bases, tawhid, hadiths, espace femme</p></div>
<div class="card"><div class="em" style="text-align:left">🌷</div><h3>Journal</h3><p>Carnet du soir, intentions, humeurs</p></div>
<div class="card"><div class="em" style="text-align:left">✨</div><h3>Glow up</h3><p>Habitudes, routines, défis, budget</p></div></div>`,
`<div class="w" style="top:230px"><div style="display:inline-block;padding:18px 36px;border-radius:999px;background:#FF69B4;color:#4a0718;font-weight:700;font-size:34px">🎁 GRATUIT</div>
<div class="k" style="margin-top:44px">Version découverte</div><div class="t" style="margin-top:30px">Coran +<br>Apprendre</div>
<div class="s" style="margin-top:40px">Lis le Coran en arabe et en français, écoute chaque sourate et découvre les bases de ta religion.</div></div>
<img src="${GR}" style="position:absolute;left:290px;width:540px;top:960px">`,
`<div class="w c" style="top:300px"><div class="k">Ton accès complet</div><div class="t" style="margin-top:36px;font-style:italic;font-size:100px">Mon Jardin de Foi</div></div>
<div class="w card" style="top:680px;padding:60px 64px">
${['Accès à vie, paiement unique','Sur téléphone, tablette et ordinateur','Tes données restent sur ton appareil','Coran, prières, jeûnes, apprentissages','Journal, glow up, budget, routines','9 ambiances au choix'].map(x=>`<div style="display:flex;gap:22px;font-size:36px;color:#4a0a20;margin:16px 0"><span style="color:#C24366">✓</span>${x}</div>`).join('')}
<div class="sep" style="margin:40px auto;width:100%;background:linear-gradient(90deg,transparent,#C24366,transparent)"></div>
<div class="c"><span style="font-family:'Playfair Display';font-size:120px;color:#881144">7,90 €</span><p style="font-size:30px;margin:0">paiement unique · accès à vie</p></div></div>
<div class="w c" style="top:1530px"><div class="btn">🌷 Lien en bio · sur Beacons</div><div class="s" style="margin-top:40px;font-size:30px">🎁 Essaie gratuitement la partie Coran + Apprendre</div></div>`];
const cover=(e,l)=>`<div style="position:absolute;left:50%;top:50%;width:620px;height:620px;margin:-310px 0 0 -310px;border-radius:50%;border:3px solid rgba(230,190,149,.75);display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:inset 0 0 0 18px rgba(255,105,180,.08)"><div style="font-size:200px">${e}</div><div class="sc" style="font-size:58px;margin-top:10px">${l}</div></div>`;
const all=[...Q.map((h,i)=>['qui-je-suis-'+(i+1),h]),...A.map((h,i)=>['l-appli-'+(i<3?i+1:i+2),h]),['couverture-qui-je-suis',cover('🌷','Qui je suis')],['couverture-l-appli',cover('🌸',"L'appli")]];
fs.mkdirSync('out',{recursive:true});
const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of all){await p.setContent(`<style>${css}</style>${h}`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`out/${n}.png`});}
await br.close();
