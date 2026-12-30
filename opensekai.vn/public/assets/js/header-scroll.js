(() => {
 // Thu gọn header khi cuộn xuống, chỉ giữ logo ở góc; cuộn lên thì hiện lại.
 const header=document.querySelector('.neural-header');
 if(!header)return;
 const nav=document.querySelector('#main-navigation');
 let lastY=scrollY,ticking=false;
 function update(){
  ticking=false;
  const y=scrollY,menuOpen=nav&&nav.classList.contains('open'),productsOpen=document.querySelector('#products-toggle[aria-expanded="true"]');
  if(menuOpen||productsOpen||header.querySelector('.site-language[open]')||y<120)header.classList.remove('is-collapsed');
  else if(y>lastY+4)header.classList.add('is-collapsed');
  else if(y<lastY-4)header.classList.remove('is-collapsed');
  lastY=y;
 }
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
 header.addEventListener('focusin',()=>header.classList.remove('is-collapsed'));
})();
