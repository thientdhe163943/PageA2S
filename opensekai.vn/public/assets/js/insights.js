/* Progressive enhancement: HTML articles and cards remain readable without JavaScript. */
(() => {
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.querySelector('.ai-insights');if(!root)return;
 const legacyHashes=['#agent','#lab','#infer','#studio','#hackathon','#sports','#brainstorm','#pantry'];
 const redirectLegacy=()=>{if(location.pathname.replace(/\/$/,'')==='/news'&&legacyHashes.includes(location.hash)){location.replace('/company-news'+location.hash);return true}return false};
 addEventListener('hashchange',redirectLegacy);
 if(redirectLegacy())return;
 if(new URLSearchParams(location.search).get('from')==='admin'){
  const header=root.querySelector('.insight-article-header');
  if(header){
   const back=document.createElement('a');
   back.className='insight-read';
   back.href='/admin/articles';
   back.textContent='← Quay lại quản lý bài viết';
   header.prepend(back);
  }
 }
 root.addEventListener('error',event=>{const img=event.target;if(img instanceof HTMLImageElement&&img.hasAttribute('data-insight-image')&&!img.src.endsWith('/fallback.svg')){img.removeAttribute('srcset');img.src='/brand/insights/fallback.svg';img.dataset.fallback='true'}},true);
 const revealItems=[...root.querySelectorAll('.insight-feature,.insight-card')];
 const revealAnimations=new Set();
 const animate=(el,index=0)=>{if(reduced.matches||!el.animate)return;const a=el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:300,delay:Math.min(index,5)*35,easing:'cubic-bezier(.2,.7,.3,1)',fill:'backwards'});revealAnimations.add(a);a.finished.catch(()=>{}).finally(()=>{revealAnimations.delete(a);a.cancel()})};
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach((entry,i)=>{if(entry.isIntersecting){observer.unobserve(entry.target);animate(entry.target,i)}})},{threshold:.06});revealItems.forEach(el=>observer.observe(el));reduced.addEventListener('change',()=>{if(reduced.matches){observer.disconnect();revealAnimations.forEach(a=>a.cancel())}})}
 const form=document.querySelector('#insight-filters');
 if(form){
  const input=form.elements.q,category=form.elements.category,sort=form.elements.sort;
  const grid=document.querySelector('#insight-grid'),cards=[...grid.children],load=document.querySelector('#insight-load'),status=document.querySelector('#insight-results'),empty=document.querySelector('#insight-empty'),fetchError=document.querySelector('#insight-fetch-error');
  let data=[],limit=6,timer=0;
  const fold=value=>value.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/đ/g,'d');
  const readURL=()=>{const q=new URLSearchParams(location.search);input.value=(q.get('q')||'').slice(0,120);category.value=[...category.options].some(o=>o.value===q.get('category'))?q.get('category'):'all';sort.value=q.get('sort')==='oldest'?'oldest':'newest';limit=Math.max(6,Math.min(12,Number(q.get('shown'))||6))};
  function syncURL(){const url=new URL(location.href);for(const key of ['q','category','sort','shown'])url.searchParams.delete(key);if(input.value.trim())url.searchParams.set('q',input.value.trim());if(category.value!=='all')url.searchParams.set('category',category.value);if(sort.value!=='newest')url.searchParams.set('sort',sort.value);if(limit>6)url.searchParams.set('shown',limit);history.replaceState({},'',url)}
  function indexSearch(){
   for(const article of data){
    const fields=[article.title,article.excerpt,article.category,...article.tags];
    article.search=fold([...new Set([...fields,...fields.map(siteText)])].join(' '));
   }
  }
  document.addEventListener('site-language',()=>{if(data.length){indexSearch();render(false)}});
  function render(updateURL=true){
   const terms=fold(input.value.trim()).split(/\s+/).filter(Boolean),oldVisible=new Set(cards.filter(c=>!c.hidden).map(c=>c.dataset.insightId));
   const matched=data.filter(a=>(category.value==='all'||a.category===category.value)&&terms.every(t=>a.search.includes(t))).sort((a,b)=>sort.value==='oldest'?a.date.localeCompare(b.date)||b.order-a.order:b.date.localeCompare(a.date)||a.order-b.order);
   const shown=matched.slice(0,limit),allowed=new Set(shown.map(a=>a.id));
   const map=new Map(cards.map(c=>[c.dataset.insightId,c]));matched.forEach(a=>grid.append(map.get(a.id)));
   cards.forEach(c=>{c.hidden=!allowed.has(c.dataset.insightId)});
   shown.forEach((a,i)=>{if(!oldVisible.has(a.id))animate(map.get(a.id),i)});
   load.hidden=shown.length>=matched.length;empty.hidden=matched.length!==0;
   status.textContent=matched.length?siteText('Hiển thị {shown} trong {total} bài viết').replace('{shown}',shown.length).replace('{total}',matched.length):siteText('Không có bài viết phù hợp.');
   if(updateURL)syncURL();
  }
  async function initialize(){try{const r=await fetch('/data/insights-index.json');if(!r.ok)throw Error('HTTP '+r.status);const incoming=await r.json();if(!Array.isArray(incoming)||incoming.length!==cards.length)throw Error('Invalid index');data=incoming;indexSearch();fetchError.hidden=true;readURL();render(false)}catch{fetchError.hidden=false;cards.forEach(c=>c.hidden=false);status.textContent=siteText('Hiển thị toàn bộ bài viết. Bộ lọc tạm chưa sẵn sàng.');load.hidden=true}}
  form.addEventListener('submit',event=>{event.preventDefault();clearTimeout(timer);limit=6;if(data.length)render()});
  input.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>{limit=6;if(data.length)render()},180)});
  [category,sort].forEach(el=>el.addEventListener('change',()=>{clearTimeout(timer);limit=6;if(data.length)render()}));
  form.addEventListener('reset',()=>{clearTimeout(timer);setTimeout(()=>{limit=6;input.value='';category.value='all';sort.value='newest';if(data.length)render()},0)});
  document.querySelector('#insight-clear').addEventListener('click',()=>{form.reset();input.focus()});
  document.querySelector('#insight-retry').addEventListener('click',initialize);
  load.addEventListener('click',()=>{
   const previousLimit=limit;
   limit+=6;render();
   grid.querySelectorAll('.insight-card:not([hidden])')[previousLimit]?.querySelector('h3 a').focus();
  });
  addEventListener('popstate',()=>{if(data.length){readURL();render(false)}});
  initialize();
 }
 const copy=document.querySelector('[data-copy-article]');
 copy?.addEventListener('click',async()=>{
  const status=document.querySelector('.insight-share-status'),url=new URL(location.pathname,location.origin);
  if(document.documentElement.lang!=='vi')url.searchParams.set('lang',document.documentElement.lang);
  try{await navigator.clipboard.writeText(url.href);status.textContent='Đã sao chép liên kết bài viết.'}
  catch{status.textContent='Sao chép liên kết bên dưới:';const field=document.createElement('input');field.type='text';field.readOnly=true;field.value=url.href;field.setAttribute('aria-label',siteText('Liên kết bài viết'));status.append(field);field.focus();field.select()}
 });
})();
