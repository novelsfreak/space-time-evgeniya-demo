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
 const send=form.querySelector('button');
 const notice=get('delivery');
 if(!window.enquiryKey){
   notice.textContent='Enquiries are unavailable in this preview. Nothing will be sent.';
 }else{
   send.disabled=false;
   notice.textContent='Test form only. Use sample details. Web3Forms will send this to the test inbox.';
 }
 for(const id of ['area','customer','email']){
   const field=get(id);
   field.addEventListener('input',()=>field.setCustomValidity(''));
 }
 let busy=false;
 form.addEventListener('submit',async e=>{
   e.preventDefault();
   if(busy || !window.enquiryKey || !form.reportValidity())return;
   const value=id=>get(id).value.trim();
   for(const id of ['area','customer','email']){
     if(!value(id)){
       get(id).setCustomValidity('Please enter a value.');
       get(id).reportValidity();
       return;
     }
   }
   if(get('botcheck').checked){
     status.textContent='Submission blocked. Please refresh the page.';
     return;
   }
   const service=get('service').selectedOptions[0].textContent;
   const data={
     access_key:window.enquiryKey,
     subject:'[TEST] Space & Time enquiry — '+service,
     from_name:'Space & Time website',
     name:value('customer'),
     email:value('email'),
     Service:service,
     Suburb:value('area'),
     Frequency:value('frequency')
   };
   if(!get('care').hidden)data['The Flow level']=value('level') || 'Help me choose';
   if(!get('sizeLabel').hidden && value('size'))data[get('sizePrompt').textContent]=value('size');
   data.message=value('notes') || 'No additional details.';
   busy=true;
   send.disabled=true;
   status.textContent='Sending your test enquiry…';
   const controls=Array.from(form.elements).filter(el=>!el.disabled);
   controls.forEach(el=>el.disabled=true);
   try{
     const body=new FormData();
     for(const [key,field] of Object.entries(data))body.append(key,field);
     const response=await fetch('https://api.web3forms.com/submit',{
       method:'POST',headers:{Accept:'application/json'},
       body,signal:AbortSignal.timeout(20000)
     });
     if(!response.ok || (await response.json()).success!==true)throw Error('Submission rejected');
     form.reset();
     status.textContent='Web3Forms accepted your test enquiry. Please check the test inbox.';
   }catch{
     status.textContent='We couldn’t confirm submission. Your details are still here. Check the test inbox before trying again.';
   }finally{
     controls.forEach(el=>el.disabled=false);
     sync();
     busy=false;
     send.disabled=false;
   }
 });
 form.addEventListener('input',()=>{if(!busy)status.textContent='';});
}
if(document.querySelector('main.home')){
 const header=document.querySelector('body > header');
 const scrollHeader=()=>header.classList.toggle('past-hero',window.scrollY>75);
 scrollHeader();
 window.addEventListener('scroll',scrollHeader,{passive:true});
}
