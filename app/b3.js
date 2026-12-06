W=720;
Object.assign(S,{
anBtn:["تحليل تلقائي","Auto scene","Analyse auto"],
anLoad:["جارٍ تحميل نموذج التعرف (مرة واحدة، يحتاج إنترنت)…","Loading model (once, needs internet)…","Chargement du modèle (une fois, internet requis)…"],
anRun:["جارٍ تحليل الصورة…","Analyzing image…","Analyse de l'image…"],
anDone:["أخضر=جدران، أزرق=سماء، برتقالي=أرض، أحمر=نوافذ وأبواب","Green=walls, blue=sky, orange=ground, red=windows/doors","Vert=murs, bleu=ciel, orange=sol, rouge=fenêtres/portes"],
anNone:["لم يُعثر على جدران في الصورة","No walls found","Aucun mur trouvé"],
anFreeze:["جمّد الصورة أولاً","Freeze the image first","Figez l'image d'abord"]});
const CATS={};
function addCat(c,l){l.split(',').forEach(n=>CATS[n]=c)}
addCat(1,'wall,building,house,skyscraper,tower');
addCat(2,'sky');
addCat(3,'floor,road,sidewalk,earth,grass,path,sand,field,rug,runway,stairs,stairway');
addCat(4,'windowpane,door,screen door');
addCat(5,'tree,plant,palm,flower,mountain,hill');
addCat(7,'ceiling');
let cls=null,clsSrc=null,segPipe=null,_anBusy=0,_clsUntil=0;
async function loadSeg(){
 if(segPipe)return segPipe;
 const m=await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2');
 m.env.allowLocalModels=false;m.env.useBrowserCache=true;
 try{m.env.backends.onnx.wasm.numThreads=1}catch(e){}
 segPipe=await m.pipeline('image-segmentation','Xenova/segformer-b0-finetuned-ade-512-512');
 return segPipe;
}
function snapU(){
 let t=document.createElement('canvas');t.width=W;t.height=H;t.getContext('2d').putImageData(baseData,0,0);
 let c=document.createElement('canvas'),w=512,h=Math.round(w*H/W);c.width=w;c.height=h;c.getContext('2d').drawImage(t,0,0,w,h);
 return c.toDataURL('image/jpeg',.9);
}
async function analyze(){
 if(!baseData)return false;
 if(isLive){toast(T('anFreeze'));return false}
 if(cls&&clsSrc===baseData)return true;
 if(_anBusy)return false;_anBusy=1;
 try{
  toast(T('anLoad'));await loadSeg();toast(T('anRun'));
  let out=await segPipe(snapU()),nc=new Uint8Array(W*H);
  for(const s of out){
   let c=CATS[(s.label||'').trim()];if(!c)continue;
   let mk=s.mask,mw=mk.width,mh=mk.height,d=mk.data,ch=mk.channels||1;
   for(let y=0;y<H;y++){let my=Math.min(mh-1,(y*mh/H)|0)*mw;
    for(let x=0;x<W;x++){if(d[(my+Math.min(mw-1,(x*mw/W)|0))*ch]>127)nc[y*W+x]=c}}}
  cls=nc;clsSrc=baseData;_anBusy=0;showCls();toast(T('anDone'));return true;
 }catch(e){_anBusy=0;toast(T('aiErr')+(e.message||e));return false}
}
