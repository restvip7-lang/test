/* МиноксиПРО Гленмарк — сценарий сайта: контент-заглушки, нити, «до/после», 3D-упаковка, скролл */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const MOB=matchMedia('(max-width:900px)').matches;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(MOB)document.documentElement.classList.add('mob');
const goal=n=>{try{window.ym&&window.ym(0,'reachGoal',n)}catch(e){}console.debug('[goal]',n)};
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- блог и площадки (заглушки) ---------- */
const art=[
`<defs><linearGradient id="pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3fb8"/><stop offset="1" stop-color="#0b1c74"/></linearGradient><radialGradient id="pa2" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#3f6bf0" stop-opacity=".55"/><stop offset="1" stop-color="#3f6bf0" stop-opacity="0"/></radialGradient></defs><rect width="160" height="100" fill="url(#pa)"/><rect width="160" height="100" fill="url(#pa2)"/><path d="M126 34l8 4.6v9.2l-8 4.6-8-4.6v-9.2zM30 70l6 3.4v6.8l-6 3.4-6-3.4v-6.8z" fill="none" stroke="#7f9cff" stroke-width=".5" opacity=".45"/><path d="M56 100V84c-9-5-14-16-12-28 3-17 18-28 36-26s30 16 28 33c-1 9-6 16-12 20v17z" fill="#07124f"/><circle cx="80" cy="38" r="15" fill="none" stroke="#b9c8ff" stroke-width=".6" stroke-dasharray="2 2.4" opacity=".8"/><g stroke="#9fb6ff" stroke-width=".9" stroke-linecap="round" opacity=".85">${[...Array(17)].map((_,i)=>{const a=-2.75+i*.148,x=80+Math.cos(a)*33,y=58+Math.sin(a)*30,l=5+(i*7%5)*1.6;return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l-1.5).toFixed(1)}"/>`}).join('')}</g>`,
`<defs><linearGradient id="pb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#132a94"/><stop offset="1" stop-color="#08124e"/></linearGradient><radialGradient id="pb2"><stop offset="0" stop-color="#ffd27a"/><stop offset=".45" stop-color="#ff9a2e" stop-opacity=".7"/><stop offset="1" stop-color="#ff8a1e" stop-opacity="0"/></radialGradient></defs><rect width="160" height="100" fill="url(#pb)"/><path d="M0 70q40-7 80 0t80 0v30H0z" fill="#0d1a63"/><path d="M0 70q40-7 80 0t80 0" fill="none" stroke="#3d55c4" stroke-width=".6"/>${[36,68,102,138].map((x,i)=>`<path d="M${x} 80q${i%2?5:-5}-34 ${i%2?-3:4}-70" stroke="#f1dca4" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="82" r="10" fill="url(#pb2)"/><ellipse cx="${x}" cy="82" rx="2.6" ry="4.4" fill="#ffe1a0"/><circle cx="${x+(i%2?2:-2)}" cy="${44+i%2*8}" r="1.7" fill="#ffd66e"/>${i<3?`<ellipse cx="${x+19}" cy="84" rx="2" ry="3.6" fill="#55609a"/><path d="M${x+19} 81q2-12 0-22" stroke="#7f8bc4" stroke-width=".8" fill="none"/>`:''}`).join('')}`,
`<defs><linearGradient id="pc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e45cc"/><stop offset="1" stop-color="#0f2590"/></linearGradient></defs><rect width="160" height="100" fill="url(#pc)"/><g stroke="#fff" stroke-width=".4" opacity=".16">${[26,42,58,74].map(y=>`<path d="M14 ${y}h132"/>`).join('')}</g><path d="M14 86h132M14 86V14" stroke="#fff" stroke-width=".6" opacity=".35" fill="none"/><path d="M16 80C40 76 54 34 82 30" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M82 30c22 2 40 22 60 46" stroke="#ff5a67" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M82 30c22-6 40-8 60-10" stroke="#ffd66e" stroke-width="1.2" stroke-dasharray="2.5 3" fill="none"/><circle cx="82" cy="30" r="3.2" fill="#fff"/><circle cx="142" cy="76" r="3" fill="#ff5a67"/><circle cx="142" cy="20" r="2.6" fill="#ffd66e"/>`,
`<defs><linearGradient id="pd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d43c8"/><stop offset="1" stop-color="#0c1f80"/></linearGradient></defs><rect width="160" height="100" fill="url(#pd)"/><g stroke="#8fa8ff" stroke-width=".8" stroke-linecap="round" opacity=".55" fill="none">${[...Array(15)].map((_,i)=>`<path d="M${8+i*10.4} 88q${i%2?2:-2}-7 ${i%2?-1:1}-${11+i%3*3}"/>`).join('')}</g><path d="M106 4l9 5-4 9-9-5z" fill="#d7192a"/><path d="M101.5 13.5l9 5-13 26-5-2.8z" fill="#e9eeff" opacity=".92"/><path d="M92.5 41.7l5 2.8-4.5 7z" fill="#cfd8ff"/><path d="M88 60c4.6 7 7 10.6 7 14a7 7 0 0 1-14 0c0-3.4 2.4-7 7-14z" fill="#f3c766"/><path d="M85 73a3.4 3.4 0 0 0 2.6 3.6" stroke="#fff" stroke-width=".8" fill="none" opacity=".7" stroke-linecap="round"/><text x="108" y="80" fill="#fff" font-family="Roboto Condensed" font-weight="800" font-size="17">1 МЛ</text>`];
const POSTS=[['Основы','Что такое андрогенетическая алопеция','6 мин'],['Терапия','Почему миноксидил работает не у всех','5 мин'],['Терапия','Толерантность к миноксидилу: что это и что делать','7 мин'],['Применение','Как правильно наносить миноксидил','4 мин']];
$('#posts').innerHTML=POSTS.map((p,i)=>`<a class="post" href="#blog"><svg viewBox="0 0 160 100" role="img" aria-label="${p[0]}">${art[i]}<rect x="8" y="8" rx="5.5" width="${p[0].length*4.5+11}" height="11" fill="rgba(255,255,255,.2)"/><text x="13.5" y="15.6" fill="#fff" font-size="5.4" font-weight="600" letter-spacing=".4" font-family="Manrope">${p[0].toUpperCase()}</text></svg><div><h3>${p[1]}</h3><small>Статья · ${p[2]}</small></div></a>`).join('');

const UTM=s=>`utm_source=minoxipro&utm_medium=referral&utm_campaign=where_to_buy&utm_content=${s}`;
const Q=encodeURIComponent('МиноксиПРО Гленмарк');
const SHOP=(id,url,wm)=>`<a class="shop" href="${url}${url.includes('?')?'&':'?'}${UTM(id)}" target="_blank" rel="noopener" data-shop="${id}"><span class="wm">${wm}</span><i>→</i></a>`;
$('#shopsA').innerHTML=SHOP('ozon',`https://www.ozon.ru/search/?text=${Q}`,'<span style="color:#005bff;font-size:1.3em;letter-spacing:.03em;font-weight:800">OZON</span>')+SHOP('yamarket',`https://market.yandex.ru/search?text=${Q}`,'<span class="ym"><b style="background:#fc3f1d;color:#fff">Я</b><b style="background:#ffd426;color:#222;margin-left:-.28em">М</b></span><span style="font-style:italic;letter-spacing:-.02em">Маркет</span>');
$('#shopsB').innerHTML=SHOP('aptekaru',`https://apteka.ru/search/?q=${Q}`,'<span style="color:#1d4fb8;font-weight:700">apteka</span><span style="color:#e3262f;font-weight:700">.ru</span>')+SHOP('zdravcity',`https://zdravcity.ru/search/?what=${Q}`,'здравсити<span style="color:#ff7a1a">♥</span>')+SHOP('polza',`https://polza.ru/search/?query=${Q}`,'<span style="color:#5c6a8a">polza</span><span style="color:#9aa6c4;font-weight:500">ru</span>')+SHOP('eapteka',`https://www.eapteka.ru/search/?q=${Q}`,'<svg viewBox="0 0 24 24" style="width:1.05em;height:1.05em;vertical-align:-.16em;margin-right:.22em" fill="none" stroke="#6a8ff2" stroke-width="2.2" stroke-linejoin="round"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg><span style="color:#5b84ee;font-weight:600;letter-spacing:.02em">ЕАПТЕКА</span>');
$$('.shop').forEach(a=>a.addEventListener('click',()=>goal('buy_'+a.dataset.shop)));
$$('[data-buy]').forEach(a=>a.addEventListener('click',()=>goal('where_to_buy_click')));

/* ---------- FAQ: открыт только один ответ ---------- */
$$('.qa button').forEach(b=>b.onclick=()=>{const qa=b.closest('.qa'),o=qa.classList.contains('open');$$('.qa').forEach(x=>{x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});if(!o){qa.classList.add('open');b.setAttribute('aria-expanded','true')}});

/* ---------- диагностика ---------- */
const ans={};
const REC={
 speed:['Ускорить прогресс','МиноксиПРО Гленмарк способствует активации действия миноксидила. Наносите 1 мл лосьона за 10 минут до миноксидила, чтобы повысить эффективность текущей терапии.'],
 none:['Нет эффекта','Одна из причин — низкая активность фермента SULT1A1. МиноксиПРО Гленмарк способствует его активности: наносите 1 мл лосьона за 10 минут до миноксидила.'],
 drop:['Снизился эффект','МиноксиПРО Гленмарк способствует преодолению толерантности к миноксидилу. Наносите 1 мл лосьона за 10 минут до миноксидила.'],
 no:['Начните с консультации','МиноксиПРО Гленмарк применяется вместе с миноксидилом. Обсудите со специалистом, подходит ли вам терапия миноксидилом, — лосьон станет её дополнением.']};
$$('.opts').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;g.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',x==b));ans[g.dataset.q]=b.dataset.v;
 const k=ans.a=='no'?'no':(ans.a&&ans.b?ans.b:null);
 if(k){$('#rh').textContent=REC[k][0];$('#rp').textContent=REC[k][1];$('#reswrap').classList.add('show');goal('diagnostic_complete');setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),700)}}));

/* ---------- меню ---------- */
const menu=$('#menu'),burger=$('#burger');
const setMenu=o=>{menu.classList.toggle('open',o);burger.classList.toggle('x',o);burger.setAttribute('aria-expanded',o);document.documentElement.classList.toggle('mopen',o);document.body.style.overflow=o?'hidden':''};
burger.onclick=()=>setMenu(!menu.classList.contains('open'));
$$('#menu a').forEach(a=>a.onclick=()=>setMenu(false));
addEventListener('keydown',e=>{if(e.key=='Escape')setMenu(false)});

/* ---------- нити на первом экране ---------- */
const tc=$('#threads'),tx=tc.getContext('2d');let TW,TH,heroVis=true;
// три плана глубины: дальний размытый, средний, ближний с бегущими яркими «бусинами»
const TR=rng(3),spr=(blur)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(blur?.25:.42,'rgba(225,235,255,'+(blur?.55:.95)+')');gr.addColorStop(blur?.6:.6,'rgba(150,180,255,'+(blur?.22:.18)+')');gr.addColorStop(1,'rgba(120,150,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return c},SPR=[spr(true),spr(false)];
const mkT=(n,z)=>[...Array(n)].map((_,i)=>({z,x:(i+.5+(TR()-.5)*.9)/n,a1:(z==0?.05:z==1?.04:.055)+TR()*(z==2?.09:.06),f1:3.2+TR()*3.4,p1:TR()*6.283,s1:(.18+TR()*.24)*(TR()<.5?-1:1),a2:.008+TR()*.018,f2:5+TR()*5,p2:TR()*6.283,s2:.25+TR()*.3,r:z==0?5+TR()*5:z==1?1.5+TR()*1.3:1.7+TR()*1.2,al:z==0?.1+TR()*.1:z==1?.3+TR()*.25:.6+TR()*.3,bp:TR(),bs:(.05+TR()*.07)*(TR()<.5?-1:1),bw:.1+TR()*.1,st:z==0?16:z==1?9:7}));
const threads=MOB?[...mkT(4,0),...mkT(6,1),...mkT(3,2)]:[...mkT(7,0),...mkT(11,1),...mkT(5,2)];
let tmx=0,tsx=0;if(!MOB)addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth-.5});
function sizeT(){const d=Math.min(devicePixelRatio||1,2);TW=tc.clientWidth;TH=tc.clientHeight;tc.width=TW*d;tc.height=TH*d;tx.setTransform(d,0,0,d,0,0)}
sizeT();addEventListener('resize',sizeT);
function drawThreads(t){tx.clearRect(0,0,TW,TH);tsx+=(tmx-tsx)*.04;tx.globalCompositeOperation='lighter';
 for(const h of threads){const par=tsx*(h.z==0?-14:h.z==1?-30:-60),x0=h.x*TW+par,S=SPR[h.z==0?0:1];
  for(let y=-30;y<TH+30;y+=h.st){const u=y/TH,x=x0+TW*(h.a1*Math.sin(u*h.f1+h.p1+t*h.s1)+h.a2*Math.sin(u*h.f2+h.p2-t*h.s2));
   // бегущая яркая зона вдоль нити и мелкое мерцание точек
   let d=((u-h.bp-t*h.bs)%1+1.5)%1-.5;const bead=Math.exp(-d*d/(h.bw*h.bw)),tw=.75+.25*Math.sin(y*.21+t*1.7+h.p2);
   const r=h.r*(h.z==2?.55+1.9*bead:h.z==1?.7+.9*bead:1)*tw,a=Math.min(1,h.al*(h.z==0?1:.35+1.1*bead)*tw);
   if(a<.03)continue;tx.globalAlpha=a;tx.drawImage(S,x-r*2,y-r*2,r*4,r*4)}}
 tx.globalAlpha=1;tx.globalCompositeOperation='source-over'}
new IntersectionObserver(e=>{heroVis=e[0].isIntersecting}).observe($('#hero'));

/* ---------- «Проблема и решение»: иллюстрация в полном разрешении экрана ---------- */
const cd=$('#cmpDull'),cg=$('#cmpGold'),C={W:0,H:0,d:1,U:1,dull:null,gold:null,parts:[],dirty:true};
let cmpVis=false,split=.5,autoSweep=true;
const sy=u=>C.H*(.705+.028*Math.sin(u*5.2+.6)+.012*Math.sin(u*13+2));
function taper(g,x0,y0,cx,cy,x1,y1,w0,w1,fill){const N=20,L=[],Rr=[];for(let i=0;i<=N;i++){const t=i/N,m=1-t,x=m*m*x0+2*m*t*cx+t*t*x1,y=m*m*y0+2*m*t*cy+t*t*y1,dx=2*m*(cx-x0)+2*t*(x1-cx),dy=2*m*(cy-y0)+2*t*(y1-cy),l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*t)/2;L.push([x-dy/l*w,y+dx/l*w]);Rr.push([x+dy/l*w,y-dx/l*w])}
 g.beginPath();g.moveTo(L[0][0],L[0][1]);for(const p of L)g.lineTo(p[0],p[1]);for(let i=N;i>=0;i--)g.lineTo(Rr[i][0],Rr[i][1]);g.closePath();g.fillStyle=fill;g.fill()}
function hexes(g,col){const {W,H,U}=C,r=30*U,hx=r*Math.sqrt(3);g.save();g.beginPath();g.moveTo(0,H);for(let u=0;u<=1.001;u+=.02)g.lineTo(u*W,sy(u)+8*U);g.lineTo(W,H);g.closePath();g.clip();g.lineWidth=U;g.strokeStyle=col;
 for(let row=0,y=H*.7;y<H+r;y+=r*1.5,row++)for(let x=(row%2?hx/2:0)-hx;x<W+hx;x+=hx){g.globalAlpha=.3+.7*clamp((y-H*.72)/(H*.28),0,1);g.beginPath();for(let k=0;k<6;k++){const a=Math.PI/6+k*Math.PI/3;g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}g.closePath();g.stroke()}
 g.restore()}
function paint(gold){const {W,H,d,U}=C,c=document.createElement('canvas');c.width=Math.round(W*d);c.height=Math.round(H*d);const g=c.getContext('2d');g.scale(d,d);const R=rng(gold?11:5);
 let gr=g.createLinearGradient(0,0,0,H);
 if(gold){gr.addColorStop(0,'#0f0902');gr.addColorStop(.4,'#3f290a');gr.addColorStop(.72,'#7b5316');gr.addColorStop(1,'#5a3b0e')}else{gr.addColorStop(0,'#060a22');gr.addColorStop(.5,'#101842');gr.addColorStop(.72,'#19234f');gr.addColorStop(1,'#141c44')}
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 const lx=W*(gold?.62:.3);gr=g.createRadialGradient(lx,H*.62,0,lx,H*.62,H*.8);gr.addColorStop(0,gold?'rgba(255,190,90,.30)':'rgba(70,95,190,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 // дальний план: волосы не в фокусе
 const blur='filter' in g;if(blur)g.filter=`blur(${2.5*U}px)`;
 const dens=Math.max(.45,W/1400),nf=Math.round((gold?44:24)*dens);
 for(let i=0;i<nf;i++){const u=R(),x=u*W,y=sy(u),L=H*(gold?.35+R()*.6:.08+R()*.2),b=(R()-.5)*60*U;g.strokeStyle=gold?`rgba(18,10,2,${.35+R()*.25})`:`rgba(170,182,225,${.10+R()*.1})`;g.lineWidth=(gold?2.6:1.3)*U;g.beginPath();g.moveTo(x,y+4*U);g.quadraticCurveTo(x+b*.4,y-L*.5,x+b,y-L);g.stroke()}
 if(blur)g.filter='none';
 // кожа
 g.beginPath();g.moveTo(0,H);for(let u=0;u<=1.001;u+=.01)g.lineTo(u*W,sy(u));g.lineTo(W,H);g.closePath();
 gr=g.createLinearGradient(0,H*.68,0,H);
 if(gold){gr.addColorStop(0,'#6b4713');gr.addColorStop(.18,'#3b2609');gr.addColorStop(1,'#140b02')}else{gr.addColorStop(0,'#3a4370');gr.addColorStop(.18,'#242c54');gr.addColorStop(1,'#0c112d')}
 g.fillStyle=gr;g.fill();
 hexes(g,gold?'rgba(255,214,140,.16)':'rgba(170,186,240,.13)');
 g.save();g.beginPath();for(let u=0;u<=1.001;u+=.01)g.lineTo(u*W,sy(u));g.lineWidth=(gold?2.2:1.6)*U;g.strokeStyle=gold?'rgba(255,224,160,.8)':'rgba(205,214,250,.4)';if(gold){g.shadowColor='rgba(255,190,90,.95)';g.shadowBlur=22*U}g.stroke();g.restore();
 // волосы и фолликулы
 const n=Math.max(8,Math.round((gold?30:19)*dens)),bulbs=[];
 for(let i=0;i<n;i++){const u=(i+.5+(R()-.5)*.6)/n,x=u*W,yr=sy(u)+(18+R()*10)*U;
  if(gold){const L=H*(.5+R()*.5),b=(R()-.5)*90*U,lg=g.createLinearGradient(0,yr,0,yr-L);lg.addColorStop(0,'#0c0702');lg.addColorStop(1,'#3a260c');
   taper(g,x,yr,x+b*.35,yr-L*.5,x+b,yr-L,(4.2+R()*1.6)*U,U,lg);
   g.strokeStyle='rgba(255,220,150,.12)';g.lineWidth=U;g.beginPath();g.moveTo(x+1.3*U,yr-12*U);g.quadraticCurveTo(x+b*.35+1.3*U,yr-L*.5,x+b,yr-L);g.stroke()}
  else{const weak=R()<.35,L=H*(weak?.07+R()*.1:.16+R()*.27),b=(R()-.5)*(weak?130:70)*U,lg=g.createLinearGradient(0,yr,0,yr-L);lg.addColorStop(0,'rgba(132,142,190,.95)');lg.addColorStop(1,'rgba(222,228,250,.55)');
   taper(g,x,yr,x+b*(weak?.1:.35),yr-L*(weak?.75:.5),x+b,yr-L*(weak?.8:1),(2.1+R()*.8)*U,.5*U,lg);
   g.strokeStyle='rgba(150,162,205,.22)';g.lineWidth=U;g.beginPath();g.ellipse(x,yr+2*U,8*U,14*U,0,0,6.283);g.stroke();
   const bg2=g.createLinearGradient(0,yr-8*U,0,yr+10*U);bg2.addColorStop(0,'#a3acd0');bg2.addColorStop(1,'#4b5482');g.fillStyle=bg2;g.beginPath();g.ellipse(x,yr+2*U,4.6*U,8*U,0,0,6.283);g.fill()}
  bulbs.push([x,yr+2*U,R()*6.28])}
 // зерно и виньетка
 for(let i=0,m=W*H/900;i<m;i++){g.fillStyle=`rgba(255,255,255,${R()*.035})`;g.fillRect(R()*W,R()*H,1,1)}
 gr=g.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,Math.max(W,H)*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 return{c,bulbs}}
function buildCmp(){const d=Math.min(devicePixelRatio||1,2),W=cd.clientWidth,H=cd.clientHeight;if(!W||!H)return;Object.assign(C,{W,H,d,U:clamp(Math.sqrt(W*H)/1140,.55,1.6)});
 for(const c of[cd,cg]){c.width=Math.round(W*d);c.height=Math.round(H*d)}
 C.dull=paint(false);C.gold=paint(true);C.dirty=true;
 const R=rng(21);C.parts=[...Array(MOB?26:46)].map((_,i)=>({u:R(),v:R(),s:.012+R()*.03,p:R()*6.28,r:i<(MOB?7:13)?4+R()*2.2:.8+R()*1.4,big:i<(MOB?7:13)}))}
function drawCmp(t){if(!C.dull)return;const {W,H,d,U}=C;
 if(C.dirty){const g0=cd.getContext('2d');g0.setTransform(1,0,0,1,0,0);g0.drawImage(C.dull.c,0,0);C.dirty=false}
 const g=cg.getContext('2d');g.setTransform(1,0,0,1,0,0);g.drawImage(C.gold.c,0,0);g.setTransform(d,0,0,d,0,0);g.globalCompositeOperation='lighter';
 for(const b of C.gold.bulbs){const r=(26+7*Math.sin(t*1.6+b[2]))*U,gr=g.createRadialGradient(b[0],b[1],0,b[0],b[1],r);gr.addColorStop(0,'rgba(255,240,200,.95)');gr.addColorStop(.25,'rgba(255,196,90,.6)');gr.addColorStop(1,'rgba(255,150,30,0)');g.fillStyle=gr;g.beginPath();g.arc(b[0],b[1],r,0,6.283);g.fill()}
 g.globalCompositeOperation='source-over';
 for(const p of C.parts){const y=((p.v-t*p.s)%1+1)%1,px=p.u*W+Math.sin(t*.6+p.p)*14*U,py=H*(.1+y*.58),a=Math.sin(y*Math.PI),r=p.r*U;
  if(p.big){const gr=g.createRadialGradient(px,py,0,px,py,r*3.2);gr.addColorStop(0,`rgba(255,205,110,${.5*a})`);gr.addColorStop(1,'rgba(255,170,50,0)');g.fillStyle=gr;g.beginPath();g.arc(px,py,r*3.2,0,6.283);g.fill()}
  g.fillStyle=`rgba(255,${p.big?208:225},${p.big?120:160},${(p.big?.95:.6)*a})`;g.beginPath();g.ellipse(px,py,r,r*(p.big?1.25:1),0,0,6.283);g.fill()}}
function setSplit(v){split=clamp(v,.04,.96);cg.style.clipPath=`inset(0 0 0 ${split*100}%)`;$('#handle').style.left=split*100+'%'}
const cmpEl=$('#cmp');let drag=false;
const splitAt=e=>{const r=cmpEl.getBoundingClientRect();setSplit((e.clientX-r.left)/r.width)};
cmpEl.addEventListener('pointerdown',e=>{drag=true;autoSweep=false;splitAt(e)});
addEventListener('pointerup',()=>drag=false);
cmpEl.addEventListener('pointermove',e=>{if(drag||e.pointerType=='mouse'){autoSweep=false;splitAt(e)}});
if(MOB)$('#cmphint').textContent='Двигайте линию — сравните до и после';
new IntersectionObserver(e=>{cmpVis=e[0].isIntersecting}).observe($('#compare'));
buildCmp();let cmpRT;addEventListener('resize',()=>{clearTimeout(cmpRT);cmpRT=setTimeout(buildCmp,150)});

/* ---------- 3D: пачка и флакон ---------- */
let has3D=!!window.THREE;
try{const c=document.createElement('canvas');if(!(c.getContext('webgl2')||c.getContext('webgl')))has3D=false}catch(e){has3D=false}
if(!has3D)document.documentElement.classList.add('no3d');
const S={x:-1,y:.08,s:.52,ry:.5,rx:0,rz:0,box:1,mol:0,pod:0,pad:0,op:1},T={...S};
let render3D=()=>{};
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
function threadsArt(g,x,y,w,h,n,seed,k){const R=rng(seed),cols=['#ffffff','#8ea0ff','#4a5bd0','#3443b8','#c9d3ff','#5f73e6','#ffffff'];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 for(let i=0;i<n;i++){const x0=x+R()*w,a1=(20+R()*60)*k,a2=(8+R()*24)*k,f1=(.004+R()*.006)/k,f2=(.012+R()*.02)/k,p1=R()*6.28,p2=R()*6.28,dr=(R()-.5)*.5,c=cols[R()*cols.length|0],b=(1.2+R()*2.4)*k;
  g.fillStyle=c;g.globalAlpha=c=='#ffffff'?.95:.8;
  for(let t=-20;t<h+20;t+=b*2.3){const px=x0+Math.sin(t*f1+p1)*a1+Math.sin(t*f2+p2)*a2+dr*t,m=.35+.65*Math.abs(Math.sin(t*.01/k+p2));g.beginPath();g.arc(px,y+t,b*m,0,6.283);g.fill()}}
 g.restore();g.globalAlpha=1}
function para(g,text,x,y,maxW,lh){let line='';for(const wd of text.split(' ')){const t=line?line+' '+wd:wd;if(g.measureText(t).width>maxW&&line){g.fillText(line,x,y);y+=lh;line=wd}else line=t}if(line){g.fillText(line,x,y);y+=lh}return y}
function glenmark(g,cx,cy,sz){g.save();g.fillStyle='#d7192a';g.font=`800 ${sz}px "Roboto Condensed",Arial Narrow,sans-serif`;const w=g.measureText('GLENMARK').width;g.beginPath();g.arc(cx-w/2-sz*.75,cy-sz*.34,sz*.5,0,6.283);g.fill();g.fillText('GLENMARK',cx-w/2,cy);g.fillStyle='#fff';g.font=`800 ${sz*.7}px "Roboto Condensed",Arial Narrow,sans-serif`;g.fillText('G',cx-w/2-sz*.96,cy-sz*.1);g.restore()}
const SIDE=[['b','ЛОСЬОН МИНОКСИПРО ГЛЕНМАРК'],['p','Способствует активации действия и повышению эффективности миноксидила для лучшего роста волос'],['b','КОСМЕТИЧЕСКОЕ СРЕДСТВО'],['b','СПОСОБ ПРИМЕНЕНИЯ:'],['l','Используйте за 10 минут до применения миноксидила (наружного применения)'],['l','Убедитесь, что волосы и кожа головы чистые и сухие перед применением'],['l','Нанесите примерно 1 мл на кожу головы'],['l','Вмассируйте в кожу головы кончиками пальцев, дайте высохнуть'],['l','После высыхания используйте миноксидил как обычно'],['b','СОСТАВ (INCI Name):'],['p','Aqua, Phosphatidylcholine, Tromethamine, Tromethamine Hydrochloride, Glycerin, PEG-6 Caprylic / Capric Glyceride, 2-Phenoxyethanol, Polysorbate 80, Tocopheryl Acetate, Tetrasodium EDTA, Sodium Metabisulfite, Ethylhexylglycerin, Fragrance (Aloe Fresh), Tocopherol, Ascorbyl Palmitate, Hexyl Cinnamal, Linalool'],['b','УСЛОВИЯ ХРАНЕНИЯ:'],['p','Хранить при температуре не выше + 30 °C. Беречь от прямого воздействия тепла и солнечного света. Хранить в недоступном для детей месте.'],['box','ТОЛЬКО ДЛЯ НАРУЖНОГО ПРИМЕНЕНИЯ'],['p','Необходимо закрывать флакон после каждого использования. Хранить флакон плотно закрытым в картонной упаковке.']];
async function init3D(){
 try{await Promise.race([Promise.all([document.fonts.load('800 20px "Roboto Condensed"'),document.fonts.load('500 20px "Roboto Condensed"'),document.fonts.load('500 20px Manrope')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 const [logo,front]=await Promise.all([loadImg('assets/logo.png'),loadImg('assets/box-front.jpg')]);
 const R=new THREE.WebGLRenderer({canvas:$('#gl'),alpha:true,antialias:true});
 R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.outputColorSpace=THREE.SRGBColorSpace;
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,100);cam.position.set(0,0,10);
 scene.add(new THREE.HemisphereLight(0xe6ecff,0x232b66,1.15));
 // окружение для бликов на флаконе, колпачке и золотых сферах
 {const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(30,32,16),new THREE.MeshBasicMaterial({color:0x10184a,side:THREE.BackSide})));
  const lamp=(c,k,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
  lamp(0xffffff,5,7,9,9,9,6);lamp(0x9db4ff,3.2,-12,3,3,5,14);lamp(0xffffff,2.2,-3,-1,13,3,7);lamp(0xffe2b0,2,10,-4,-6,6,6);
  scene.environment=pm.fromScene(es,.03).texture;pm.dispose()}
 const key=new THREE.DirectionalLight(0xffffff,2.1);key.position.set(3,4,7);scene.add(key);
 const rim=new THREE.DirectionalLight(0x7f9bff,2.2);rim.position.set(-5,2,-4);scene.add(rim);
 const fill=new THREE.DirectionalLight(0xffffff,.7);fill.position.set(-4,1,6);scene.add(fill);
 const aniso=Math.min(8,R.capabilities.getMaxAnisotropy());
 const tex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;return t};
 const F=(wgt,sz,fam)=>`${wgt} ${sz}px "${fam||'Roboto Condensed'}",Arial Narrow,sans-serif`;
 // лицевая сторона — настоящая развёртка из презентации
 const frontT=front?new THREE.Texture(front):tex(400,1272,(g,w,h)=>{g.fillStyle='#14153a';g.fillRect(0,0,w,h);threadsArt(g,0,0,w,h*.6,26,2,1)});
 if(front){frontT.colorSpace=THREE.SRGBColorSpace;frontT.anisotropy=aniso;frontT.needsUpdate=true}
 // сторона с текстом — по тексту с настоящей пачки
 const side=tex(640,2032,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1b4f9c');gr.addColorStop(1,'#123a7c');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#fff';g.beginPath();g.arc(w-78,96,40,0,6.283);g.fill();g.fillStyle='#1c2f8f';g.font=F(800,56);g.fillText('G',w-95,116);
  let y=230;const x=36,mw=w-72;g.fillStyle='#fff';
  for(const [k,t] of SIDE){if(k=='b'){y+=16;g.font=F(800,30);y=para(g,t,x,y,mw,35)}else if(k=='p'){g.font=F(500,27);y=para(g,t,x,y,mw,32)}else if(k=='l'){g.font=F(500,27);g.fillRect(x+2,y-14,8,8);y=para(g,t,x+24,y,mw-24,32)}else{y+=22;g.lineWidth=2.5;g.strokeStyle='#fff';g.strokeRect(x,y-34,mw,52);g.font=F(800,27);g.fillText(t,x+14,y+2);y+=58}}
  y+=18;g.font=F(800,28);g.fillText('МЕРЫ',x,y);g.fillText('ПРЕДОСТОРОЖНОСТИ:',x,y+33);g.font=F(500,25);para(g,'Избегать попадания в глаза. В случае попадания в глаза немедленно промыть большим количеством воды',x,y+66,mw*.52,30);
  const bx=w*.6,by=y-10,bw=w*.34,bh=250;g.fillStyle='#fff';g.fillRect(bx,by,bw,bh);g.fillStyle='#111';const BR=rng(9);for(let yy=by+14;yy<by+bh-14;){const t2=2+BR()*5|0;g.fillRect(bx+48,yy,bw-64,t2);yy+=t2+2+BR()*4}g.save();g.translate(bx+34,by+bh-16);g.rotate(-Math.PI/2);g.font=F(500,20);g.fillText('4 610044 700062',0,0);g.restore();
  g.fillStyle='#fff';g.fillRect(0,h-88,w,88);glenmark(g,w/2+20,h-30,34)});
 const side2=tex(640,2032,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#15173f');gr.addColorStop(.55,'#1b3fae');gr.addColorStop(1,'#2a62c4');g.fillStyle=gr;g.fillRect(0,0,w,h);threadsArt(g,0,0,w,h-88,26,4,1.6);
  if(logo){g.save();g.translate(w/2,h*.62);g.rotate(-Math.PI/2);g.fillStyle='#16173d';g.fillRect(-460,-150,920,300);g.drawImage(logo,-390,-134,780,267);g.restore()}
  g.fillStyle='#fff';g.fillRect(0,h-88,w,88);glenmark(g,w/2+20,h-30,34)});
 const topT=tex(256,256,(g,w,h)=>{g.fillStyle='#17193f';g.fillRect(0,0,w,h);threadsArt(g,0,0,w,h,8,6,1)});
 // этикетка флакона — нарисована по образцу настоящей
 const label=tex(2048,900,(g,w,h)=>{const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#15173f');bg.addColorStop(1,'#0c0e2c');g.fillStyle=bg;g.fillRect(0,0,w,h);
  threadsArt(g,0,0,w,h*.905,54,7,1.5);
  const rg=g.createRadialGradient(w*.7,h*.74,10,w*.7,h*.74,w*.17);rg.addColorStop(0,'rgba(215,25,60,.9)');rg.addColorStop(1,'rgba(215,25,60,0)');g.fillStyle=rg;g.fillRect(w*.5,h*.3,w*.42,h*.605);
  g.fillStyle='#16173d';g.fillRect(w*.27,h*.215,w*.46,h*.375);
  if(logo){const lw=w*.33,lh=lw*logo.height/logo.width;g.drawImage(logo,w*.5-lw/2,h*.402-lh/2,lw,lh)}
  g.fillStyle='#fff';g.font=F(500,41,'Manrope');['ЛОСЬОН','ДЛЯ ПРИМЕНЕНИЯ','ПЕРЕД НАНЕСЕНИЕМ','МИНОКСИДИЛА'].forEach((s,i)=>g.fillText(s,w*.372,h*.69+i*51));
  g.font=F(800,66);g.fillText('60',w*.607,h*.862);g.font=F(700,38);g.fillText('мл',w*.607+72,h*.862);
  // оборот этикетки
  g.font=F(500,19);g.fillStyle='rgba(255,255,255,.92)';let yy=h*.12;g.font=F(800,21);g.fillText('СОСТАВ (INCI Name):',w*.8,yy);g.font=F(500,19);yy=para(g,SIDE[10][1],w*.8,yy+28,w*.17,24);g.font=F(800,21);g.fillText('СПОСОБ ПРИМЕНЕНИЯ:',w*.8,yy+18);g.font=F(500,19);para(g,'Используйте за 10 минут до применения миноксидила. Нанесите примерно 1 мл на чистую и сухую кожу головы, вмассируйте, дайте высохнуть.',w*.8,yy+46,w*.17,24);
  g.fillStyle='#fff';g.fillRect(w*.03,h*.1,w*.19,h*.72);g.fillStyle='#1b2256';g.font=F(800,22);g.fillText('ЛОСЬОН МИНОКСИПРО ГЛЕНМАРК',w*.04,h*.16);g.font=F(500,19);let y2=para(g,'Косметическое средство. Только для наружного применения. Хранить при температуре не выше + 30 °C, в недоступном для детей месте. Избегать попадания в глаза.',w*.04,h*.21,w*.17,25);g.font=F(800,42);g.fillText('EAC',w*.04,h*.72);g.font=F(500,19);g.fillText('60 мл  ·  партия / годен до: см. на упаковке',w*.04,h*.78);
  g.fillStyle='#fff';g.fillRect(0,h*.905,w,h*.1);glenmark(g,w*.5+22,h*.972,36)});
 const pack=new THREE.Group(),inner=new THREE.Group();pack.add(inner);scene.add(pack);
 const M=o=>new THREE.MeshStandardMaterial(Object.assign({roughness:.5,metalness:0,envMapIntensity:.55},o));
 const box=new THREE.Mesh(new THREE.BoxGeometry(.74,2.35,.74),[M({map:side2}),M({map:side}),M({map:topT}),M({color:0x17193f}),M({map:frontT,roughness:.42}),M({map:frontT})]);
 box.position.set(-.45,1.175,-.12);box.rotation.y=.66;inner.add(box);
 const bottle=new THREE.Group();inner.add(bottle);
 const V=a=>a.map(p=>new THREE.Vector2(p[0],p[1]));
 const liq=new THREE.Mesh(new THREE.LatheGeometry(V([[0,0],[.3,0],[.34,.035],[.35,.1],[.35,1.667],[0,1.667]]),72),new THREE.MeshPhysicalMaterial({color:0xb3a488,roughness:.6,clearcoat:.18,clearcoatRoughness:.4}));
 const glass=new THREE.Mesh(new THREE.LatheGeometry(V([[.352,1.6],[.352,1.866],[.31,1.975],[.2,2.05],[.14,2.08],[.14,2.11]]),72),new THREE.MeshPhysicalMaterial({color:0xa9bbff,roughness:.1,transparent:true,opacity:.2,clearcoat:.6,envMapIntensity:.55,side:THREE.DoubleSide,depthWrite:false}));
 const lab=new THREE.Mesh(new THREE.CylinderGeometry(.356,.356,.983,72,1,true,Math.PI,Math.PI*2),M({map:label,roughness:.38}));lab.position.y=.8275;
 const white=M({color:0xf7f8fc,roughness:.22,envMapIntensity:.9});
 const collar=new THREE.Mesh(new THREE.CylinderGeometry(.176,.176,.15,48),white);collar.position.y=2.165;
 const head=new THREE.Mesh(new THREE.CylinderGeometry(.118,.122,.35,48),white);head.position.y=2.415;
 const noz=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.03,16),M({color:0x2a2f45}));noz.rotation.z=Math.PI/2;noz.position.set(-.112,2.49,.04);
 bottle.add(liq,lab,glass,collar,head,noz);bottle.position.set(.45,0,.22);
 inner.position.y=-1.3;
 // подиум с тенью и светящаяся подложка
 const radial=(c0,c1)=>tex(256,256,(g,w)=>{const gr=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);gr.addColorStop(0,c0);gr.addColorStop(1,c1);g.fillStyle=gr;g.fillRect(0,0,w,w)});
 const pod=new THREE.Group();pack.add(pod);
 const podM=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.37,.2,96),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.55,metalness:0,envMapIntensity:.12,emissive:0xb9bfd6,emissiveIntensity:.42}));podM.position.y=-1.412;pod.add(podM);
 const shadow=new THREE.Mesh(new THREE.CircleGeometry(1.05,48),new THREE.MeshBasicMaterial({map:radial('rgba(10,20,70,.4)','rgba(10,20,70,0)'),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-1.299;pod.add(shadow);
 const pad=new THREE.Mesh(new THREE.CircleGeometry(2.1,64),new THREE.MeshBasicMaterial({map:radial('rgba(120,160,255,.55)','rgba(90,130,255,0)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pad.rotation.x=-Math.PI/2;pad.position.y=-1.3;pack.add(pad);
 // молекулы и золотые сферы
 const mol=new THREE.Group();pack.add(mol);
 const gold=M({color:0xe3c079,metalness:.25,roughness:.36,envMapIntensity:.7,emissive:0x6b4a12,emissiveIntensity:.35}),atom=M({color:0xeef2ff,roughness:.15,metalness:.1,envMapIntensity:1}),sg=new THREE.SphereGeometry(1,32,24);
 [[-1.25,.75,.2,.085],[1.35,.95,.1,.1],[1.15,-.5,.3,.07],[-1.05,-.78,.3,.06],[.75,1.42,-.2,.065],[-.62,1.3,.3,.05],[1.62,.1,-.2,.08],[-1.58,.05,-.2,.075],[.55,-1.02,.35,.045]].forEach(p=>{const m=new THREE.Mesh(sg,gold);m.position.set(p[0],p[1],p[2]);m.scale.setScalar(p[3]*(MOB?1:1.35));m.userData.b=p[1];mol.add(m)});
 const stick=new THREE.CylinderGeometry(.011,.011,1,8),up=new THREE.Vector3(0,1,0);
 [[-1.32,1.2,-.1],[1.48,1.4,-.2],[1.3,-.9,0],[-1.42,-.38,.1],[-.92,.32,.2],[1.02,.3,.2]].forEach((c,j)=>{const gm=new THREE.Group(),pts=[...Array(5)].map((_,i)=>new THREE.Vector3(Math.cos(i*1.256)*.16,Math.sin(i*1.256)*.16,(i%2)*.05));pts.push(new THREE.Vector3(.34,.21,0));
  pts.forEach((v,i)=>{const a=new THREE.Mesh(sg,atom);a.position.copy(v);a.scale.setScalar(.04);gm.add(a);const w=i==5?pts[0]:pts[(i+1)%5],s=new THREE.Mesh(stick,atom);s.position.copy(v).add(w).multiplyScalar(.5);s.scale.y=v.distanceTo(w);s.quaternion.setFromUnitVectors(up,w.clone().sub(v).normalize());gm.add(s)});
  gm.position.set(c[0],c[1],c[2]);gm.rotation.set(0,0,j*1.3);gm.userData.r=.2+j*.07;mol.add(gm)});
 let mx=0,my=0,sx=0,sy2=0;if(!MOB)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 let vw=1,vh=1;function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();vh=2*10*Math.tan(15*Math.PI/180);vw=vh*cam.aspect}size();addEventListener('resize',size);
 render3D=t=>{const k=RM?1:.12;for(const n in T)S[n]+=(T[n]-S[n])*k;sx+=(mx-sx)*.05;sy2+=(my-sy2)*.05;
  const vis=S.op>.01;pack.visible=vis;if(!vis){R.render(scene,cam);return}
  const sc=Math.max(.001,S.s*vh/2.6*S.op);
  pack.position.set(S.x*vw,S.y*vh+Math.sin(t*1.1)*.012*sc,0);pack.scale.setScalar(sc);
  pack.rotation.set(S.rx+sy2*.1,S.ry+sx*.45,S.rz+Math.sin(t*.7)*.014*(1-S.pod));
  box.visible=S.box>.02;box.scale.setScalar(Math.max(.001,S.box));box.position.set(-(.2+.25*S.box),1.175*S.box,-.12);bottle.position.x=.45*S.box;bottle.position.z=.22*S.box;
  pod.visible=S.pod>.02;pod.scale.set(S.pod,1,S.pod);
  pad.visible=S.pad>.02;pad.material.opacity=S.pad;
  mol.visible=S.mol>.02;mol.scale.setScalar(Math.max(.001,S.mol));mol.rotation.y=-S.ry-sx*.2;
  mol.children.forEach((m,i)=>{if(m.userData.b!==undefined)m.position.y=m.userData.b+Math.sin(t+i)*.06;else m.rotation.z=t*m.userData.r});
  R.render(scene,cam)};
}

/* ---------- позы упаковки по скроллу ---------- */
const P0={rx:0,rz:0,box:1,mol:0,pod:0,pad:0,op:1};
const mk=o=>Object.assign({},P0,o);
const POSE=MOB?{
 hero0:mk({x:0,y:.222,s:.362,ry:.05}),
 hero1:mk({x:0,y:.258,s:.34,ry:-.38,rz:0,mol:1}),
 compIn:mk({x:.25,y:-1.2,s:2,ry:.1}),
 comp0:mk({x:0,y:.36,s:2,ry:0,box:0,mol:0}),
 compMid:mk({x:0,y:.2,s:1.1,ry:3.3,box:0,mol:.5}),
 comp1:mk({x:0,y:-.02,s:.25,ry:6.283,box:0,mol:.7}),
 app1:mk({x:.03,y:.29,s:.255,ry:0}),
 app2:mk({x:.03,y:.29,s:.255,ry:-.35}),
 app3:mk({x:.03,y:.29,s:.255,ry:.75})
}:{
 hero0:mk({x:-.26,y:.11,s:.495,ry:.22}),
 hero1:mk({x:.21,y:.005,s:.66,ry:-.25,rz:0,rx:.02,mol:.85}),
 compIn:mk({x:.41,y:.08,s:1,ry:.12,box:.4}),
 compIn2:mk({x:.31,y:.11,s:1.08,ry:.06,box:.3}),
 comp0:mk({x:.075,y:.18,s:1.43,ry:0,box:0,mol:.35}),
 compMid:mk({x:0,y:-.02,s:.87,ry:3.3,box:0,mol:.8}),
 comp1:mk({x:0,y:-.1,s:.52,ry:6.283,box:0,mol:1}),
 app1:mk({x:-.26,y:.006,s:.607,ry:0}),
 app2:mk({x:-.26,y:.006,s:.607,ry:-.35}),
 app3:mk({x:-.26,y:.006,s:.607,ry:.75}),
 diag:mk({x:-.235,y:-.005,s:.62,ry:.75,pad:.55}),
 adv0:mk({x:.22,y:-.02,s:.555,ry:-.1,rx:.15,pod:1}),
 adv1:mk({x:.22,y:-.02,s:.555,ry:-.3,rx:.15,pod:1}),
 buy:mk({x:-.257,y:-.02,s:.525,ry:.05,rx:.15,pod:1})
};
const off=(p,dy,o)=>Object.assign({},p,{y:p.y+dy},o||{});
let anchors=[];
// первый экран: упаковка стоит над плашкой большого логотипа и не заходит на буквы при любой форме окна
const HERO_GAP=.012;
function fitHero(){if(MOB)return;const big=$('#biglogo'),ha=$('#ha'),W=innerWidth,H=innerHeight;if(!big.offsetWidth)return;
 const edge=(ha.offsetTop+big.offsetTop+(parseFloat(getComputedStyle(big,'::before').top)||0))/H,bot=edge-HERO_GAP,s=clamp(bot-$('#hdr').offsetHeight/H-.05,.3,.495),x=(ha.offsetLeft+big.offsetLeft+big.offsetWidth/2)/W-.5075;
 Object.assign(POSE.hero0,{x,y:.5-bot+s/2,s,ry:Math.atan(-x*5.359*W/H/10)})}
fitHero();addEventListener('resize',fitHero);
const top=el=>el.getBoundingClientRect().top+scrollY;
function poseAt(y){const A=anchors;if(!A.length)return POSE.hero0;if(y<=A[0][0])return A[0][1];
 for(let i=1;i<A.length;i++){const[a,pa]=A[i-1],[b,pb,lin]=A[i];if(y<=b){let k=(y-a)/Math.max(1,b-a);if(!lin)k=k*k*(3-2*k);const o={};for(const n in pa)o[n]=pa[n]+(pb[n]-pa[n])*k;return o}}
 return A[A.length-1][1]}

/* золотые линии от флакона к карточкам компонентов */
function drawLines(){if(MOB)return;const svg=$('#glines'),W=innerWidth,H=innerHeight,p=POSE.comp1,cx=W*(.5+p.x),bh=p.s*H,topY=H*(.5-p.y)-bh/2,br=.135*bh,sr=$('#comp').getBoundingClientRect();let s='';
 $$('.ccard').forEach((c,i)=>{const r=c.getBoundingClientRect(),x1=i?cx+br:cx-br,y1=topY+bh*(i?.56:.24),x2=i?r.left-sr.left-10:r.right-sr.left+10,y2=r.top-sr.top+(i?34:28),mx=(x1+x2)/2;
  s+=`<path pathLength="1" d="M${x1},${y1} C${mx},${y1-(i?10:70)} ${mx},${y2+(i?30:-20)} ${x2},${y2}"/><circle cx="${x1}" cy="${y1}" r="3.5"/><circle cx="${x2}" cy="${y2}" r="6"/>`});svg.innerHTML=s}
/* пунктирные линии от преимуществ к упаковке */
let advN=0;
function drawAdv(){if(MOB)return;const svg=$('#benelines'),W=innerWidth,H=innerHeight,p=POSE.adv0,ph=p.s*H,pw=.654*ph,px=W*(.5+p.x)-pw/2-10,py=H*(.5-p.y),sr=$('#benefits').getBoundingClientRect();let s='';
 $$('#alist li').forEach((li,i)=>{const r=li.getBoundingClientRect(),x1=r.right-sr.left+14,y1=r.top-sr.top+r.height/2,y2=py-ph*.3+i*ph*.19,dx=px-x1;s+=`<path class="${i<advN?'on':''}" d="M${x1},${y1} C${x1+dx*.55},${y1} ${x1+dx*.45},${y2} ${px},${y2}"/>`});svg.innerHTML=s}
function setAdv(n){if(n==advN)return;advN=n;$$('#alist li').forEach((li,i)=>li.classList.toggle('on',i<n));$$('#benelines path').forEach((pt,i)=>pt.classList.toggle('on',i<n))}

/* ---------- сценарий по скроллу ---------- */
const hdr=$('#hdr');
// доля прокрутки первого экрана: по ней шапка понимает, что уже вышло главное сообщение «ПРО продукт»
let heroK=()=>1;
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 ScrollTrigger.config({ignoreMobileResize:true});
 // плавный скролл с инерцией, как на референсах (только десктоп)
 let lenis=null;
 if(window.Lenis&&!MOB&&!RM){lenis=new Lenis({duration:1.1,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
 // переход по ссылкам: закреплённый экран открывается сразу в готовом виде (заголовок и карточки), а не с начала своей анимации
 const LAND={hero:.95,comp:MOB?.7:.9,app:.12,benefits:.7};
 $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const el=document.querySelector(id);if(!el)return;e.preventDefault();
  const st=ScrollTrigger.getAll().find(s=>s.pin&&s.trigger==el),k=el.id=='hero'&&!a.closest('.nav,#menu')?0:LAND[el.id]||0,pin=el.parentElement.classList.contains('pin-spacer')?el.parentElement:el;
  const y=Math.max(0,Math.round(st&&k?st.start+(st.end-st.start)*k:pin.getBoundingClientRect().top+scrollY-(id=='#buy'?0:1)));
  if(lenis)lenis.scrollTo(y,{duration:1.4});else window.scrollTo({top:y,behavior:RM?'auto':'smooth'})}));
 const big=$('#biglogo'),hlogo=$('#hdr .logo'),ha=$('#ha');
 // вступление
 if(!RM){gsap.from('#biglogo img',{y:60,opacity:0,duration:1.1,ease:'power3.out',delay:.2});}
 // первый экран: логотип улетает в шапку, выходит главное сообщение
 const flip=()=>{const t=hlogo.getBoundingClientRect(),bl=big.offsetLeft+ha.offsetLeft,bt=big.offsetTop+ha.offsetTop;return{x:t.left-bl,y:t.top-bt,s:t.width/Math.max(1,big.offsetWidth)}};
 const heroTL=gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:'+=130%',pin:true,scrub:.5,invalidateOnRefresh:true,onUpdate:s=>hdr.classList.toggle('showlogo',s.progress>.5)}});
 heroTL.to(big,{x:()=>flip().x,y:()=>flip().y,scale:()=>flip().s,ease:'power2.inOut',duration:.52},0)
  .fromTo(big,{'--pl':1},{'--pl':0,duration:.16},0).to(big,{opacity:.5,duration:.3},.06).to(big,{opacity:0,duration:.06},.5)
  .fromTo('.h-a .tr,.h-a .mtag',{opacity:1,y:0},{opacity:0,y:-40,duration:.25},0).fromTo('.h-a .br',{opacity:1,y:0},{opacity:0,y:-24,duration:.25},.03).to('#shint',{opacity:0,duration:.2},.03)
  .fromTo('#hbg .bg',{scale:1},{scale:1.16,ease:'none',duration:1},0)
  .to('#hbg',{opacity:.3,duration:.35},.1).to('#hbg',{opacity:1,duration:.4},.55)
  .fromTo('#arc',{opacity:1},{opacity:.3,duration:.3},.02)
  .to('#hb',{opacity:1,pointerEvents:'auto',duration:.01},.5).fromTo('#hb .col>*',{y:36,opacity:0},{y:0,opacity:1,stagger:.055,duration:.3,ease:'power2.out'},.5)
  .to({},{duration:.1});
 heroK=()=>{const s=heroTL.scrollTrigger;return clamp((scrollY-s.start)/Math.max(1,s.end-s.start),0,1)};
 ScrollTrigger.create({start:()=>innerHeight*1.4,end:'max',onToggle:s=>s.isActive&&hdr.classList.add('showlogo')});
 // «Проблема и решение»: карточка поднимается, растёт и раскрывается на весь экран
 const c0='inset(34% 21% 6% 21% round 24px)',c1='inset(15% 11% 11% 11% round 24px)';
 gsap.fromTo('#cmp',{clipPath:c0},{clipPath:c1,ease:'none',scrollTrigger:{trigger:'#compare',start:'top bottom',end:'top top',scrub:true}});
 const cmpTL=gsap.timeline({scrollTrigger:{trigger:'#compare',start:'top top',end:'+=120%',pin:true,scrub:.5}});
 cmpTL.fromTo('#cmp',{clipPath:c1},{clipPath:'inset(0% 0% 0% 0% round 0px)',duration:.5,ease:'power1.inOut',immediateRender:false})
  .to('.cmp .lbl.l',{opacity:1,duration:.15},.42).to('.cmp .lbl.r',{opacity:1,duration:.15},.5).to('.cmp .hint,.cmp .note,.handle',{opacity:1,duration:.15},.5).to({},{duration:.35});
 // компоненты: наезд на этикетку, оборот, карточки и золотые линии
 const compTL=gsap.timeline({scrollTrigger:{trigger:'#comp',start:'top top',end:'+=190%',pin:true,scrub:.5,onRefresh:drawLines}});
 compTL.fromTo('#comphead',{opacity:0,y:-24},{opacity:1,y:0,duration:.14},.5).to('.ccard.c1',{opacity:1,duration:.12},.62);
 if(MOB)compTL.to('.ccard.c1',{opacity:0,duration:.08},.78);
 compTL.to('.ccard.c2',{opacity:1,duration:.12},MOB?.84:.7).fromTo('#glines',{'--o':1},{'--o':0,duration:.2,ease:'none'},.62).to({},{duration:.12});
 // применение: шаги, таймер и фон, который светлеет к третьему шагу
 const nodes=$$('.node'),steps=$$('.step');let cur=-2;
 const appST=ScrollTrigger.create({trigger:'#app',start:'top top',end:'+=230%',pin:true,scrub:true,onUpdate:s=>{const p=s.progress,i=p<.06?-1:p<.34?0:p<.7?1:2;
  if(i!=cur){cur=i;steps.forEach((e,j)=>e.classList.toggle('on',j==i));nodes.forEach((e,j)=>e.classList.toggle('on',j<=Math.max(0,i)))}
  $('#rail').style.width=clamp((p-.2)/.5*100,0,100)+'%';
  $('#appbright').style.opacity=clamp((p-.3)/.5,0,1);
  const tp=clamp((p-.36)/.32,0,1),sec=Math.round(600*(1-tp));$('#timer').textContent=`${sec/60|0}:${String(sec%60).padStart(2,'0')}`;$('#tring').style.strokeDashoffset=339.3*tp}});
 // преимущества: по одному, упаковка разворачивается
 let advST=null;
 if(!MOB)advST=ScrollTrigger.create({trigger:'#benefits',start:'top top',end:'+=140%',pin:true,scrub:true,onRefresh:drawAdv,onUpdate:s=>setAdv(clamp(Math.floor((s.progress+.14)/.2),0,4))});
 else $$('#alist li').forEach(li=>ScrollTrigger.create({trigger:li,start:'top 82%',onEnter:()=>li.classList.add('on')}));
 // появления
 const rv={opacity:0,y:34},rvTo=o=>Object.assign({opacity:1,y:0,duration:.9,ease:'power3.out'},o);
 $$('.reveal').forEach(el=>gsap.fromTo(el,rv,rvTo({scrollTrigger:{trigger:el,start:'top 88%'}})));
 $$('.stagger').forEach(el=>{const kids=[...el.children].filter(k=>!k.classList.contains('wire'));gsap.fromTo(kids,rv,rvTo({stagger:.11,scrollTrigger:{trigger:el,start:'top 86%'}}))});
 gsap.fromTo('.shop',{opacity:0,y:26},{opacity:1,y:0,duration:.6,stagger:.09,ease:'power2.out',scrollTrigger:{trigger:'#shopsA',start:'top 90%'}});
 const n40=$('#n40'),cnt={v:0};gsap.to(cnt,{v:40,duration:1.4,ease:'power2.out',onUpdate:()=>n40.textContent=Math.round(cnt.v),scrollTrigger:{trigger:n40,start:'top 88%'}});
 ScrollTrigger.create({trigger:'#bars',start:'top 80%',once:true,onEnter:()=>$$('#bars i').forEach(i=>i.style.width=i.dataset.w+'%')});
 // якоря позы упаковки
 function buildAnchors(){fitHero();const P=POSE,h=innerHeight,st=id=>ScrollTrigger.getAll().find(s=>s.pin&&s.trigger&&s.trigger.id==id),hS=st('hero'),kS=st('comp'),aS=appST,
   at=(s,k)=>s.start+(s.end-s.start)*k,gone=p=>Object.assign({},p,{op:0}),max=ScrollTrigger.maxScroll(window);
  const A=[[0,P.hero0],[at(hS,.06),P.hero0],[at(hS,.72),P.hero1],[hS.end,P.hero1],[hS.end+h,off(P.hero1,1),1],[hS.end+h+2,off(P.hero1,1,{op:0})]];
  if(MOB)A.push([kS.start-h*.3,gone(P.comp0)],[at(kS,.12),P.comp0]);
  else{const aT=Math.min(top($('#aud'))+h*.1,kS.start-h*.9);A.push([aT,Object.assign({},P.compIn,{x:.72,op:0})],[aT+h*.02,Object.assign({},P.compIn,{x:.72})],[aT+h*.3,P.compIn],[kS.start-h*.3,P.compIn2],[at(kS,.1),P.comp0])}
  A.push([at(kS,.4),P.compMid],[at(kS,.6),P.comp1],[kS.end,P.comp1],[aS.start,P.app1],[at(aS,.3),P.app1],[at(aS,.4),P.app2],[at(aS,.66),P.app2],[at(aS,.78),P.app3],[aS.end,P.app3]);
  if(MOB)A.push([aS.end+h,off(P.app3,1),1],[aS.end+h+2,off(P.app3,1,{op:0})]);
  else{const vS=advST,b=top($('#buy')),bIn=off(P.buy,-1.1);
   if(vS.start>aS.end)A.push([aS.end+h*.6,P.diag],[vS.start-h*.75,P.diag],[vS.start,P.adv0],[at(vS,.85),P.adv1],[vS.end,P.adv1],[vS.end+h,off(P.adv1,1),1],[vS.end+h+2,off(P.adv1,1,{op:0})]);
   else A.push([aS.end+h,off(P.app3,1),1],[aS.end+h+2,off(P.app3,1,{op:0})]);
   A.push([b-h-2,gone(bIn)],[b-h,bIn],[b,P.buy,1]);
   if(max>b+4)A.push([max,off(P.buy,(max-b)/h),1])}
  anchors=A.sort((a,b)=>a[0]-b[0])}
 ScrollTrigger.addEventListener('refresh',buildAnchors);
 ScrollTrigger.refresh();
}else{$$('.reveal,.stagger>*').forEach(e=>e.style.opacity=1);$$('#alist li').forEach(li=>li.classList.add('on'));$('#hb').style.opacity=1;$$('.step')[0].classList.add('on')}

/* ---------- шапка: светлая на белых секциях, активный пункт, кнопка на телефоне ---------- */
const SECS=$$('main section'),NAV=$$('.nav a'),FB=$('#fbuy');let lastY=-1,lastKey=null;
function navSync(){if(scrollY==lastY)return;lastY=scrollY;FB.classList.toggle('show',scrollY>innerHeight*(MOB?1.6:1.36));const y=MOB?30:40,sec=SECS.find(s=>{const r=s.getBoundingClientRect();return r.top<=y&&r.bottom>y});if(!sec)return;
 // на заставке с большим логотипом ничего не подчёркнуто; «ПРО продукт» подчёркивается, когда вышло главное сообщение
 const g=sec.id=='hero'&&heroK()<=.5?'':sec.dataset.g,key=sec.id+'|'+g;if(key==lastKey)return;lastKey=key;
 hdr.classList.toggle('onlight',sec.classList.contains('light'));NAV.forEach(a=>a.classList.toggle('on',a.dataset.g==g))}

/* ---------- цикл ---------- */
const t0=performance.now();
function loop(now){const t=(now-t0)/1000;
 if(heroVis&&!RM)drawThreads(t);
 if(cmpVis){if(autoSweep&&!RM)setSplit(.5+.16*Math.sin(t*.9));drawCmp(t)}
 navSync();Object.assign(T,poseAt(scrollY));render3D(t);requestAnimationFrame(loop)}
if(RM)drawThreads(0);
(has3D?init3D():Promise.resolve()).catch(e=>{console.warn(e);document.documentElement.classList.add('no3d')}).finally(()=>requestAnimationFrame(loop));
document.fonts&&document.fonts.ready.then(()=>window.ScrollTrigger&&ScrollTrigger.refresh());
})();
