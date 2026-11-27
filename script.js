document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
 if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}));}
 const items=document.querySelectorAll('.reveal');
 if('IntersectionObserver'in window){const io=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.12});items.forEach(x=>io.observe(x));}else items.forEach(x=>x.classList.add('visible'));

 const track=document.querySelector('.track');
 if(track){
   const originals=[...track.children];
   originals.forEach(card=>{
     const clone=card.cloneNode(true);
     clone.setAttribute('aria-hidden','true');
     track.appendChild(clone);
   });
 }
 const lightbox=document.querySelector('#galleryLightbox');
 if(lightbox){
   const img=lightbox.querySelector('img'),caption=lightbox.querySelector('figcaption');
   const close=()=>{lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';};
   document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{
     img.src=item.dataset.full;img.alt=item.querySelector('img')?.alt||'Wedding gallery image';
     caption.textContent=item.dataset.caption||'';lightbox.classList.add('open');
     lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
   }));
   lightbox.querySelector('.lightbox-close')?.addEventListener('click',close);
   lightbox.addEventListener('click',e=>{if(e.target===lightbox)close();});
   document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 }

});
