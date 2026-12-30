/* Progressive navigation and real screenshot viewing for linked pages. */
(() => {
 const normalizePath=value=>value.replace(/\.html$/,'').replace(/\/$/,'')||'/';
 const path=normalizePath(location.pathname);
 document.querySelectorAll('.main-nav [aria-current="page"]').forEach(a=>a.removeAttribute('aria-current'));
 document.querySelectorAll('.main-nav>a').forEach(a=>{if(normalizePath(new URL(a.href).pathname)===path&&!a.hash)a.setAttribute('aria-current','page')});
 if(path.startsWith('/products')||path.startsWith('/solutions/'))document.querySelector('#products-toggle')?.setAttribute('aria-current','page');
 // Screenshot tour: a list of screens on the left, one large screen on the right (phones keep the swipe row).
 document.querySelectorAll('ul.original-gallery').forEach((g,n)=>{
   const items=[...g.children];if(items.length<2)return;
   const tour=document.createElement('div');tour.className='shot-tour';
   const list=document.createElement('div');list.className='shot-tour-list';list.setAttribute('role','tablist');list.setAttribute('aria-label','Chọn màn hình');
   items.forEach((li,i)=>{li.id=li.id||'shot-'+n+'-'+i;const b=document.createElement('button');b.type='button';b.className='shot-tour-tab';b.setAttribute('role','tab');b.setAttribute('aria-controls',li.id);
     b.innerHTML='<span class="shot-tour-kind">'+(li.classList.contains('device-phone')?'Điện thoại':'Máy tính')+'</span>';b.append(li.querySelector('.original-gallery-caption')?.textContent||'');b.addEventListener('click',()=>pick(i));list.append(b)});
   g.before(tour);tour.append(list,g);g.classList.add('is-tour');
   function pick(i,focus){items.forEach((li,j)=>li.classList.toggle('is-active',i===j));[...list.children].forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;if(focus&&i===j)b.focus()})}
   list.addEventListener('keydown',e=>{const tabs=[...list.children],i=tabs.indexOf(document.activeElement);const to={ArrowDown:i+1,ArrowUp:i-1,ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];if(i<0||to===undefined)return;e.preventDefault();pick((to+tabs.length)%tabs.length,true)});
   pick(0);
 });
 const galleryImages=[...document.querySelectorAll('.original-device-screen img')];
 if(galleryImages.length){
   const dialog=document.createElement('dialog');dialog.className='linked-lightbox';dialog.setAttribute('aria-labelledby','linked-lightbox-title');
   dialog.innerHTML='<header><h2 id="linked-lightbox-title"></h2><span class="lightbox-count" aria-live="polite"></span><button type="button" class="lightbox-close" aria-label="Đóng ảnh">×</button></header><div class="lightbox-stage"><img alt=""></div><div class="lightbox-nav"><button type="button" class="lightbox-prev" aria-label="Ảnh trước">‹</button><button type="button" class="lightbox-next" aria-label="Ảnh sau">›</button></div>';
   document.body.append(dialog);const image=dialog.querySelector('img'),title=dialog.querySelector('h2');let active=0;
   function show(index){active=(index+galleryImages.length)%galleryImages.length;const source=galleryImages[active];image.src=source.currentSrc||source.src;image.alt=source.alt;title.textContent=source.alt+' · '+siteText('Dữ liệu minh họa');dialog.querySelector('.lightbox-count').textContent=(active+1)+'/'+galleryImages.length;if(!dialog.open)dialog.showModal()}
   galleryImages.forEach((img,i)=>{img.style.aspectRatio=img.getAttribute('width')+' / '+img.getAttribute('height');const button=document.createElement('button');button.type='button';button.className='gallery-zoom';button.setAttribute('aria-label','Phóng to: '+img.alt);img.before(button);button.append(img);button.addEventListener('click',()=>show(i))});
   document.addEventListener('site-language',()=>galleryImages.forEach(img=>img.parentElement.setAttribute('aria-label',siteText('Phóng to:')+' '+img.alt)));
   const note=document.createElement('p');note.className='gallery-instruction';note.textContent='Chọn ảnh để xem rõ chi tiết. Trên điện thoại, kéo ngang để xem thêm giao diện.';
   document.querySelector('.original-gallery-section .container')?.append(note);
   dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());dialog.querySelector('.lightbox-prev').addEventListener('click',()=>show(active-1));dialog.querySelector('.lightbox-next').addEventListener('click',()=>show(active+1));let touchX=null;dialog.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX},{passive:true});dialog.addEventListener('touchend',e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(dx)>50&&!dialog.querySelector('.lightbox-stage').scrollLeft)show(active+(dx<0?1:-1))});
   dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
   dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(active+1)}if(e.key==='ArrowLeft'){e.preventDefault();show(active-1)}});
   dialog.addEventListener('close',()=>{image.removeAttribute('src')});
 }
})();
