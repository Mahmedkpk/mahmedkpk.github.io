{
const r=document.documentElement,tb=document.getElementById('t');
const dark=d=>{r.classList.toggle('dark',d);tb.setAttribute('aria-pressed',d);tb.textContent=d?'Light mode':'Dark mode'};
dark(r.classList.contains('dark'));
tb.addEventListener('click',()=>{const d=!r.classList.contains('dark');dark(d);try{localStorage.setItem('theme',d?'dark':'light')}catch(e){}});
/* back link returns to the view the visitor came from */
let v='';try{v=localStorage.getItem('viewer')||''}catch(e){}
const back=document.getElementById('back'),views={exploring:'Explore my work',ds:'Data science projects',research:'Research & writing'};
const pref=back.dataset.v.split(' ');const k=views[v]&&pref.includes(v)?v:pref[0];
back.href='../index.html#'+k;back.textContent='Back to '+views[k];
/* slide decks */
document.querySelectorAll('.deck').forEach(d=>{const t=d.querySelector('.track'),s=[...t.children],c=d.querySelector('.dhead span'),pv=d.querySelector('.pv'),nx=d.querySelector('.nx');
 let i=0;const upd=()=>{c.textContent=`Slide ${i+1} of ${s.length}`;pv.disabled=i===0;nx.disabled=i===s.length-1};
 const go=n=>{i=Math.max(0,Math.min(s.length-1,n));t.scrollTo({left:s[i].offsetLeft-t.offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});upd()};
 pv.addEventListener('click',()=>go(i-1));nx.addEventListener('click',()=>go(i+1));
 t.tabIndex=0;t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(i+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(i-1)}});
 let tm;t.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const x=t.scrollLeft;let b=0,bd=1e9;s.forEach((el,j)=>{const dd=Math.abs(el.offsetLeft-t.offsetLeft-x);if(dd<bd){bd=dd;b=j}});i=b;upd()},80)});upd()});
/* click any picture to see it full size */
const lb=document.getElementById('lb'),li=lb.querySelector('img');
document.addEventListener('click',e=>{const f=e.target.closest('.im,.hero');if(!f)return;const im=f.querySelector('img');li.src=im.src;li.alt=im.alt;try{lb.showModal()}catch(x){lb.setAttribute('open','')}});
lb.addEventListener('click',()=>lb.close());
{const nav=document.querySelector('nav'),hold=document.createElement('div');hold.className='navhold';nav.before(hold);hold.append(nav);
 const touch=matchMedia('(hover: none)');let on=false;
 const set=()=>{const s=scrollY>140;if(s===on)return;on=s;if(s){hold.style.setProperty('--navh',nav.offsetHeight+'px');nav.classList.add('stuck')}else{nav.classList.remove('stuck','open');hold.style.removeProperty('--navh')}};
 addEventListener('scroll',set,{passive:true});set();
 /* on touch screens the first tap opens the small bar, the next tap uses it */
 nav.addEventListener('click',e=>{if(on&&touch.matches&&!nav.classList.contains('open')){e.preventDefault();e.stopPropagation();nav.classList.add('open')}},true);
 document.addEventListener('click',e=>{if(!nav.contains(e.target))nav.classList.remove('open')});
 addEventListener('scroll',()=>{if(touch.matches)nav.classList.remove('open')},{passive:true});}

}
