(() => {
 const wrapper=document.querySelector('.products-nav');
 const toggle=document.querySelector('#products-toggle');
 const menu=document.querySelector('#products-menu');
 if(!wrapper||!toggle||!menu)return;
 let closeTimer;
 function setOpen(open,focus=false){clearTimeout(closeTimer);toggle.setAttribute('aria-expanded',String(open));menu.hidden=!open;if(focus)toggle.focus()}
 toggle.addEventListener('click',()=>setOpen(menu.hidden));
 toggle.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();setOpen(true);menu.querySelector('a').focus()}});
 wrapper.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&matchMedia('(min-width:1051px)').matches)setOpen(true)});
 wrapper.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'&&matchMedia('(min-width:1051px)').matches&&!wrapper.contains(document.activeElement))closeTimer=setTimeout(()=>setOpen(false),160)});
 // On touch layouts this menu is in the document flow. Collapsing it during
 // focusout moves the tapped link before the browser dispatches its click.
 // Mobile closes on the subsequent link/outside click or Escape instead.
 wrapper.addEventListener('focusout',event=>{if(matchMedia('(min-width:1051px)').matches&&!wrapper.contains(event.relatedTarget))setOpen(false)});
 document.addEventListener('click',event=>{if(!wrapper.contains(event.target))setOpen(false)});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){event.preventDefault();setOpen(false,true)}});
 menu.addEventListener('click',event=>{if(event.target.closest('a'))setOpen(false)});
 document.querySelector('.mobile-toggle')?.addEventListener('click',()=>{if(!document.querySelector('.main-nav').classList.contains('open'))setOpen(false)});
 matchMedia('(max-width:1050px)').addEventListener('change',()=>setOpen(false));
})();
