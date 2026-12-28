(function(){
var m=document.getElementById('loginMsg'),pop=document.getElementById('okpop');
if(!m||!pop)return;
var t=null;
function hide(){pop.classList.remove('show');clearTimeout(t);}
var MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function fillInfo(){
  var e=document.getElementById('okExp'),l=document.getElementById('okLeft');
  if(typeof api!=='function'||!e||!l)return;
  api('api/state').then(function(r){return r.ok?r.json():null;}).then(function(st){
    if(!st||!st.exp)return;
    var d=new Date(st.exp*1000);e.textContent=MO[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear();
    var sec=st.exp-Math.floor(Date.now()/1000);
    if(sec<=0){l.textContent='Expired';return;}
    var dd=Math.floor(sec/86400),h=Math.floor(sec%86400/3600),m=Math.floor(sec%3600/60);
    l.textContent=dd>0?dd+'d '+h+'h':(h>0?h+'h '+m+'m':m+'m');
  }).catch(function(){});
}
function show(){pop.classList.remove('show');void pop.offsetWidth;pop.classList.add('show');clearTimeout(t);t=setTimeout(hide,2900);fillInfo();}
pop.addEventListener('click',hide);
var last='';
new MutationObserver(function(){
  var ok=m.classList.contains('o')&&m.textContent.trim()!=='';
  if(ok&&last!=='o'){show();}
  last=ok?'o':'';
}).observe(m,{attributes:true,childList:true,characterData:true,subtree:true});
})();
