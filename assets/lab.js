/* "From chaos to clarity": a seeded simulated dataset and ordinary least squares run in the browser.
   Also builds the pages behind the doors and the About page. */
const LB={exploring:'Explore my work',ds:'Data science projects',research:'Research & writing'};
const ORDER=['exploring','ds','research'];
const DOORLINE={exploring:'Apps, maps and tools I built because a problem bugged me.',ds:'Modelling, forecasting and data engineering on real data.',research:'A peer-reviewed paper and evaluation work from industry.'};

/* seeded random numbers, so every visitor sees the same dataset */
function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function gauss(r){let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283185*v)}
/* simulated study: x on 0..10, y = 1.8 + 0.62x + noise(sd 1.1) */
function dataset(n,seed=7){const r=rng(seed),d=[];for(let i=0;i<n;i++){const x=r()*10;d.push({x,y:1.8+.62*x+gauss(r)*1.1})}return d}
/* ordinary least squares, with the standard error of the fitted mean for a 95% band */
function ols(pts){const n=pts.length;if(n<3)return null;let sx=0,sy=0;for(const p of pts){sx+=p.x;sy+=p.y}
 const mx=sx/n,my=sy/n;let sxx=0,sxy=0,syy=0;for(const p of pts){const dx=p.x-mx,dy=p.y-my;sxx+=dx*dx;sxy+=dx*dy;syy+=dy*dy}
 const b=sxy/sxx,a=my-b*mx;let sse=0;for(const p of pts){const e=p.y-a-b*p.x;sse+=e*e}const s=Math.sqrt(sse/(n-2));
 return{a,b,n,r2:1-sse/syy,s,mx,sxx,se:x=>s*Math.sqrt(1/n+(x-mx)*(x-mx)/sxx)}}
/* k-means (Lloyd's algorithm); returns every iteration so the page can show it */
function kmeans(pts,k,r,iters=12){let C=[...Array(k)].map(()=>{const p=pts[Math.floor(r()*pts.length)];return{x:p.x,y:p.y}}),steps=[];
 for(let it=0;it<iters;it++){const lab=pts.map(p=>{let bi=0,bd=1e9;C.forEach((c,i)=>{const d=(p.x-c.x)**2+(p.y-c.y)**2;if(d<bd){bd=d;bi=i}});return bi});
  let inertia=0;pts.forEach((p,i)=>{const c=C[lab[i]];inertia+=(p.x-c.x)**2+(p.y-c.y)**2});
  steps.push({C:C.map(c=>({...c})),lab,inertia});
  const N=C.map(()=>({x:0,y:0,n:0}));pts.forEach((p,i)=>{const q=N[lab[i]];q.x+=p.x;q.y+=p.y;q.n++});
  const C2=N.map((q,i)=>q.n?{x:q.x/q.n,y:q.y/q.n}:C[i]);const moved=C2.reduce((m,c,i)=>m+Math.hypot(c.x-C[i].x,c.y-C[i].y),0);C=C2;if(moved<1e-4)break}
 return steps}

/* shapes the particles can settle into, inside a box [x,y,w,h] */
const GLYPH={
 ring(b,n){const cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,R=Math.min(b[2],b[3])*.42,o=[];for(let i=0;i<n;i++){const k=i/n;
  if(k<.6){const a=k/.6*6.2832;o.push({x:cx+Math.cos(a)*R,y:cy+Math.sin(a)*R})}else if(k<.85){const a=(k-.6)/.25*6.2832;o.push({x:cx+Math.cos(a)*R*.36,y:cy+Math.sin(a)*R*.36})}
  else{const a=k*977%6.2832,q=Math.sqrt((k-.85)/.15)*R*.1;o.push({x:cx+R+Math.cos(a)*q,y:cy+Math.sin(a)*q,acc:1})}}return o},
 scatter(b,n,seed=11){const d=dataset(n,seed),f=ols(d);return{pts:d.map(p=>({x:b[0]+p.x/10*b[2],y:b[1]+b[3]-(p.y+1)/10*b[3]})),fit:f,map:(x,y)=>[b[0]+x/10*b[2],b[1]+b[3]-(y+1)/10*b[3]]}},
 doc(b,n){const w=Math.min(b[2],b[3]*.75),h=w/.75,x0=b[0]+(b[2]-w)/2,y0=b[1]+(b[3]-h)/2,rows=10,len=[1,.9,.96,.55,1,.94,.86,1,.7,.5],sl=[];
  for(let j=0;j<rows;j++){const y=y0+h*(j+1)/(rows+1);for(let x=0;x<=w*len[j];x+=Math.max(3,w/22))sl.push({x:x0+x,y,hl:j===4})}
  return[...Array(n)].map((_,i)=>sl[Math.floor(i/n*sl.length)])}
};
const cols=()=>{const c=getComputedStyle(document.documentElement);return{acc:c.getPropertyValue('--acc').trim(),ink:c.getPropertyValue('--ink').trim(),mute:c.getPropertyValue('--mute').trim(),mark:c.getPropertyValue('--mark').trim(),line:c.getPropertyValue('--line').trim(),page:c.getPropertyValue('--page').trim()}};
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const fitCanvas=cv=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);const cx=cv.getContext('2d');cx.setTransform(d,0,0,d,0,0);return[r.width,r.height,cx]};
const sq=(cx,x,y,s,hollow)=>{if(hollow){cx.strokeRect(x-s/2,y-s/2,s,s)}else cx.fillRect(x-s/2,y-s/2,s,s)};
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ease=t=>{t=clamp(t);return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t;

/* the pages behind the doors */
function pages(o){
 const tabs=()=>ORDER.map(k=>`<a href="#${k}" data-k="${k}">${LB[k].replace('&','&amp;')}</a>`).join('');
 document.body.insertAdjacentHTML('afterbegin',`<header class="bar"><div class="in"><a class="me" href="#">Muhammad Ahmed</a><nav class="tabs" aria-label="Sections">${tabs()}</nav><div class="end"><a href="#about" data-k="about">About</a><a href="#contact" data-contact>Get in touch</a><button class="tbtn" data-theme-btn>Light</button></div></div></header>`);
 const main=document.createElement('main');main.className='pg';main.id='pg';main.tabIndex=-1;
 document.querySelector('script[src$="common.js"]').before(main);
 main.addEventListener('click',e=>{const a=e.target.closest('[data-contact]');if(a){e.preventDefault();const d=document.querySelector('dialog.contact');d&&d.showModal()}});
 const card=p=>p.img?`<img src="${p.img}" alt="" loading="lazy">`:esc(p.t);
 const view=k=>{const v=V[k],ids=v.p.filter(id=>!(o.exclude||[]).includes(id)),[f,...rest]=ids.map(id=>({id,...P[id]})),i=ORDER.indexOf(k),nx=ORDER[(i+1)%3];
  return `<section class="vt"><p class="mono">${String(i+1).padStart(2,'0')} / 03</p><h1>${LB[k].replace('&','&amp;')}</h1><p class="say">${esc(v.say)}</p></section>
  ${o.layout==='cards'?`<div class="cards">${ids.map((id,j)=>{const p=P[id],inner=`${p.img?`<div class="shot"><img src="${p.img}" alt="" loading="lazy"></div>`:`<div class="shot type" aria-hidden="true">${esc(p.t)}</div>`}<h3>${esc(p.t)}</h3><p>${esc(p.one)}</p><small>${esc(p.team||p.c)}${p.pg?'':' · write-up coming'}</small>`;
   /* a project with no page yet is shown, not linked, so it never sends anyone back to the start */
   return p.pg?`<a class="card" href="${href(p)}"${tgt(p)} style="animation-delay:${.08+j*.05}s">${inner}</a>`:`<article class="card off" style="animation-delay:${.08+j*.05}s">${inner}</article>`}).join('')}</div>
  `:`<a class="feat" href="${href(f)}"${tgt(f)}><div class="shot${f.img?'':' type'}">${f.img?`<img src="${f.img}" alt="">`:`<span>${esc(f.c)}</span>`}</div><div><p class="meta">${esc(f.team||f.c)}</p><h2>${esc(f.t)}</h2><p>${esc(f.one)}</p></div></a>
  <ol class="rows">${rest.map((p,j)=>`<li style="animation-delay:${.12+j*.05}s"><a href="${href(p)}"${tgt(p)}><span class="n">${String(j+2).padStart(2,'0')}</span><div><h3>${esc(p.t)}</h3><p>${esc(p.one)}</p><small>${esc(p.team||p.c)}</small></div><span class="th" aria-hidden="true">${card(p)}</span></a></li>`).join('')}</ol>
  `}<nav class="next" aria-label="More"><a href="#">‹ Browse sections</a><a href="#${nx}">Next: ${LB[nx].replace('&','&amp;')} ›</a></nav>`};
 const aboutU=()=>`<section class="abu"><div class="t"><h1>Muhammad Ahmed</h1>
  ${o.roles==='one'?'<p class="r1">Master of Data Science and Analytics, University of Calgary</p><p class="r2"><span>Former Lead AI Data Analyst, S&amp;P Global</span> <span>Co-author, ACL Findings 2026</span> <span>BE Mechanical Engineering, NUST</span></p>':'<ul class="roles"><li>Master of Data Science and Analytics, University of Calgary</li><li>Lead AI Data Analyst, S&amp;P Global</li><li>Co-author, ACL Findings 2026</li><li>BE Mechanical Engineering, NUST</li></ul>'}
  <p>${o.bio||'(2025–2026) Led the analysis of a production AI agent at S&amp;P Global, reviewing more than 10,000 of its answers to find where it went wrong. Co-authored a benchmark, published at ACL Findings 2026, that tests whether language models catch contradictions in documents. Now studying data science at the University of Calgary, and building tools when something is slow or manual.'}</p>
  <p><a href="#ds">Data science projects</a> · <a href="https://github.com/Mahmedkpk">GitHub</a> · <a href="mailto:${EMAIL}?subject=Role%20inquiry">Email me about a role</a></p></div>
  ${o.photo==='cut'?'<div class="pic cut"><img class="me" src="img/me-cut.webp" alt="Muhammad Ahmed" width="700" height="871"></div>':'<div class="pic"><div class="me-photo"><img src="img/me.webp" alt="Muhammad Ahmed" width="640" height="640"></div></div>'}</section>`;
 const about=()=>o.about==='umer'?aboutU():`<section class="vt"><p class="mono">About</p><h1>Hello, I’m Ahmed.</h1><p class="say">Data scientist. I turn messy data into decisions, and build the tools that act on them.</p></section>
  <div class="ab"><div><div class="me-photo"><img src="img/me.webp" alt="Muhammad Ahmed" width="640" height="640"></div>
  <ol class="path"><li><span class="y">2026–27</span><div><b>Master of Data Science and Analytics</b><span>University of Calgary</span></div></li><li><span class="y">2026</span><div><b>Co-author, ACL Findings 2026</b><span>Document inconsistency benchmark</span></div></li><li><span class="y">2025–26</span><div><b>Lead AI Data Analyst</b><span>S&amp;P Global</span></div></li><li><span class="y">Earlier</span><div><b>BE Mechanical Engineering</b><span>NUST</span></div></li></ol></div>
  <div><p>I trained as a mechanical engineer and moved into data science.</p><p>At S&amp;P Global I led analysis of a production AI agent, reading more than 10,000 of its answers to show where it went wrong. I also co-authored a benchmark, published at ACL Findings 2026, that tests whether language models catch contradictions in documents.</p><p>Now I’m doing a Master of Data Science and Analytics at the University of Calgary. When something is slow, manual or confusing, I usually end up building the tool that fixes it.</p><p class="small">Draft wording for you to edit.</p></div></div>`;
 const foot=`<footer>Muhammad Ahmed <a href="p/services.html">Discuss a project</a><a href="#contact" data-contact>Mahmedkpk@gmail.com</a><a href="https://github.com/Mahmedkpk">GitHub</a><a href="https://aclanthology.org/2026.findings-acl.1675/">ACL paper</a></footer>`;
 let last=null;
 const route=first=>{const h=location.hash.slice(1),root=document.documentElement;if(h==='contact'){document.querySelector('dialog.contact')?.showModal();return}
  const isV=!!V[h],isA=h==='about';root.classList.toggle('page',isV||isA);
  document.querySelectorAll('.bar [data-k]').forEach(a=>a.dataset.k===h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(isV||isA){main.innerHTML=(isV?view(h):about())+foot;main.classList.remove('in');void main.offsetWidth;main.classList.add('in');
   if(!first){scrollTo(0,0);main.focus({preventScroll:true})}if(isV)remember(h);
   document.title=(isV?LB[h]:'About')+' · '+o.title;o.onPage&&o.onPage(h,last);last=h}
  else{document.title=o.title;o.onIntro&&o.onIntro(first,last);last=null}};
 addEventListener('hashchange',()=>route(false));
 return{start(){route(true)}};
}
