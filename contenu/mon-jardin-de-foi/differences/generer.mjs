// Story, carrousel et reel « Pourquoi Mon Jardin de Foi est différente » — DA premium (Playfair, or, cartes crème, bordeaux)
// Usage : node generer.mjs [story|carrousel|reel]
import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');
import fs from 'fs';import path from 'path';import {spawnSync,spawn} from 'child_process';
const ICI=path.dirname(new URL(import.meta.url).pathname);
const S=[
{k:"Mon Jardin de Foi",t:"Pourquoi elle est <i>différente</i> ?",s:"des autres applis 🤍",sc:"Je t'explique tout"},
{k:"Gratuit 🎁",t:"La partie <i>religieuse</i>",cards:[["📖","Lecture du Coran","en arabe et en français"],["🎧","L'audio","la récitation de chaque sourate"],["📝","Ton journal coranique","pour noter tes apprentissages"]]},
{k:"Jeûne & Ramadan",t:"Ton espace <i>Ramadan</i>",cards:[["🍲","Ton menu","les repas de ta semaine"],["🛒","Ta liste de courses","prête en un clin d'œil"],["🌙","Les 10 dernières nuits","pour ne rien manquer"],["📅","Tes jours à rattraper","notés pour toi"]]},
{k:"Apprendre",t:"Ta religion, <i>à ton rythme</i>",cards:[["📚","Des leçons","claires et sourcées"],["✨","Des quiz","pour retenir en t'amusant"]]},
{k:"Journal",t:"Prends soin de <i>ton cœur</i>",cards:[["📓","Ton bilan","note comment tu te sens"],["🌅","Un rappel doux","chaque matin"]]},
{k:"Glow up",t:"Grandis <i>en douceur</i>",cards:[["🏆","Des challenges","pour avancer pas à pas"],["🌷","Ton jardin","qui pousse chaque jour"],["🌙","Des objectifs ajustés","pendant tes règles"]]},
{k:"Ce qu'on ne voit pas ailleurs",t:"La vraie <i>différence</i>",cards:[["🎁","Une vraie partie gratuite","Coran + Apprendre"],["🗓️","Un véritable planner","dans un tout petit espace"],["💝","7,90 €, paiement UNIQUE","pas d'abonnement !"]]},
{k:"Plus qu'une appli",t:"Créée avec <i>douceur</i>",s:"Jolie, utile, créée par une femme qui avait besoin de plus de douceur 🤍",cards:[["🌍","La hijra d'une sœur","tu participes à sa préparation"],["🤲","Des sessions de dons","avec une partie du chiffre d'affaires, in shaa Allah"]]},
{k:"Partage 🤍",t:"Envoie-la à <i>une sœur</i>",s:"celle qui a besoin de plus de douceur dans sa foi 🌸",btn:"🌷 Lien en bio · sur Beacons",pt:"🎁 Coran + Apprendre gratuits"}];
const css=(W,H,anim)=>{const f=H>1500?1:0.82;return `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=Montserrat:wght@400;500;600;700&display=block');
*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;overflow:hidden;position:relative;font-family:Montserrat;color:#FFE9E3;background:radial-gradient(${1000*f}px ${1400*f}px at 50% 42%,#881144 0%,#5e0a2a 55%,#33040f 100%)}
.gl{position:absolute;border-radius:50%;filter:blur(30px);background:radial-gradient(closest-side,rgba(255,105,180,.6),transparent)}
.g1{width:420px;height:760px;left:-260px;top:${H*0.22}px}.g2{width:420px;height:760px;right:-260px;top:${H*0.22}px}.g3{width:420px;height:520px;left:-260px;bottom:-200px;opacity:.6}.g4{width:420px;height:520px;right:-260px;bottom:-200px;opacity:.6}
.sp{position:absolute;color:#E6BE95;opacity:.7}
.wrap{position:absolute;inset:0;padding:${H>1500?'200px 90px':'90px 80px'};display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.k{font-weight:600;letter-spacing:.42em;font-size:${28*f}px;color:#E6BE95;text-transform:uppercase;padding-left:.42em}
.t{font-family:'Playfair Display';font-weight:400;font-size:${H>1500?104:92}px;line-height:1.08;margin-top:${34*f}px;text-wrap:balance}.t i{font-style:italic}
.s{font-size:${38*f}px;line-height:1.45;opacity:.94;margin-top:${40*f}px;max-width:860px;text-wrap:balance}
.sc{font-family:'Playfair Display';font-style:italic;font-size:${56*f}px;margin-top:${60*f}px}
.sep{width:300px;height:1.5px;margin:${50*f}px auto 0;background:linear-gradient(90deg,transparent,#E6BE95,transparent)}
.cards{width:100%;display:flex;flex-direction:column;gap:${26*f}px;margin-top:${70*f}px}
.card{display:flex;align-items:center;gap:${30*f}px;padding:${34*f}px ${42*f}px;background:linear-gradient(180deg,#fffaf8,#fde6dd);border-radius:${40*f}px;box-shadow:0 24px 60px rgba(30,0,10,.35);color:#881144;text-align:left}
.card .em{font-size:${58*f}px;width:${76*f}px;text-align:center;flex:none}.card h3{font-family:'Playfair Display';font-weight:500;font-size:${44*f}px;line-height:1.15}.card p{font-size:${29*f}px;color:#7d5662;margin-top:6px;line-height:1.35}
.btn{display:inline-block;margin-top:${70*f}px;padding:${34*f}px ${60*f}px;border-radius:999px;background:linear-gradient(90deg,#FFE9E3,#FFD3E2);color:#881144;font-weight:600;font-size:${42*f}px;box-shadow:0 20px 50px rgba(30,0,10,.4)}
.pt{margin-top:${36*f}px;font-size:${30*f}px;opacity:.9}
.sig{position:absolute;bottom:${H>1500?120:50}px;left:0;right:0;text-align:center;font-size:${22*f}px;letter-spacing:.3em;color:#E6BE95;opacity:.8}
.num{position:absolute;top:${H>1500?120:50}px;left:0;right:0;text-align:center;font-size:${20*f}px;letter-spacing:.3em;color:#E6BE95;opacity:.7}
${anim?`.a{animation:up .8s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i)*.28s + .1s)}
@keyframes up{from{opacity:0;transform:translateY(50px) scale(.97)}to{opacity:1;transform:none}}
.card.a{animation-name:glisse}@keyframes glisse{from{opacity:0;transform:translateX(-80px)}to{opacity:1;transform:none}}
.gl{animation:flotte 6s ease-in-out infinite alternate}@keyframes flotte{to{transform:translateY(-80px) scale(1.1)}}
.sp{animation:brille 1.6s ease-in-out infinite alternate;animation-delay:calc(var(--i)*.4s)}@keyframes brille{from{opacity:.15;transform:scale(.6)}to{opacity:.9;transform:scale(1.15) rotate(20deg)}}
.sortie{animation:sortie .45s ease-in both;animation-delay:var(--fin)}@keyframes sortie{to{opacity:0;transform:translateY(-30px)}}`:''}`;};
function html(s,n,W,H,anim,fin){let i=0;const A=()=>`class="a" style="--i:${i++}"`;const Ac=()=>`style="--i:${i++}"`;
 const sp=[[150,0.12,30],[W-180,0.18,22],[W-150,0.85,28],[180,0.8,20]].map(([x,y,z],j)=>`<span class="sp" style="left:${x}px;top:${y*H}px;font-size:${z}px;--i:${j}">✦</span>`).join('');
 let b=`<div ${A()}><div class="k">${s.k}</div></div><div ${A()}><div class="t">${s.t}</div></div>`;
 if(s.s)b+=`<div ${A()}><div class="s">${s.s}</div></div>`;
 if(s.cards)b+=`<div class="cards">${s.cards.map(([e,h,p])=>`<div class="card${anim?' a':''}" ${Ac()}><div class="em">${e}</div><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div>`;
 if(s.sc)b+=`<div ${A()}><div class="sep"></div><div class="sc">${s.sc}</div></div>`;
 if(s.btn)b+=`<div ${A()}><div class="btn">${s.btn}</div></div><div ${A()}><div class="pt">${s.pt}</div></div>`;
 return {html:`<style>${css(W,H,anim)}</style><div class="gl g1"></div><div class="gl g2"></div><div class="gl g3"></div><div class="gl g4"></div>${sp}
 <div class="wrap${anim?' sortie':''}" style="--fin:${fin||99}s">${b}</div>${n?`<div class="num">${n}</div>`:''}<div class="sig">@MON.JARDIN.DE.FOI</div>`,n:i};}
const mode=process.argv[2]||'story';
const br=await chromium.launch();
if(mode!=='reel'){
 const [W,H,dir]=mode==='story'?[1080,1920,'story']:[1080,1350,'carrousel'];
 fs.mkdirSync(path.join(ICI,dir),{recursive:true});
 const p=await br.newPage({viewport:{width:W,height:H}});
 for(const [j,s] of S.entries()){await p.setContent(html(s,mode==='carrousel'?`${String(j+1).padStart(2,'0')} / ${String(S.length).padStart(2,'0')}`:'',W,H,false).html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:path.join(ICI,dir,`${dir}-${String(j+1).padStart(2,'0')}.jpg`),type:'jpeg',quality:93});}
}else{
 const W=1080,H=1920,FPS=30,D=3.2,tmp=fs.mkdtempSync('/tmp/reel-');
 const p=await br.newPage({viewport:{width:W,height:H}});const evts=[];let t0=0;const clips=[];
 for(const [j,s] of S.entries()){const d=j===S.length-1?4.2:D;const {html:h,n}=html(s,'',W,H,true,d-0.45);
  await p.setContent(h,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  for(let q=0;q<n;q++)evts.push({t:+(t0+0.1+q*0.28).toFixed(2),type:q<2?'whoosh':'pop'});
  const out=path.join(tmp,`c${j}.mp4`);clips.push(out);
  const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',String(FPS),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','20',out],{stdio:['pipe','inherit','inherit']});
  const fini=new Promise(ok=>ff.on('close',ok));
  for(let k=0;k<Math.round(d*FPS);k++){await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t*1000}),k/FPS);
   const buf=await p.screenshot({type:'jpeg',quality:88});if(!ff.stdin.write(buf))await new Promise(ok=>ff.stdin.once('drain',ok));}
  ff.stdin.end();await fini;t0+=d;}
 fs.writeFileSync(path.join(tmp,'l.txt'),clips.map(c=>`file '${c}'`).join('\n'));
 fs.writeFileSync(path.join(tmp,'e.json'),JSON.stringify(evts));
 spawnSync('python3',[path.join(ICI,'../outils/sons.py'),'chambre',String(t0),path.join(tmp,'e.json'),path.join(tmp,'a.wav')],{stdio:'inherit'});
 fs.mkdirSync(path.join(ICI,'reel'),{recursive:true});
 spawnSync('ffmpeg',['-loglevel','error','-y','-f','concat','-safe','0','-i',path.join(tmp,'l.txt'),'-i',path.join(tmp,'a.wav'),'-filter_complex','[1:a]loudnorm=I=-16:TP=-1.5:LRA=11[o]','-map','0:v','-map','[o]','-c:v','copy','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',path.join(ICI,'reel','differences.mp4')],{stdio:'inherit'});
 await p.setContent(html(S[0],'',W,H,false).html,{waitUntil:'networkidle'});await p.screenshot({path:path.join(ICI,'reel','differences-cover.jpg'),type:'jpeg',quality:92});
 console.log('reel',t0.toFixed(1)+'s');}
await br.close();
