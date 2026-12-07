'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const opening = $('#opening');
const enter = $('#enter');
if (typeof opening.showModal === 'function') {
  opening.showModal();
  opening.focus({preventScroll:true});
  let openingTimer;
  enter.addEventListener('click', () => {
    if(enter.disabled)return;
    enter.disabled=true;
    opening.classList.add('unsealing');
    if(reducedMotion)opening.close();
    else openingTimer=setTimeout(()=>{if(opening.open)opening.close();},1700);
  });
  opening.addEventListener('close', () => {
    clearTimeout(openingTimer);
    document.documentElement.classList.add('invitation-entered');
    $('#names').focus({preventScroll:true});
  });
  $('#names').tabIndex = -1;
}
if(!opening.open)document.documentElement.classList.add('invitation-entered');
const menu = $('.menu'), nav = $('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open');}
menu.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') === 'true') return closeMenu();
  menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');nav.classList.add('open');
});
nav.addEventListener('click', e => {if(e.target.closest('a')) closeMenu();});
document.addEventListener('keydown', e => {if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();menu.focus();}});
document.addEventListener('click', e => {if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
// Date-only countdown: midnight at the start of the first wedding day in SAST.
const weddingStart = Date.parse('2027-04-24T00:00:00+02:00');
const weddingEnd = Date.parse('2027-04-26T00:00:00+02:00');
function updateCountdown(){
 const now=Date.now(), remaining=Math.max(0,Math.floor((weddingStart-now)/1000));
 const units=[Math.floor(remaining/86400),Math.floor(remaining/3600)%24,Math.floor(remaining/60)%60,remaining%60];
 ['days','hours','minutes','seconds'].forEach((id,i)=>{document.getElementById(id).textContent=String(units[i]).padStart(2,'0');});
 if(now>=weddingStart){$('#countdown-title').textContent=now<weddingEnd?'Our wedding weekend is here!':'Thank you for celebrating with us.';$('.countdown').hidden=true;}
}
updateCountdown();setInterval(updateCountdown,1000);
if(!reducedMotion && 'IntersectionObserver' in window){
 document.documentElement.classList.add('js-reveal');
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}},{threshold:0.08});
 $$('.reveal').forEach(el=>observer.observe(el));
}
let pending=false;function progress(){if(pending)return;pending=true;requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;$('.progress div').style.width=`${max>0?Math.min(100,Math.max(0,scrollY/max*100)):0}%`;pending=false;});}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
const track=$('.gallery-track'), items=$$('.gallery-item'), lightbox=$('#lightbox');
function scrollGallery(direction){const distance=items[0].getBoundingClientRect().width+(parseFloat(getComputedStyle(track).columnGap)||0);track.scrollBy({left:direction*distance,behavior:reducedMotion?'instant':'smooth'});}
$('#gallery-prev').addEventListener('click',()=>scrollGallery(-1));$('#gallery-next').addEventListener('click',()=>scrollGallery(1));
let selected=0, lastTrigger=null;
function displayPhoto(index){selected=(index+items.length)%items.length;const image=$('img',items[selected]);const target=$('img',lightbox);target.src=image.currentSrc||image.src;target.alt=image.alt;if(!reducedMotion&&target.animate)target.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});$('figcaption',lightbox).textContent=`${selected+1} / ${items.length} · ${image.alt}`;}
items.forEach((item,index)=>item.addEventListener('click',()=>{if(typeof lightbox.showModal!=='function')return;lastTrigger=item;displayPhoto(index);lightbox.showModal();$('.lightbox-close').focus();}));
$('.lightbox-close').addEventListener('click',()=>lightbox.close());$('.lightbox-prev').addEventListener('click',()=>displayPhoto(selected-1));$('.lightbox-next').addEventListener('click',()=>displayPhoto(selected+1));
lightbox.addEventListener('close',()=>{if(lastTrigger)lastTrigger.focus({preventScroll:true});});
lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();displayPhoto(selected-1);}else if(e.key==='ArrowRight'){e.preventDefault();displayPhoto(selected+1);}});
let touchStart=null;lightbox.addEventListener('touchstart',e=>{touchStart=e.touches[0].clientX;},{passive:true});lightbox.addEventListener('touchend',e=>{if(touchStart===null)return;const delta=e.changedTouches[0].clientX-touchStart;if(Math.abs(delta)>65)displayPhoto(selected+(delta<0?1:-1));touchStart=null;},{passive:true});
const share=$('#share');if(location.protocol==='https:'&&(navigator.share||navigator.clipboard)){share.hidden=false;share.addEventListener('click',async()=>{try{const url=new URL(location.href);url.hash='';if(navigator.share){await navigator.share({title:'Lesiba & Tsholofelo | Wedding invitation',text:'Join us on 24 & 25 April 2027 in Mashashane.',url:url.href});}else{await navigator.clipboard.writeText(url.href);$('#share-status').textContent='Invitation link copied.';}}catch(error){if(error.name!=='AbortError')$('#share-status').textContent='Unable to share. Please copy the address from your browser.';}});}

// A restrained scroll-linked photo drift; no layout work inside scroll handlers.
if(!reducedMotion){
  const hero=$('.hero'), photo=$('.hero-frame');
  let queued=false;
  const drift=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{const rect=hero.getBoundingClientRect();const shift=Math.max(0,Math.min(48,-rect.top*.12));photo.style.setProperty('--drift',shift+'px');queued=false;});};
  addEventListener('scroll',drift,{passive:true});
  drift();
}

// Fixed, evenly distributed champagne glints, including native dialog top layers.
function initWeddingSparkles(){
  const layers=$$('.sparkle-layer');
  const small=matchMedia('(max-width: 700px)').matches;
  const columns=small?4:7, rows=5;
  layers.forEach((layer,layerIndex)=>{
    const fragment=document.createDocumentFragment();
    for(let row=0;row<rows;row++){
      for(let col=0;col<columns;col++){
        const i=row*columns+col;
        const star=document.createElement('span');
        star.className='sparkle';
        // Deterministic offsets keep the effect balanced and avoid dense clusters.
        const jitter=(salt)=>((i*37+salt*17+layerIndex*13)%97)/97;
        star.style.setProperty('--x',((col+.2+jitter(1)*.6)/columns*100).toFixed(2)+'%');
        star.style.setProperty('--y',((row+.2+jitter(2)*.6)/rows*100).toFixed(2)+'%');
        star.style.setProperty('--size',(7+jitter(3)*7).toFixed(1)+'px');
        star.style.setProperty('--duration',(3.6+jitter(4)*3).toFixed(2)+'s');
        star.style.setProperty('--delay',(-jitter(5)*6).toFixed(2)+'s');
        fragment.appendChild(star);
      }
    }
    layer.replaceChildren(fragment);
  });
}
initWeddingSparkles();
