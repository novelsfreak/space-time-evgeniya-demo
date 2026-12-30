const trigger=document.querySelector('header [aria-label="Open menu"]');
const panel=document.querySelector('body>header+div');
function toggle(open){
 panel.classList.toggle('translate-x-full',!open);
 panel.inert=!open;
 trigger.setAttribute('aria-expanded',String(open));
 if(open)panel.querySelector('button').focus();
}
toggle(false);
trigger.onclick=()=>toggle(true);
panel.querySelector('button').onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(a&&a.origin!==location.origin){
  e.preventDefault();
  alert('Demo only. External links and contact actions are disabled.');
 }
});
const form=document.querySelector('form');
if(form){
 const get=id=>document.getElementById(id);
 const params=new URLSearchParams(location.search);
 for(const k of ['level','service','area']){
   const v=params.get(k);
   if(v && (k==='area'?['Forest Lake','Stretton','Sunnybank Hills','Parkinson','Drewvale','Calamvale','Algester'].includes(v):Array.from(get(k).options).some(o=>o.value===v)))get(k).value=v;
 }
 function sync(){
   const service=get('service').value;
   const separate=['fresh-start','windows'].includes(service);
   const office=service==='commercial-cleaning';
   get('sizeLabel').hidden=!office && !['regular-home-cleaning','fresh-start'].includes(service);
   get('sizePrompt').textContent=office?'Office size or room count':'Bedrooms and bathrooms';
   get('size').placeholder=office?'e.g. 80 m² or four rooms':'e.g. 3 bedrooms, 2 bathrooms';
   get('care').hidden=service!=='regular-home-cleaning';
   get('frequency').disabled=separate;
   if(separate)get('frequency').value='One-off';
   else if(get('frequency').value==='One-off')get('frequency').value='';
   get('frequency').querySelector('[value="One-off"]').disabled=service==='regular-home-cleaning';
   get('hint').textContent=({'commercial-cleaning':'Priority rooms and access times (no keys or codes)', 'ndis-cleaning':'Cleaning priorities and routine (no medical details or participant numbers)',windows:'Number of windows, size and accessibility'})[service]||'Cleaning priorities and preferred days (optional)';
 }
 sync();
 get('service').addEventListener('change',sync);
 const status=form.querySelector('[role=status]');
 form.addEventListener('submit',e=>{e.preventDefault();status.textContent='Preview complete. Nothing was sent or saved.'});
 form.addEventListener('input',()=>status.textContent='');
}
if(document.querySelector('main.home')){
 const header=document.querySelector('body > header');
 const scrollHeader=()=>header.classList.toggle('past-hero',window.scrollY>75);
 scrollHeader();
 window.addEventListener('scroll',scrollHeader,{passive:true});
}
