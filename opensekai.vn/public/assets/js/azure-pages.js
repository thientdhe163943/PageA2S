(() => {
 const toggle=document.querySelector('.mobile-toggle');const nav=document.querySelector('.main-nav');
 toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Đóng menu':'Mở menu')});
 nav?.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
 document.querySelectorAll('.accordion details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.accordion details').forEach(other=>{if(other!==d)other.open=false})}));
 const links=[...document.querySelectorAll('.section-nav a[href^="#"]')];
 if(links.length){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash===`#${entry.target.id}`))})},{rootMargin:'-15% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));}
})();

// Original OpenSekai gallery: 560ms reveal, 40ms stagger, original device frames.
(() => {const reduced=matchMedia('(prefers-reduced-motion: reduce)');const running=new Set();const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;observer.unobserve(entry.target);if(reduced.matches)return;const animation=entry.target.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:560,delay:Number(entry.target.dataset.galleryIndex)*40,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});running.add(animation);animation.finished.catch(()=>{}).finally(()=>{running.delete(animation);animation.cancel()})})},{rootMargin:'0px 0px -8% 0px',threshold:.08});document.querySelectorAll('.original-gallery-item').forEach(item=>observer.observe(item));reduced.addEventListener('change',()=>{if(reduced.matches)running.forEach(a=>a.cancel())})})();

// Responsive navigation: keyboard dismissal, outside click and adequate touch targets.
(() => {
 const button=document.querySelector('.mobile-toggle');const nav=document.querySelector('.main-nav');if(!button||!nav)return;
 nav.id='main-navigation';button.setAttribute('aria-controls',nav.id);
 const mobile=matchMedia('(max-width:1050px)');
 function close(focus=false){nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Mở menu');if(focus)button.focus()}
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&mobile.matches&&nav.classList.contains('open')&&document.querySelector('#products-toggle')?.getAttribute('aria-expanded')!=='true'){event.preventDefault();close(true)}});
 document.addEventListener('click',event=>{if(mobile.matches&&nav.classList.contains('open')&&!event.target.closest('header'))close()});
 mobile.addEventListener('change',()=>close());
})();
