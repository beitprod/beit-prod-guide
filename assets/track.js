// Beit Prod Guide usage: anonymous, no cookies, nothing personal. Same PostHog project as Al Quoz Run.
(()=>{
if(!/(^|\.)beitprod\.com$|beitprod\.github\.io$/.test(location.hostname))return;
const K='phc_CnPYVG4MwDUktwbPE6FvTNivtskdUTiWK9mFuBXSH57E',U='https://eu.i.posthog.com/i/v0/e/';
let id='anon';try{id=sessionStorage.getItem('bpg_id')||(Math.random().toString(36).slice(2)+Date.now().toString(36));sessionStorage.setItem('bpg_id',id)}catch(_){}
const app=location.pathname.split('/').filter(Boolean)[0]||'home';
const device=matchMedia('(max-width:820px)').matches?'phone':'laptop';
let source='direct';try{const r=document.referrer;if(r){const h=new URL(r).hostname;source=h===location.hostname?'guide':/instagram/.test(h)?'instagram':/pinterest/.test(h)?'pinterest':/whatsapp|wa\.me/.test(h)?'whatsapp':/beitprod\.com$/.test(h)?'beitprod.com':/google/.test(h)?'google':/facebook|fb\./.test(h)?'facebook':h}}catch(_){}
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const send=(event,p={})=>{const body=JSON.stringify({api_key:K,event,distinct_id:id,timestamp:new Date().toISOString(),properties:Object.assign({$process_person_profile:false,app,device,source,from_home_screen:standalone,$current_url:location.origin+location.pathname},p)});try{if(!(navigator.sendBeacon&&navigator.sendBeacon(U,new Blob([body],{type:'text/plain'}))))fetch(U,{method:'POST',body,keepalive:true,headers:{'Content-Type':'text/plain'}})}catch(_){}};
window.bpTrack=send;
send('guide_view');
document.addEventListener('click',e=>{const el=e.target.closest('a,button,[role=button],[role=tab]');if(!el)return;const label=(el.getAttribute('aria-label')||el.textContent||'').replace(/\s+/g,' ').trim().slice(0,48);if(!label)return;const href=el.tagName==='A'?(el.getAttribute('href')||''):'';send('guide_click',{label,link:href||null})},{capture:true});
addEventListener('appinstalled',()=>send('guide_installed'));
const t0=Date.now();let sent=false;const leave=()=>{if(sent)return;sent=true;send('guide_leave',{seconds:Math.round((Date.now()-t0)/1000)})};
addEventListener('pagehide',leave);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')leave()});
})();
