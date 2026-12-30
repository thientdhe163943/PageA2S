(() => {
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const active=new Set();
 const pending=new Set();
 const observers=[];
 const ease='ease-in-out';
 function play(element,frames,options={}){
  if(preference.matches||!element?.animate)return;
  const animation=element.animate(frames,{duration:1200,easing:ease,fill:'both',...options});
  active.add(animation);
  animation.finished.catch(()=>{}).finally(()=>{active.delete(animation);animation.cancel()});
  return animation;
 }
 function reveal(element,delay=0,distance=100){
  pending.delete(element);element.dataset.azureState='entered';
  play(element,[{opacity:0,transform:`translateY(${distance}px)`},{opacity:1,transform:'translateY(0px)'}],{delay});
 }
 function prepare(element){element.dataset.azureState='pending';pending.add(element)}
 // Match Azure's block-heading grouping, rather than animating each line separately.
 document.querySelectorAll('section .container > .eyebrow').forEach(eyebrow=>{
  if(eyebrow.closest('.hero'))return;
  const heading=eyebrow.nextElementSibling;
  if(!heading?.matches('h2'))return;
  const group=document.createElement('div');group.className='azure-heading-block';
  eyebrow.before(group);group.append(eyebrow,heading);
  const intro=group.nextElementSibling;
  if(intro?.matches('.section-intro,.facts-intro'))group.append(intro);
 });
 // Base effect measured on Azure: 0 -> 1 opacity, 100px -> 0, 1200ms, ease-in-out.
 const singles=[...document.querySelectorAll('.azure-heading-block,.tabs,.platform-grid,.about-grid > div')];
 singles.forEach(prepare);
 const singleObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){singleObserver.unobserve(entry.target);reveal(entry.target)}});
 },{threshold:innerWidth<1084?.1:.3});
 singles.forEach(element=>singleObserver.observe(element));observers.push(singleObserver);
 // Azure's cards use column-dependent offsets: 75px, 225px, 375px, and 25ms steps.
 // Adapt that sequence to the requested 2-column grid; each row reveals as a group.
 const groups=[...document.querySelectorAll('.product-grid,.steps,.contact-grid,.facts,.team-grid,.page-feature-grid,.page-gallery')];
 const rows=[];
 groups.forEach(group=>{
  const children=[...group.children];
  children.forEach(prepare);
  const columns=getComputedStyle(group).gridTemplateColumns.split(' ').length;
  for(let i=0;i<children.length;i+=columns)rows.push(children.slice(i,i+columns));
 });
 const rowFor=new Map();rows.forEach(row=>row.forEach(element=>rowFor.set(element,row)));
 const cardObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   const row=rowFor.get(entry.target);if(!row)return;
   row.forEach((element,index)=>{cardObserver.unobserve(element);if(pending.has(element))reveal(element,25*(index+1),75+150*index)});
  });
 },{threshold:innerWidth<1084?.1:.3});
 rows.flat().forEach(element=>cardObserver.observe(element));observers.push(cardObserver);
 const panel=document.querySelector('#product-panel');
 if(panel)new MutationObserver(()=>{
  // Initial asynchronous content must also receive its first scroll reveal.
  const rect=panel.getBoundingClientRect();
  if(rect.top>=innerHeight||rect.bottom<=0){
   panel.querySelectorAll(':scope > *').forEach(element=>{prepare(element);singleObserver.observe(element)});
  }else{
   [...panel.children].forEach((element,index)=>reveal(element,index*50,100));
  }
 }).observe(panel,{childList:true});
 const hero=document.querySelector('.hero');
 const sectionNav=document.querySelector('.section-nav');
 let stuck=false;
 if(hero&&sectionNav){
  const stickyObserver=new IntersectionObserver(entries=>{
   const next=!entries[0].isIntersecting&&entries[0].boundingClientRect.top<0;
   if(next&&!stuck)play(sectionNav,[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,easing:'ease-out'});
   stuck=next;sectionNav.classList.toggle('azure-nav-stuck',next);
  },{threshold:0,rootMargin:'-70px 0px 0px'});
  stickyObserver.observe(hero);observers.push(stickyObserver);
 }
 preference.addEventListener('change',()=>{
  if(!preference.matches)return;
  active.forEach(animation=>animation.cancel());active.clear();
  pending.forEach(element=>element.dataset.azureState='entered');pending.clear();
 });
 // BFCache restoration must never leave content in a hidden pending state.
 addEventListener('pageshow',event=>{if(event.persisted){pending.forEach(element=>element.dataset.azureState='entered');pending.clear()}});
})();
