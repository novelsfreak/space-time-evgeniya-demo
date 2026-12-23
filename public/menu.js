const link=document.querySelector('header nav a');
const list=document.createElement('div');
list.className='glass rounded-2xl p-4';
list.style.cssText='position:fixed;background:var(--color-cream);color:var(--color-navy);z-index:70;font-size:.875rem;display:none';
for(const [name,key] of Object.entries({'Regular Home Cleaning':'regular-home-cleaning','Commercial Cleaning':'commercial-cleaning','NDIS Cleaning':'ndis-cleaning','Service Areas':''})){
 const a=document.createElement('a');
 a.href=key?'/services/'+key+'/':'/service-areas/';
 a.textContent=name;
 a.className='block px-4 py-2 rounded-full hover:glass-pill';
 list.append(a);
}
link.after(list);
let timer;
function show(){
 clearTimeout(timer);
 const rect=link.getBoundingClientRect();
 list.style.top=rect.bottom+'px';
 list.style.left=rect.left+'px';
 list.style.display='block';
 link.setAttribute('aria-expanded','true');
}
function hide(){list.style.display='none';link.setAttribute('aria-expanded','false')}
for(const el of [link,list]){
 el.addEventListener('mouseenter',show);
 el.addEventListener('focusin',show);
 el.addEventListener('mouseleave',()=>timer=setTimeout(hide,180));
 el.addEventListener('focusout',()=>timer=setTimeout(hide,180));
}
window.addEventListener('resize',hide);
window.addEventListener('pagehide',hide);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&list.style.display==='block'){link.focus();hide()}});
