(function(){
var inp=document.getElementById('key'),eye=document.getElementById('eye'),pb=document.getElementById('pasteBtn');
if(!inp||!eye||!pb)return;
function sync(){var has=inp.value.length>0;eye.classList.toggle('hidden',!has);pb.classList.toggle('hidden',has);}
pb.addEventListener('mousedown',function(e){e.preventDefault();});
pb.addEventListener('click',function(){
  var done=function(t){t=(t||'').trim();if(t){inp.value=t;inp.dispatchEvent(new Event('input',{bubbles:true}));}sync();inp.focus();};
  if(navigator.clipboard&&navigator.clipboard.readText){navigator.clipboard.readText().then(done,function(){inp.focus();});}else{inp.focus();}
});
inp.addEventListener('input',sync);inp.addEventListener('change',sync);
setInterval(sync,300);sync();
})();
