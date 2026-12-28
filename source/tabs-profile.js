(function(){
var Q=function(x){return document.querySelector(x)};
var tabs=document.querySelectorAll('.tab'),nav=Q('#nav');
var secs={func:Q('#tab-func'),tut:Q('#tab-tut'),profile:Q('#tab-profile')},idx={func:0,tut:1,profile:2};
if(!nav||!secs.profile)return;
nav.setAttribute('data-i','0');
function show(n){
  Object.keys(secs).forEach(function(k){secs[k].classList.toggle('hidden',k!==n);});
  nav.setAttribute('data-i',String(idx[n]));
  tabs.forEach(function(x){x.classList.toggle('on',x.dataset.t===n);});
  if(n==='profile')loadProfile();
}
tabs.forEach(function(t){t.addEventListener('click',function(){show(t.dataset.t);});});
Q('#logout').addEventListener('click',function(){show('func');});
Q('#pLogout').addEventListener('click',function(){Q('#logout').click();});

var D=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function p2(n){return n<10?'0'+n:''+n;}
function fmt(sec){var d=new Date(sec*1000);return D[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear()+' · '+p2(d.getHours())+':'+p2(d.getMinutes());}
function left(sec){var s=sec-Math.floor(Date.now()/1000);if(s<=0)return 'Expired';var d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);return d>0?d+'d '+h+'h':(h>0?h+'h '+m+'m':m+'m');}
var pk=Q('#pKey'),pe=Q('#pEye'),pc=Q('#pCopy'),full='';
var EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
var OFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A16 16 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 4.2-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
pe.addEventListener('click',function(){var show=pk.type==='password';pk.type=show?'text':'password';pe.innerHTML=show?OFF:EYE;pe.title=show?'Hide':'Show';});
pc.addEventListener('click',function(){
  if(!full)return;
  var done=function(){if(typeof toast==='function')toast('Key copied');};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(full).then(done,function(){});}
  else{var t=document.createElement('textarea');t.value=full;document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(e){}t.remove();done();}
});
function loadProfile(){
  try{full=localStorage.getItem('mth_key')||'';}catch(e){full='';}
  pk.type='password';pe.innerHTML=EYE;pe.title='Show';
  if(full){pk.value=full;pe.disabled=false;pc.disabled=false;}
  Q('#pStatusTxt').textContent='Checking…';
  if(typeof api!=='function')return;
  api('api/state').then(function(r){return r.ok?r.json():null;}).then(function(st){
    if(!st)return;
    if(!full){pk.type='text';pk.value=st.hint||'—';pe.disabled=true;pc.disabled=true;}
    var now=Math.floor(Date.now()/1000),act=st.exp?st.exp>now:true;
    Q('#pStatus').classList.toggle('off',!act);
    Q('#pStatusTxt').textContent=act?'Active':'Expired';
    if(st.exp){Q('#pExp').textContent=fmt(st.exp);Q('#pLeft').textContent=left(st.exp);}
    if(st.since)Q('#pSince').textContent=fmt(st.since);
  }).catch(function(){});
}

document.addEventListener('pointerdown',function(e){
  var el=e.target.closest&&e.target.closest('.btn,.flink2,.pbtn,.pill,.tab,.sair');
  if(!el||el.disabled)return;
  var r=el.getBoundingClientRect(),sz=Math.max(r.width,r.height)*2;
  var s=document.createElement('span');s.className='rip';
  s.style.width=s.style.height=sz+'px';s.style.left=(e.clientX-r.left-sz/2)+'px';s.style.top=(e.clientY-r.top-sz/2)+'px';
  el.appendChild(s);setTimeout(function(){s.remove();},650);
},{passive:true});
})();
