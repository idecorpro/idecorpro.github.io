/* b21 v2 (fix47): hands-free painting — automatic cleanup after every tap, multi-step undo, silent background AI wall detection */
try{(function(){
const L7=a=>a[LI[LANG]]||a[1];
try{if(typeof addCat==='function')addCat(8,'bed,cabinet,person,table,curtain,chair,painting,sofa,shelf,mirror,armchair,seat,desk,wardrobe,lamp,bathtub,cushion,base,box,column,signboard,chest of drawers,counter,sink,fireplace,refrigerator,case,pillow,bookcase,blind,coffee table,toilet,book,bench,countertop,stove,kitchen island,computer,swivel chair,bar,towel,light,chandelier,television receiver,apparel,pole,bannister,ottoman,bottle,buffet,poster,canopy,washer,plaything,stool,barrel,basket,bag,cradle,oven,ball,food,microwave,pot,animal,bicycle,dishwasher,screen,blanket,sculpture,hood,sconce,vase,tray,ashcan,fan,crt screen,plate,monitor,bulletin board,shower,radiator,glass,clock,flag')}catch(e){}
const TX={ai:["الذكاء الاصطناعي جاهز: اضغط على الجدار","AI ready: tap a wall","IA prête : touchez un mur","IA lista: toca una pared","Yapay zekâ hazır: bir duvara dokunun","KI bereit: tippe auf eine Wand","IA pronta: toque numa parede"]};

/* ---------- binary helpers (fast box dilation / erosion) ---------- */
function dil(src,r){
 let N=W*H,t=new Uint8Array(N),o=new Uint8Array(N);
 for(let y=0;y<H;y++){let row=y*W,c=0;
  for(let x=0;x<Math.min(r,W);x++)c+=src[row+x];
  for(let x=0;x<W;x++){if(x+r<W)c+=src[row+x+r];if(x-r-1>=0)c-=src[row+x-r-1];t[row+x]=c>0?1:0}}
 for(let x=0;x<W;x++){let c=0;
  for(let y=0;y<Math.min(r,H);y++)c+=t[y*W+x];
  for(let y=0;y<H;y++){if(y+r<H)c+=t[(y+r)*W+x];if(y-r-1>=0)c-=t[(y-r-1)*W+x];o[y*W+x]=c>0?1:0}}
 return o;
}
function inv(a){let o=new Uint8Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]?0:1;return o}
function ero(a,r){return inv(dil(inv(a),r))}
let Q=null;
function comp(M,seed,val,out){ // flood a component of value val, mark into out, return size & touchesBorder
 if(!Q||Q.length<W*H)Q=new Int32Array(W*H);
 let h=0,t=0,n=0,bd=false;Q[t++]=seed;out[seed]=1;
 while(h<t){let i=Q[h++];n++;let x=i%W,y=(i/W)|0;
  if(x===0||y===0||x===W-1||y===H-1)bd=true;
  if(x>0&&M[i-1]===val&&!out[i-1]){out[i-1]=1;Q[t++]=i-1}
  if(x<W-1&&M[i+1]===val&&!out[i+1]){out[i+1]=1;Q[t++]=i+1}
  if(y>0&&M[i-W]===val&&!out[i-W]){out[i-W]=1;Q[t++]=i-W}
  if(y<H-1&&M[i+W]===val&&!out[i+W]){out[i+W]=1;Q[t++]=i+W}}
 return{n:n,bd:bd,list:Q.subarray(0,t)};
}

/* ---------- automatic cleanup of a painted region ---------- */
function refine(id,sx,sy){
 if(!id||!regions[id]||!baseData)return;
 let N=W*H,M=new Uint8Array(N),cnt=0;
 for(let i=0;i<N;i++)if(mask[i]===id){M[i]=1;cnt++}
 if(cnt<50)return;
 let seed=sy*W+sx,ai=cls&&clsSrc===baseData,cc=ai?cls[seed]:0;
 if(ai&&cc!==1&&cc!==7&&cc!==0)ai=false;
 const fam=k=>k===1||k===7||k===0;
 // 1) AI: cut paint that is clearly outside the wall / ceiling (keeps fine edges from the colour fill)
 if(ai){let A=new Uint8Array(N);for(let i=0;i<N;i++)A[i]=fam(cls[i])?1:0;A=dil(A,6);for(let i=0;i<N;i++)if(M[i]&&!A[i])M[i]=0}
 // 2) cut thin bridges (opening) and keep the part that was tapped
 let O=dil(ero(M,2),2),K=new Uint8Array(N);
 if(O[seed])comp(O,seed,1,K);
 else{let best=0;for(let i=0;i<N;i+=97)if(O[i]&&!K[i]){let T=new Uint8Array(N),c=comp(O,i,1,T);if(c.n>best){best=c.n;K=T}}}
 let kept=0;for(let i=0;i<N;i++)if(K[i]&&M[i])kept++;
 if(kept>cnt*.25)for(let i=0;i<N;i++)M[i]=K[i]&&M[i]?1:(K[i]&&!M[i]&&O[i]?1:0);
 // 3) wall colour of this region (chromaticity + brightness)
 let b=baseData.data,sr=0,sg=0,sl=0,sn=0;
 for(let i=0;i<N;i+=3)if(M[i]){let p=i*4,t=b[p]+b[p+1]+b[p+2]+1;sr+=b[p]/t;sg+=b[p+1]/t;sl+=t;sn++}
 if(!sn)return;
 let CR=sr/sn,CG=sg/sn,LM=sl/sn,tc=.018+(+$('tol').value||34)*.0006;
 const same=j=>{let p=j*4,t=b[p]+b[p+1]+b[p+2]+1,dr=b[p]/t-CR,dg=b[p+1]/t-CG,r=t/LM,te=tc*(1+Math.max(0,1-r)*1.4);return r>.22&&r<1.35&&dr*dr+dg*dg<te*te};
 // 3a) white / neutral walls: strong lines (cornice, skirting, frames) are barriers - never cross into the ceiling
 let EB=null;
 if(window.edgeMap&&Math.hypot(CR-1/3,CG-1/3)<.045){
  EB=window.edgeMap(b,W,H,6);
  for(let i=0;i<N;i++)if(EB[i])M[i]=0;
  let st=seed;if(!M[st]){let bd=1e18;for(let i=0;i<N;i+=5)if(M[i]){let dx=i%W-sx,dy=((i/W)|0)-sy,dd=dx*dx+dy*dy;if(dd<bd){bd=dd;st=i}}}
  if(M[st]){let K3=new Uint8Array(N);comp(M,st,1,K3);for(let i=0;i<N;i++)M[i]=K3[i]}
 }
 // 3b) remove pixels whose colour is clearly not this wall (white appliances, radiators, frames)
 if(window.wallTest){let ref0={r:CR,g:CG,l:LM},tw0=.016+(+$('tol').value||34)*.0006,rm=0;
  for(let i=0;i<N;i++)if(M[i]&&!same(i)&&window.wallTest(b[i*4],b[i*4+1],b[i*4+2],ref0,tw0)===0){M[i]=0;rm++}
  if(rm){let K2=new Uint8Array(N);if(M[seed]){comp(M,seed,1,K2);for(let i=0;i<N;i++)if(M[i]&&!K2[i])M[i]=0}}}
 // 4) fill holes inside the wall pixel by pixel: shadows / stains yes, TV / pictures no
 let V=new Uint8Array(N),area=0;for(let i=0;i<N;i++)if(M[i])area++;
 for(let i=0;i<N;i++){
  if(M[i]||V[i]||mask[i]&&mask[i]!==id)continue;
  let c=comp(M,i,0,V);
  if(c.bd||c.n>area*.5)continue;
  let small=c.n<N*.0006;
  for(let k=0;k<c.list.length;k++){let j=c.list[k];if(mask[j]&&mask[j]!==id)continue;
   if(small||same(j)&&(!ai||fam(cls[j])))M[j]=1}
 }
 // 5) grow into shadows / strong light of the same wall colour, only through connected wall pixels
 if(window.wallTest){
  let ref={r:CR,g:CG,l:LM},tw=.016+(+$('tol').value||34)*.0006,Qg=new Int32Array(N),qh=0,qt=0,add=0,cap=area*.8;
  const ok=j=>!M[j]&&!mask[j]&&!(EB&&EB[j])&&(!ai||fam(cls[j]))&&window.wallTest(b[j*4],b[j*4+1],b[j*4+2],ref,tw)>0;
  for(let i=0;i<N;i++)if(M[i]){let x=i%W;
   if((x>0&&!M[i-1])||(x<W-1&&!M[i+1])||(i>=W&&!M[i-W])||(i+W<N&&!M[i+W]))Qg[qt++]=i}
  while(qh<qt&&add<cap){let i=Qg[qh++],x=i%W,nb=[x>0?i-1:-1,x<W-1?i+1:-1,i-W,i+W];
   for(let k=0;k<4;k++){let j=nb[k];if(j<0||j>=N)continue;if(ok(j)){M[j]=1;add++;if(qt<N)Qg[qt++]=j}}}
 } else {
  let R=dil(M,28),C=new Uint8Array(N);
  for(let i=0;i<N;i++)if(R[i]&&!M[i]&&!mask[i]&&(!ai||fam(cls[i]))&&same(i))C[i]=1;
  for(let i=0;i<N;i++)if(C[i])M[i]=1;
 }
 if(EB){let R=4;for(let y=R;y<H-R;y++)for(let x=R;x<W-R;x++){let i=y*W+x;if(M[i]||!EB[i]||mask[i]&&mask[i]!==id)continue;let l=0,r=0,u=0,dn=0;for(let k=1;k<=R;k++){l|=M[i-k];r|=M[i+k];u|=M[i-k*W];dn|=M[i+k*W]}if((l&&r)||(u&&dn))M[i]=1}}
 // 6) SHADOW45: cast shadows on coloured walls (TV, furniture, plugs) - same hue but darker = wall, even if the AI calls it an object
 {let sat=Math.hypot(CR-1/3,CG-1/3),tl=+$('tol').value||34,tw2=.02+tl*.0009,Qs=new Int32Array(N),h2=0,t2=0,ad=0,cap2=Math.max(area*.6,N*.05);
  const rx=CR-1/3,ry=CG-1/3,rl=Math.hypot(rx,ry)+1e-6,amax=(18+tl*.15)*Math.PI/180;
  const sh=j=>{if(M[j]||(mask[j]&&mask[j]!==id)||(sat<.02&&EB&&EB[j]))return false;let p=j*4,t=b[p]+b[p+1]+b[p+2]+1;if(t<36)return false;let q=t/LM;if(q<.14||q>1.2)return false;
   let px=b[p]/t-1/3,py=b[p+1]/t-1/3,pl=Math.hypot(px,py);
   if(sat>=.02){if(ai&&(cls[j]===2||cls[j]===3||cls[j]===4||cls[j]===5))return false;if(ai&&!fam(cls[j])&&q>.9)return false;if(pl<rl*.4)return false;let ca=(px*rx+py*ry)/(pl*rl);if(ca<Math.cos(amax))return false;let sc=pl/rl;if(q>=1&&sc<.8)return false;return sc<(q<.9?4:1.7)}
   let dr=b[p]/t-CR,dg=b[p+1]/t-CG;return Math.hypot(dr,dg)<tw2*.7*(1+Math.max(0,1-q))&&q>.3&&(!ai||fam(cls[j]))};
  for(let i=0;i<N;i++)if(M[i]){let x=i%W;if((x>0&&!M[i-1])||(x<W-1&&!M[i+1])||(i>=W&&!M[i-W])||(i+W<N&&!M[i+W]))Qs[t2++]=i}
  while(h2<t2&&ad<cap2){let i=Qs[h2++],x=i%W,nb=[x>0?i-1:-1,x<W-1?i+1:-1,i-W,i+W];for(let k=0;k<4;k++){let j=nb[k];if(j<0||j>=N)continue;if(sh(j)){M[j]=1;ad++;if(t2<N)Qs[t2++]=j}}}
 }
 // 7) SMOOTH47: soften jagged borders (ceiling line, cornices) with a 5x5 majority vote - never into other regions
 {let R=2,W1=W+1,I=new Uint32Array(W1*(H+1));
  for(let y=0;y<H;y++){let rs=0;for(let x=0;x<W;x++){rs+=M[y*W+x];I[(y+1)*W1+x+1]=I[y*W1+x+1]+rs}}
  let S=new Uint8Array(N);
  for(let y=0;y<H;y++){let y0=Math.max(0,y-R),y1=Math.min(H,y+R+1);
   for(let x=0;x<W;x++){let i=y*W+x,x0=Math.max(0,x-R),x1=Math.min(W,x+R+1);
    let s=I[y1*W1+x1]-I[y0*W1+x1]-I[y1*W1+x0]+I[y0*W1+x0],area=(y1-y0)*(x1-x0);
    S[i]=s*2>area?1:0;if(S[i]&&mask[i]&&mask[i]!==id)S[i]=0}}
  let sk=0;for(let i=0;i<N;i++)sk+=S[i];if(sk>cnt*.25)M=S}
 for(let i=0;i<N;i++){if(mask[i]===id&&!M[i])mask[i]=0;else if(M[i]&&!mask[i])mask[i]=id}
}

/* ---------- history (multi-step undo) ---------- */
let HIST=[];
function snap(){HIST.push({m:mask.slice(),r:regions.map(g=>g?Object.assign({},g):g),l:last?Object.assign({},last):null});if(HIST.length>15)HIST.shift()}
const _pa21=paintAt;
paintAt=function(x,y,id){
 if(!id)snap();
 let ex=!id?mask[y*W+x]:0;
 _pa21(x,y,id);
 if(!ex&&last&&last.id){try{refine(last.id,x,y);render()}catch(e){}}
};
if(typeof autoPaint==='function'){const _ap21=autoPaint;autoPaint=async function(){snap();return _ap21()}}
const _ca21=clearAll;clearAll=function(){snap();_ca21()};
undoLast=function(){let h=HIST.pop();if(!h)return;mask.set(h.m);regions=h.r;last=h.l;render()};
const _lp21=loadPhoto;loadPhoto=function(i){HIST=[];_lp21(i);setTimeout(aiBg,400)};
const _fz21=freezeCam;freezeCam=function(){HIST=[];_fz21();setTimeout(aiBg,400)};

/* ---------- silent background AI ---------- */
let SIL=0,AIOK=0;
const _to21=toast;
toast=function(m){
 if(SIL&&typeof m==='string'&&(m===T('anLoad')||m===T('anRun')||m===T('anDone')||m.indexOf(T('aiErr'))===0))return;
 _to21(m);
};
if(typeof showCls==='function'){const _sc21=showCls;showCls=function(){if(SIL)return;_sc21()}}
async function aiBg(){
 if(typeof analyze!=='function'||!baseData||isLive||_anBusy)return;
 if(cls&&clsSrc===baseData)return;
 let src=baseData;SIL=1;let ok=false;
 try{ok=await analyze()}catch(e){}
 SIL=0;
 if(!ok||src!==baseData)return;
 if(!AIOK){AIOK=1;_to21(L7(TX.ai))}
 // walls painted before the AI finished get cleaned up too
 let ids={};for(let i=0;i<W*H;i+=7){let m=mask[i];if(m&&!ids[m])ids[m]=i}
 for(let m in ids){let i=ids[m];try{refine(+m,i%W,(i/W)|0)}catch(e){}}
 render();badge();
}
function badge(){
 let b=$('aiB');
 if(!b){b=document.createElement('div');b.id='aiB';b.textContent='✨ AI';document.body.appendChild(b)}
 let r=canvas.getBoundingClientRect();b.style.left=(r.left+r.width-70)+'px';b.style.top=(r.top+10)+'px';
 b.style.display=cls&&clsSrc===baseData&&!isLive?'block':'none';
}
const _r21=render;render=function(){_r21();let b=$('aiB');if(b&&b.style.display==='block'&&!(cls&&clsSrc===baseData&&!isLive))b.style.display='none'};

let css=document.createElement('style');
css.textContent="#aiB{position:fixed;z-index:34;display:none;padding:3px 9px;border-radius:10px;background:#000a;border:1px solid rgba(0,245,212,.6);color:#00F5D4;font-size:11px;pointer-events:none}";
document.head.appendChild(css);
window.refineRegion=refine;
})()}catch(e){window.addEventListener('load',function(){var d=document.createElement('div');d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:999;background:#b00;color:#fff;font-size:12px;padding:6px';d.textContent='b21 error: '+e;document.body.appendChild(d)})}
