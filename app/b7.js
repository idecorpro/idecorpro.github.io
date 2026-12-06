Object.assign(S,{
busy:["جارٍ تجهيز الصورة بدقتها الكاملة…","Preparing full-resolution image…","Préparation de l'image en pleine résolution…"],
share:["مشاركة","Share","Partager"],del:["حذف","Delete","Supprimer"],
shErr:["تعذرت المشاركة: ","Share failed: ","Partage impossible : "]});
function stampName(){return 'iDecor_'+new Date().toISOString().replace(/[-:T]/g,'').slice(0,14)+'.jpg'}
function saveImg(){
 toast(T('busy'));
 setTimeout(()=>{
  let c,d,n=stampName();
  try{c=compose();d=c.toDataURL('image/jpeg',0.92)}catch(e){toast(T('saveErr')+e);return}
  try{
   if(window.AndroidBridge&&AndroidBridge.saveImage){
    let r=''+AndroidBridge.saveImage(d.split(',')[1],n);
    if(r.indexOf('ok')==0){toast(T('saved'));viewImg(n)}else toast(T('saveErr')+r);
    return}
  }catch(e){toast(T('saveErr')+e);return}
  try{let g=JSON.parse(localStorage.getItem('gal')||'[]');g.unshift({name:n,thumb:thumb(c)});localStorage.setItem('gal',JSON.stringify(g.slice(0,40)));toast(T('savedLocal'))}catch(e){toast(T('saveErr')+e)}
 },60);
}
function viewImg(n){
 let u='';try{if(window.AndroidBridge&&AndroidBridge.getImage)u=AndroidBridge.getImage(n,1080)}catch(e){}
 if(!u){let g=galList().find(x=>x.name===n);u=g?g.thumb:''}
 $('sheet').innerHTML='<div class="sh"><span>'+n+'</span><button class="ib" onclick="openSheet(\'set\')">✕</button></div><div class="sb"><img src="'+u+'" style="width:100%;border-radius:10px;border:1px solid #D4AF37"><div class="g" style="margin-top:12px"><button class="btn act" style="padding:12px" onclick="shareImg(\''+n+'\')">📤 '+T('share')+'</button><button class="btn" style="padding:12px" onclick="delOne(\''+n+'\')">🗑 '+T('del')+'</button></div></div>';
 $('sheet').style.display='block';
}
function shareImg(n){try{let r=''+AndroidBridge.shareImage(n);if(r.indexOf('ok')!=0)toast(T('shErr')+r)}catch(e){toast(T('shErr')+e)}}
function bindAlbum(){
 document.querySelectorAll('#sheet .gi').forEach(el=>{
  let b=el.querySelector('button'),im=el.querySelector('img'),m=b&&/'([^']+)'/.exec(b.getAttribute('onclick')||'');
  if(m&&im){im.onclick=()=>viewImg(m[1])}
 });
}
const _os7=openSheet;openSheet=function(k){_os7(k);if(k==='set')bindAlbum()};
