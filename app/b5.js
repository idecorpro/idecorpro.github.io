Object.assign(S,{
gal:["معرض","Gallery","Galerie"],
galErr:["تعذر فتح الصورة","Cannot open the image","Image illisible"],
galOk:["اضغط 🧠 للتحليل التلقائي أو المس الجدار","Tap 🧠 for auto analysis or touch a wall","Touchez 🧠 pour l'analyse auto ou un mur"],
aiErr:["خطأ: ","Error: ","Erreur : "]});
function setSrc(id){['b_rm','b_cm','b_fz','b_gl'].forEach(k=>{let e=$(k);if(e)e.classList.toggle('act',k==id)})}
function loadPhoto(img){
 isLive=false;stopCam();setSrc('b_gl');
 let o=document.createElement('canvas');o.width=W;o.height=H;let g=o.getContext('2d');
 g.fillStyle='#000';g.fillRect(0,0,W,H);
 let s=Math.min(W/img.width,H/img.height),dw=img.width*s,dh=img.height*s;
 g.drawImage(img,(W-dw)/2,(H-dh)/2,dw,dh);
 baseData=g.getImageData(0,0,W,H);clearAll();setMode(mode);toast(T('galOk'));
}
function mkGal(){
 let inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.style.display='none';document.body.appendChild(inp);
 inp.onchange=()=>{let f=inp.files&&inp.files[0];if(!f)return;let u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{loadPhoto(im);URL.revokeObjectURL(u)};im.onerror=()=>toast(T('galErr'));im.src=u;inp.value=''};
 let b=document.createElement('button');b.className='btn';b.id='b_gl';b.dataset.i='🖼';b.dataset.k='gal';
 b.textContent='🖼 '+T('gal');b.onclick=()=>inp.click();$('b_fz').parentNode.appendChild(b);
}
const _i5=window.onload;window.onload=function(){try{_i5()}catch(e){(window.__iErr=window.__iErr||[]).push('_i5:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};mkGal()};
