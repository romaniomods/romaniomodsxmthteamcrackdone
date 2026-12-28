const $=s=>document.querySelector(s);
/* ===== وضع تجريبي محلي: المفتاح ROMANIO-MODS-DONE-CRACK يعمل بدون خادم ===== */
const DEMO_KEY='ROMANIO-MODS-DONE-CRACK';
let demoMode=false;try{demoMode=localStorage.getItem('mth_demo')==='1';}catch(e){}
let demoState={hint:'ROMANIO',exp:Math.floor(Date.now()/1000)+30*86400,since:Math.floor(Date.now()/1000),esp_moco:0,aim_collider:false,ac_part:0,ac_height:0};
const VLESS_LINK='vless://b4671daa-2e6b-4826-9610-9dd36c0a6736@104.234.186.43:58743?encryption=none&flow=xtls-rprx-vision&security=reality&sni=www.microsoft.com&fp=chrome&pbk=uw2ziSJkWFoe-_a9hhLRe_ot1H7ODWAvm45dBYmGvkg&sid=4d8ffa8ac397f861&type=tcp&headerType=none#MTH%20PROXY';
const SUB_URL='https://romaniomods.github.io/romaniomodsxmthteamcrackdone/sub.txt';
const HIDDIFY_LINK='hiddify://import/'+SUB_URL+'#MTH%20PROXY';
const demoCfg={hiddify:'https://app.hiddify.com/',vless:VLESS_LINK};
function demoReply(data,status){return Promise.resolve(new Response(JSON.stringify(data),{status:status||200,headers:{'content-type':'application/json'}}));}
const api=(p,o={})=>{
  const body=o.body?JSON.parse(o.body):{};
  if(p==='api/login'&&body.key===DEMO_KEY){
    demoMode=true;
    try{localStorage.setItem('mth_demo','1');localStorage.setItem('mth_key',DEMO_KEY);}catch(e){}
    return demoReply({ok:true});
  }
  if(demoMode){
    if(p==='api/logout'){demoMode=false;try{localStorage.removeItem('mth_demo');localStorage.removeItem('mth_key');}catch(e){}return demoReply({ok:true});}
    if(p==='api/state')return demoReply(demoState);
    if(p==='api/toggle'){
      if(body.feature==='esp_moco')demoState.esp_moco=Number(body.value)||0;
      if(body.feature==='aim_collider')demoState.aim_collider=!!body.value;
      if(body.feature==='ac_part')demoState.ac_part=Number(body.value)||0;
      if(body.feature==='ac_height')demoState.ac_height=Number(body.value)||0;
      return demoReply(demoState);
    }
    if(p==='api/config')return demoReply(demoCfg);
    if(p==='api/importlink')return demoReply({link:HIDDIFY_LINK});
    return demoReply({ok:false},404);
  }
  const c=new AbortController();const t=setTimeout(()=>c.abort(),8000);return fetch(p,{...o,headers:{'content-type':'application/json','x-mth':'1',...(o.headers||{})},cache:'no-store',signal:c.signal}).finally(()=>clearTimeout(t));
};
let toastT=null;
function toast(m,err){const t=$('#toast');t.textContent=m;t.className='toast show'+(err?' e':'');clearTimeout(toastT);toastT=setTimeout(()=>t.className='toast',1900);}
let _autoTried=false;
function showLogin(){
  $('#view-login').classList.remove('hidden');
  $('#view-app').classList.add('hidden');
  $('#nav').classList.add('hidden');
  $('#stage').style.display='';
  let saved;try{saved=localStorage.getItem('mth_key');}catch(e){}
  if(saved&&!_autoTried){
    _autoTried=true;
    try{$('#key').value=saved;}catch(e){}
    setTimeout(()=>$('#loginForm').dispatchEvent(new Event('submit')),150);
    return;
  }
  try{if(saved&&!$('#key').value)$('#key').value=saved;}catch(e){}
  setTimeout(()=>$('#key').focus(),60);
}
function showApp(){$('#view-login').classList.add('hidden');$('#view-app').classList.remove('hidden');$('#nav').classList.remove('hidden');}

/* parallax suave dos blobs */
(function(){const st=$('#stage');if(!st)return;const bs=[...st.children];
addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
bs.forEach((b,i)=>{const s=(i+1)*10;b.style.marginLeft=(x*s)+'px';b.style.marginTop=(y*s)+'px';});},{passive:true});})();

let ffActive=false;
let currentSt={};
function updateFF(){const b=$('#openFF');if(b)b.classList.toggle('show',ffActive&&!$('#tab-func').classList.contains('hidden'));}
const ESP_STYLE_VALUES=[1,2,3,5,7,9,11,14];
let selectedEspIndex=0;
function paint(st){
  currentSt=st;
  $('#khint').textContent=st.hint||'—';
  const esp=Number(st.esp_moco)||0;
  const styleIndex=ESP_STYLE_VALUES.indexOf(esp);
  if(styleIndex>=0) selectedEspIndex=styleIndex;
  $('#sw_esp').classList.toggle('on',esp>0);
  $('#espstyles').classList.toggle('open',esp>0);
  $('#espStyleValue').textContent='Style '+(selectedEspIndex+1);
  $('#sw_aim').classList.toggle('on',!!st.aim_collider);
  $('#parts').classList.toggle('open',!!st.aim_collider);
  const uh=st.ac_height&&st.ac_height>=50&&st.ac_height<=99;
  document.querySelectorAll('.pill').forEach(p=>p.classList.toggle('act',!uh&&(+p.dataset.p)===(+st.ac_part)));
  $('#cabnote').classList.toggle('on',!uh&&(+st.ac_part)===0);
  $('#sw_manual').classList.toggle('on',!!uh);
  $('#hsliderWrap').classList.toggle('open',!!uh);
  const effH=uh?st.ac_height:(st.ac_part===0?96:st.ac_part===1?84:70);
  updateBoneco(effH);
  ffActive=!!(esp||st.aim_collider);updateFF();
}
function updateBoneco(h){
  const hv=Math.max(50,Math.min(99,h|0));
  const sl=$('#hslider'),vl=$('#hsliderVal');
  if(sl)sl.value=hv;
  if(vl)vl.textContent=(hv/100).toFixed(2);
  const ly=Math.round(10+(99-hv)/49*55);
  const dot=$('#aimDot'),ring=$('#aimRing'),line=$('#aimLine');
  if(dot){dot.setAttribute('cy',ly);dot.setAttribute('cx','35');}
  if(ring){ring.setAttribute('cy',ly);ring.setAttribute('cx','35');}
  if(line){line.setAttribute('y1',ly);line.setAttribute('y2',ly);}
}
async function send(feature,value,el){
  if(el&&el.classList.contains('busy'))return;
  if(el)el.classList.add('busy');
  try{
    const r=await api('api/toggle',{method:'POST',body:JSON.stringify({feature,value})});
    if(r.status===401){showLogin();return;}
    if(!r.ok)throw 0;
    paint(await r.json());
  }catch(e){toast("Couldn't save",1);}
  finally{if(el)el.classList.remove('busy');}
}
$('#sw_esp').addEventListener('click',()=>send('esp_moco',$('#sw_esp').classList.contains('on')?0:ESP_STYLE_VALUES[selectedEspIndex],$('#sw_esp')));
$('#espPrev').addEventListener('click',()=>{const i=(selectedEspIndex+ESP_STYLE_VALUES.length-1)%ESP_STYLE_VALUES.length;send('esp_moco',ESP_STYLE_VALUES[i],$('#espPrev'));});
$('#espNext').addEventListener('click',()=>{const i=(selectedEspIndex+1)%ESP_STYLE_VALUES.length;send('esp_moco',ESP_STYLE_VALUES[i],$('#espNext'));});
$('#sw_aim').addEventListener('click',()=>send('aim_collider',!$('#sw_aim').classList.contains('on'),$('#sw_aim')));
document.querySelectorAll('.pill').forEach(p=>p.addEventListener('click',()=>send('ac_part',+p.dataset.p,null)));
$('#hslider').addEventListener('input',function(){updateBoneco(+this.value);});
$('#hslider').addEventListener('change',function(){send('ac_height',+this.value,null);});
$('#sw_manual').addEventListener('click',function(){
  const isOn=$('#sw_manual').classList.contains('on');
  if(!isOn){const p=currentSt.ac_part||0;const h=p===0?96:p===1?84:70;send('ac_height',h,$('#sw_manual'));}
  else send('ac_height',0,$('#sw_manual'));
});

document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===t));
  const func=t.dataset.t==='func';
  $('#tab-func').classList.toggle('hidden',!func);
  $('#tab-tut').classList.toggle('hidden',func);
  updateFF();
}));

(()=>{const eye=$('#eye'),inp=$('#key');
const EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
const OFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 10 8 10 8a13.2 13.2 0 0 1-1.67 2.68"/><path d="M6.6 6.6A13.5 13.5 0 0 0 2 12s3 8 10 8a9.8 9.8 0 0 0 5.4-1.6"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';
eye.addEventListener('mousedown',e=>e.preventDefault());   // nao tira o foco do input (evita o bug)
eye.addEventListener('click',()=>{const show=inp.type==='password';inp.type=show?'text':'password';eye.innerHTML=show?OFF:EYE;eye.title=show?'ocultar':'mostrar';inp.focus();});
})();
$('#loginForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const key=$('#key').value.trim(),btn=$('#loginBtn'),msg=$('#loginMsg');
  if(!key){msg.className='msg e';msg.textContent='Enter your key';return;}
  btn.classList.add('load');btn.disabled=true;msg.textContent='';
  try{
    const r=await api('api/login',{method:'POST',body:JSON.stringify({key})});
    const j=await r.json().catch(()=>({}));
    if(r.ok&&j.ok){try{localStorage.setItem('mth_key',key);}catch(e){}msg.className='msg o';msg.textContent='Access granted';await boot();}
    else if(r.status===429){msg.className='msg e';msg.textContent='Too many attempts, wait a few minutes';}
    else if(r.status===503||j.busy){msg.className='msg e';msg.textContent='Server busy, try again later';}
    else{try{localStorage.removeItem('mth_key');}catch(e){}msg.className='msg e';msg.textContent=j.expirada?'Key expired':'Invalid key';}
  }catch(e){msg.className='msg e';msg.textContent='Connection error';}
  finally{btn.classList.remove('load');btn.disabled=false;}
});
$('#logout').addEventListener('click',async()=>{try{await api('api/logout',{method:'POST'});}catch(e){}showLogin();toast('Signed out');});

let cfgLoaded=false;
async function loadCfg(){
  if(cfgLoaded)return;
  try{const r=await api('api/config');if(!r.ok)return;const j=await r.json();
    $('#hiddifyLink').href=j.hiddify;$('#copyCfg').dataset.v=j.vless;cfgLoaded=true;}catch(e){}
}
$('#copyCfg').addEventListener('click',async()=>{
  const v=$('#copyCfg').dataset.v||'';if(!v)return;
  try{await navigator.clipboard.writeText(v);}catch(e){const t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();}
  const b=$('#copyCfg');b.classList.add('ok');b.innerHTML='Copied ✓';toast('Config copied');setTimeout(()=>{b.classList.remove('ok');b.innerHTML='Copy config';},1600);
});
$('#openHiddify').addEventListener('click',async()=>{
  toast('Opening Hiddify…');
  try{await navigator.clipboard.writeText(VLESS_LINK);}catch(e){}
  const a=document.createElement('a');
  a.href=HIDDIFY_LINK;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>{
    if(!document.hidden&&!$('#view-app').classList.contains('hidden'))toast("If Hiddify didn't open, tap Copy config",1);
  },1600);
});

async function boot(){
  try{
    const r=await api('api/state');
    if(r.status===401){showLogin();return;}
    const st=await r.json();showApp();paint(st);loadCfg();
  }catch(e){showLogin();}
}
boot();
setInterval(()=>{if(!$('#view-app').classList.contains('hidden'))api('api/state').then(r=>r.ok?r.json().then(paint):(r.status===401&&showLogin())).catch(()=>{});},20000);
