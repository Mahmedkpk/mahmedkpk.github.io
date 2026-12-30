/* Project data, views, theme and contact panel. One record per project: a new project is one more line here. */
const P={
 wx:{t:'Prairie Weather',c:'Android · Kotlin · Python',one:'A pixel-art Calgary live wallpaper and Windows widget that follows the real sky.',img:'img/prairie-weather.jpg',pg:'p/wx.html',s:'Personal build',yr:2026,x:.92,y:.86},
 transit:{t:'Where’s My Bus? Control Room',c:'Team project · DATA 604',one:'A classroom app: simulated buses on real Calgary routes, every answer a PostGIS query.',img:'img/transit-classroom.jpg',pg:'p/wheres-my-bus.html',s:'Live app',ok:1,team:'With Bushra Fatima, Jenny Dang, Jose Garcia and Joy Umejiego',yr:2026,x:.72,y:.62},
 transitds:{t:'Where’s My Bus? Streaming data',c:'Team project · Data engineering',one:'An hour of Calgary Transit’s live feed, 2.4M rows, taken from bronze to silver in PostGIS.',img:'img/transit-pipeline.jpg',pg:'p/wheres-my-bus.html',s:'Team of 5',team:'With Bushra Fatima, Jenny Dang, Jose Garcia and Joy Umejiego',yr:2026,x:.5,y:.6},
 live:{t:'Calgary Transit Live',c:'Real-time map · Open data',one:'Every reporting Calgary bus on one map, refreshed every 15 seconds.',img:'img/transit-live.jpg',pg:'p/live.html',s:'Live',ok:1,yr:2026,x:.82,y:.74},
 bench:{t:'Financial Companion',c:'Android · On-device ML · Benchmarking',one:'A PDF parser recovered all 515 transaction rows across three statements. I used that result to design a review process for a budgeting app.',img:'img/budget-concept.jpg',pg:'p/financial-companion.html',s:'Concept',yr:2026,x:.7,y:.8},
 brief:{t:'Daybreak market brief',c:'Python · Pipelines',one:'Python computes the market numbers; a language model only writes the summary around them.',pg:'p/daybreak.html',s:'In progress',yr:2026,x:.62,y:.7},
 tree:{t:'Family tree graph',c:'Graph modelling · FastAPI',one:'Every relation, cousins to in-laws, worked out from just two kinds of link.',img:'img/p/family-tree/tree.jpg',pg:'p/family-tree.html',s:'Demo coming',yr:2026,x:.78,y:.9},
 tools:{t:'Workflow experiments',c:'Experiments',one:'Small tools I build to work faster: orchestration, a skills library, a usage widget.',s:'Experiments',yr:2026,x:.88,y:.66},
 toolkit:{t:'Statistics toolkit',c:'Statistics · R · DATA 602',one:'A “which test do I use?” guide for statistics, with real R output for every example.',img:'img/p/toolkit/site.jpg',pg:'p/toolkit.html',s:'Live',ok:1,yr:2026,x:.4,y:.3},
 site:{t:'This website',c:'Web · Design',one:'Plain HTML, CSS and JavaScript, with a live regression line in the background.',img:'img/p/site/intro.jpg',pg:'p/site.html',s:'Live',ok:1,yr:2026,x:.95,y:.55},
 heart:{t:'Which tests point to heart disease?',c:'Team project · Statistics · R',one:'Hypothesis tests, then a logistic regression that sorted 84% of unseen patients correctly.',img:'img/heart-odds-ratios.jpg',pg:'p/heart.html',s:'Team of 4',team:'With Divine Samuel, Joy Umejiego and Sandra Igboanugo',yr:2026,x:.12,y:.32},
 tree601:{t:'Heart disease decision tree',c:'Team project · Python',one:'A four-level tree reached 81% accuracy on data also used to choose its depth. What did the extra splits add?',img:'img/heart-tree-depth.jpg',pg:'p/tree601.html',s:'Team of 3',team:'With Joy Umejiego and Sandra Igboanugo',yr:2026,x:.2,y:.22},
 datathon:{t:'Heavy-oil production forecast',c:'Forecasting · Energy',one:'In a datathon backtest, my model averaged 1.0% error on annual fleet production. The decline-curve baseline averaged 3.1%.',img:'img/p/datathon/s01.jpg',pg:'p/datathon.html',s:'Slides + write-up',yr:2026,x:.18,y:.84},
 cyclistic:{t:'Cyclistic bike-share study',c:'Analytics · R',one:'How 5.7M rides differ between members and casual riders, end to end in R.',img:'img/p/cyclistic/s1.jpg',pg:'p/cyclistic.html',s:'On GitHub',ok:1,yr:2024,x:.08,y:.5},
 acl:{t:'Finding inconsistencies in documents',c:'Research · NLP',one:'Co-author of a benchmark testing whether LLMs catch contradictions in documents.',pg:'https://aclanthology.org/2026.findings-acl.1675/',ext:1,s:'ACL Findings 2026',ok:1,yr:2026,x:.3,y:.96},
 sp:{t:'Agent evaluation at S&P Global',c:'AI evaluation · Work',one:'I led the analysis of 10,000+ responses from a production AI agent. See my experience and research.',pg:'#about',s:'Work',yr:2025,x:.34,y:.9}
};
const V={
 exploring:{t:'Just exploring',h:'What I’m building',say:'Maps, apps and tools, from a live Calgary bus map to an early budgeting prototype.',p:['live','bench','wx','transit','toolkit','tree','brief','site','tools']},
 ds:{t:'Data science',h:'Data science',say:'How I test forecasts, evaluate AI systems and build data pipelines. The case studies include independent work and university team projects.',p:['datathon','bench','transitds','cyclistic','sp','heart','tree601','toolkit']},
 research:{t:'Research',h:'Research',say:'A peer-reviewed paper, a benchmark of on-device models, and evaluation work from industry.',p:['acl','bench','sp']}
};
/* short career path, shown above the footer */
const PATH=[['2026–27','Master of Data Science and Analytics','University of Calgary'],['2026','Co-author, ACL Findings 2026','document inconsistency benchmark'],['2025–26','Lead AI Data Analyst','S&P Global'],['Earlier','BE Mechanical Engineering','NUST']];
const pathHTML=()=>`<section class="path" aria-labelledby="path-h"><h2 id="path-h">Path so far</h2><dl>${PATH.map(r=>`<dt>${r[0]}</dt><dd>${r[1]} <span>· ${r[2]}</span></dd>`).join('')}</dl></section>`;
document.querySelectorAll('[data-path]').forEach(e=>e.outerHTML=pathHTML());
const EMAIL='Mahmedkpk@gmail.com';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=p=>p.pg||'#';
const tgt=p=>p.ext?' rel="noopener"':'';

/* The field: drifting points with a live least-squares line and its band. Sized to its own box, paused off screen. */
function field(cv,o={}){
 const cx=cv.getContext('2d'),host=o.host||cv.parentElement;let W=0,H=0,pts=[],mouse=null,raf=0,on=true;
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const size=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);seed()};
 const seed=()=>{pts=[];const n=Math.round(Math.min(o.max||150,W*H/(o.per||9000)));for(let i=0;i<n;i++){const x=Math.random()*W;pts.push({x,y:H*.78-x*.4*H/W+(Math.random()-.5)*H*.5,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25})}};
 const tick=()=>{const cs=getComputedStyle(document.documentElement),ink=cs.getPropertyValue('--ink').trim(),acc=cs.getPropertyValue('--line-acc').trim()||cs.getPropertyValue('--acc').trim();
  cx.clearRect(0,0,W,H);let sx=0,sy=0,sxx=0,sxy=0,syy=0;const n=pts.length;if(n<3){raf=requestAnimationFrame(tick);return}
  for(const p of pts){if(p.u){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;syy+=p.y*p.y;continue}if(mouse){const dx=mouse.x-p.x,dy=mouse.y-p.y;if(dx*dx+dy*dy<25600){p.vx+=dx/9000;p.vy+=dy/9000}}
   p.vx=p.vx*.985+(Math.random()-.5)*.02;p.vy=p.vy*.985+(Math.random()-.5)*.02;p.x+=p.vx;p.y+=p.vy;
   if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;syy+=p.y*p.y}
  const b=(n*sxy-sx*sy)/(n*sxx-sx*sx),a=(sy-b*sx)/n,r=(n*sxy-sx*sy)/Math.sqrt((n*sxx-sx*sx)*(n*syy-sy*sy));
  let se=0;for(const p of pts){const e=p.y-(a+b*p.x);se+=e*e}const sd=Math.sqrt(se/(n-2));const k=o.alpha||1;
  if(o.line!==false){cx.globalAlpha=.05*k;cx.fillStyle=acc;cx.beginPath();cx.moveTo(0,a-sd);cx.lineTo(W,a+b*W-sd);cx.lineTo(W,a+b*W+sd);cx.lineTo(0,a+sd);cx.fill();
  }cx.globalAlpha=.2*k;cx.fillStyle=ink;for(const p of pts){if(p.u)continue;cx.beginPath();cx.arc(p.x,p.y,o.r||2,0,7);cx.fill()}
  cx.fillStyle=acc;for(const p of pts){if(!p.u)continue;p.a=Math.min(1,(p.a||0)+.06);cx.globalAlpha=.9*p.a;cx.beginPath();cx.arc(p.x,p.y,4.5+(1-p.a)*8,0,7);cx.fill()}
  if(o.line!==false){cx.globalAlpha=.4*k;cx.strokeStyle=acc;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,a);cx.lineTo(W,a+b*W);cx.stroke()}cx.globalAlpha=1;
  if(o.stat)o.stat.textContent=`y = ${(-b*W/H).toFixed(2)}x + ${((H-a)/H*10).toFixed(2)}   r = ${(-r).toFixed(2)}   n = ${n}`;
  if(!still&&on)raf=requestAnimationFrame(tick)};
 const ro=new ResizeObserver(()=>{size();if(still)tick()});ro.observe(cv);
 const io=new IntersectionObserver(es=>{on=es[0].isIntersecting;cancelAnimationFrame(raf);if(on)tick()});io.observe(cv);
 host.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});
 host.addEventListener('pointerleave',()=>{mouse=null});
 if(o.clicks)host.addEventListener('click',e=>{if(e.target.closest('a,button,input,dialog,[data-noadd]'))return;const r=cv.getBoundingClientRect();pts.push({x:e.clientX-r.left,y:e.clientY-r.top,u:1,vx:0,vy:0});const u=pts.filter(p=>p.u);if(u.length>12)pts.splice(pts.indexOf(u[0]),1);o.clicks(u.length);if(still)tick()});
 return{clear(){pts=pts.filter(p=>!p.u);if(still)tick()}};
}

/* theme (dark by default, as on the live site) and the contact panel */
function chrome(){
 const r=document.documentElement;
 document.querySelectorAll('[data-theme-btn]').forEach(b=>{const set=d=>{r.classList.toggle('dark',d);b.textContent=d?'Light':'Dark';b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')};
  set(r.classList.contains('dark'));b.addEventListener('click',()=>{const d=!r.classList.contains('dark');set(d);try{localStorage.setItem('theme',d?'dark':'light')}catch(e){}})});
 const dlg=document.createElement('dialog');dlg.className='contact';dlg.setAttribute('aria-labelledby','ct-h');
 dlg.innerHTML=`<button class="x" aria-label="Close" data-close>×</button><h2 id="ct-h">Get in touch</h2><p><a href="p/services.html">Discuss a project</a> or <a href="mailto:${EMAIL}?subject=Role%20inquiry">email me about a role</a>.</p><div class="way"><span>Email</span><b>${EMAIL}</b><div class="acts"><a href="mailto:${EMAIL}">Open email app</a><button type="button" data-copy>Copy</button></div></div>`;
 document.body.append(dlg);
 document.querySelectorAll('[data-contact]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();try{dlg.showModal()}catch(x){location.href='mailto:'+EMAIL}}));
 dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
 const cb=dlg.querySelector('[data-copy]');cb.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(EMAIL);cb.textContent='Copied'}catch(x){const g=document.createRange();g.selectNodeContents(dlg.querySelector('b'));getSelection().removeAllRanges();getSelection().addRange(g);cb.textContent='Selected, press Ctrl+C'}setTimeout(()=>cb.textContent='Copy',2200)});
}
const remember=k=>{try{localStorage.setItem('viewer',k)}catch(e){}};
