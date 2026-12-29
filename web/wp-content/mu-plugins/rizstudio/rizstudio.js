(()=>{const kurang=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Slideshow hero: gambar kedua dan seterusnya baru dimuat setelah halaman selesai */
const g=document.querySelector('.rz-slide');
if(g&&!document.body.classList.contains('elementor-editor-active')){const s=[...g.children];let n=0,main=!kurang,tahan=false,tampak=true;
const k=document.createElement('div');k.className='rz-titik';k.innerHTML=s.map((_,i)=>`<button type="button" aria-label="Tampilkan proyek ${i+1}"><i></i></button>`).join('')+'<button type="button" class="jeda"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg></button>';g.after(k);
const b=[...k.querySelectorAll('button:not(.jeda)')],j=k.querySelector('.jeda');
const ke=i=>{n=i%s.length;s.forEach((e,x)=>{e.classList.toggle('on',x===n);e.toggleAttribute('inert',x!==n)});b.forEach((e,x)=>e.setAttribute('aria-current',x===n))};
const ikon=()=>{j.setAttribute('aria-label',main?'Jeda':'Putar');j.querySelector('path').setAttribute('d',main?'M7 5h4v14H7zM14 5h4v14h-4z':'M8 5l11 7-11 7z')};
b.forEach((e,x)=>e.onclick=()=>{siap();ke(x);main=false;ikon()});j.onclick=()=>{siap();main=!main;ikon()};
g.onpointerenter=e=>tahan=e.pointerType==='mouse';g.onpointerleave=()=>tahan=false;
new IntersectionObserver(e=>tampak=e[0].isIntersecting).observe(g);
const siap=()=>g.classList.add('siap');ke(0);ikon();
const mulai=()=>setTimeout(()=>{siap();setInterval(()=>{if(main&&!tahan&&tampak&&!document.hidden)ke(n+1)},4500)},1200);
document.readyState==='complete'?mulai():addEventListener('load',mulai)}
/* Huruf judul menebal mengikuti kursor. Hanya untuk mouse, tidak berjalan di HP */
const h=document.querySelector('.rz-hero h1');
if(h&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!document.body.classList.contains('elementor-editor-active'))document.fonts.ready.then(()=>{
const asli=h.innerHTML,teks=h.textContent;let L=[],P=[],x=0,y=0,aktif=0,jalan=0;
const pecah=()=>{h.innerHTML=asli;L=[];const W=document.createTreeWalker(h,4),N=[];while(W.nextNode())if(!W.currentNode.parentElement.closest('em'))N.push(W.currentNode);
for(const t of N){const f=document.createDocumentFragment();for(const w of t.data.split(/(\s+)/)){if(!w.trim()){f.append(w&&' ');continue}const q=document.createElement('span');q.className='kata';for(const c of w){const e=document.createElement('span');e.textContent=c;q.append(e);L.push(e)}f.append(q)}t.replaceWith(f)}
/* kunci pergantian baris supaya judul tidak meloncat saat huruf menebal */
let atas=null;h.querySelectorAll('.kata').forEach(q=>{const t=q.offsetTop;if(atas!==null&&t>atas+8)q.before(document.createElement('br'));atas=t});
const em=h.querySelector('em');if(em&&em.offsetTop>atas+8&&em.previousSibling)em.before(document.createElement('br'));
ukur()};
const ukur=()=>{const o=h.getBoundingClientRect();P=L.map(e=>{const r=e.getBoundingClientRect();return[r.left-o.left+r.width/2,r.top-o.top+r.height/2,640,0]})};
const gambar=()=>{let gerak=false;L.forEach((e,i)=>{const p=P[i];let t=640;if(aktif){const d=Math.max(0,1-Math.hypot(x-p[0],y-p[1])/210);t=360+540*d*d}
const v=kurang?t:p[2]+(t-p[2])*.2;p[2]=Math.abs(t-v)<2?t:v;const r=Math.round(p[2]/6)*6;if(r!==p[3]){p[3]=r;e.style.fontWeight=r}if(p[2]!==t)gerak=true});jalan=gerak?requestAnimationFrame(gambar):0};
const ayo=()=>{if(!jalan)jalan=requestAnimationFrame(gambar)};
h.setAttribute('aria-label',teks);pecah();
h.addEventListener('pointermove',e=>{const o=h.getBoundingClientRect();x=e.clientX-o.left;y=e.clientY-o.top;aktif=1;ayo()});h.addEventListener('pointerleave',()=>{aktif=0;ayo()});
let w=innerWidth,tm;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;clearTimeout(tm);tm=setTimeout(pecah,200)})})})();
