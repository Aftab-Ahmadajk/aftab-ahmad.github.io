
const q=s=>document.querySelector(s),menu=q('#menu'),nav=q('nav'),modal=q('dialog');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
document.querySelectorAll('.preview').forEach(b=>b.onclick=()=>{
const img=b.querySelector('img'); q('dialog img').src=img.src;q('dialog img').alt=img.alt;modal.showModal();modal.scrollLeft=0})
modal.onclick=e=>{if(e.target.tagName!=='IMG')modal.close()}

const sections = [...nav.querySelectorAll('a[href^="#"]')];
function updateNavigation(){
  const limit = document.documentElement.scrollHeight - innerHeight;
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  const selected = sections.find(a=>a.hash===location.hash);
  const top = a=>document.querySelector(a.hash).getBoundingClientRect().top;
  let active = sections.filter(a=>top(a)<=offset+12).pop() || sections[0];
  if(scrollY>=limit-2){
    active = selected && top(selected)>=offset-2 ? selected : sections.at(-1);
  }
  for(const link of sections){
    if(link===active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
for(const event of ['load','scroll','resize','hashchange','pageshow']){
  window.addEventListener(event,updateNavigation,{passive:true});
}
updateNavigation();
