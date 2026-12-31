{const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const N=$('#menu'),T=$('.mb');
if(N&&T){const set=o=>{N.classList.toggle('open',o);T.setAttribute('aria-expanded',o);T.lastChild.textContent=o?'Close':'Menu'};
T.onclick=()=>set(!N.classList.contains('open'));N.onclick=e=>e.target.closest('a')&&set(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&N.classList.contains('open')){set(false);T.focus()}});
document.addEventListener('click',e=>e.target.closest('header')||set(false))}
const V=$('.vid video'),B=$('.pz');
if(V){let held=matchMedia('(prefers-reduced-motion: reduce)').matches;const lab=()=>B.textContent=V.paused?'Play':'Pause';
if(held){V.autoplay=false;V.pause()}V.onplay=V.onpause=lab;lab();
B.onclick=()=>{held=!V.paused;held?V.pause():V.play()};
new IntersectionObserver(e=>{if(held)return;e[0].isIntersecting?V.play().catch(()=>{}):V.pause()}).observe(V)}
$$('.filt button').forEach(b=>b.onclick=()=>{$$('.filt button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('#posts .card').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.k!==b.dataset.f)});
}