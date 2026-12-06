/* b22 v8: live video — locked wall colour, core+grow (hysteresis) so it never jumps to the ceiling,
   light/shadow tolerant matching, sharp full-resolution edges in the GPU */
try{(function(){
let REF=null,TAPPED=0;
const TH=1/3;
function sampleRef(d,mw,mh,cx,cy){
 let r=0,g=0,l=0,n=0;
 for(let y=cy-3;y<=cy+3;y++)for(let x=cx-3;x<=cx+3;x++){if(x<0||y<0||x>=mw||y>=mh)continue;let p=(y*mw+x)*4,t=d[p]+d[p+1]+d[p+2]+1;r+=d[p]/t;g+=d[p+1]/t;l+=t;n++}
 return n?{r:r/n,g:g/n,l:l/n}:null;
}
// colour test shared by live video and photos: 2 = sure wall, 1 = probably wall (light / shadow), 0 = no
function wallTest(R,G,B,ref,tw){
 let t=R+G+B+1,q=t/ref.l,cx=R/t-ref.r,cy=G/t-ref.g,dist=Math.sqrt(cx*cx+cy*cy);
 let ts=Math.min(tw,.024);
 if(dist<ts&&q>.55&&q<1.35)return 2;
 let te=tw*(1+Math.max(0,1-q)*1.4);
 let rx=ref.r-TH,ry=ref.g-TH,rr=rx*rx+ry*ry,sat=Math.sqrt(rr);
 if(sat<.03){ // grey / white walls: colour says little, be strict on brightness
  return dist<te&&q>.4&&q<1.3?1:0;
 }
 if(dist<te&&q>.22&&q<1.45)return 1;
 // same hue but washed out by strong light or deepened by shadow
 let px=R/t-TH,py=G/t-TH,s=(px*rx+py*ry)/rr,perp=Math.hypot(px-s*rx,py-s*ry);
 if(s>.3&&s<1.7&&perp<te*.8&&q>.22&&q<1.75)return 1;
 return 0;
}
function grow(T,w,h,min){ // keep "probably" pixels only when connected to "sure" pixels; drop tiny areas
 let N=w*h,out=new Uint8Array(N),Q=new Int32Array(N),lab=new Uint8Array(N);
 for(let s=0;s<N;s++){
  if(T[s]!==2||lab[s])continue;
  let h0=0,t=0;Q[t++]=s;lab[s]=1;
  while(h0<t){let i=Q[h0++],x=i%w;
   if(x>0&&T[i-1]&&!lab[i-1]){lab[i-1]=1;Q[t++]=i-1}
   if(x<w-1&&T[i+1]&&!lab[i+1]){lab[i+1]=1;Q[t++]=i+1}
   if(i>=w&&T[i-w]&&!lab[i-w]){lab[i-w]=1;Q[t++]=i-w}
   if(i+w<N&&T[i+w]&&!lab[i+w]){lab[i+w]=1;Q[t++]=i+w}}
  if(t>=min)for(let k=0;k<t;k++)out[Q[k]]=1;
 }
 return out;
}
function edges(d,mw,mh,cr){cr=cr||5; // strong lines (borders, skirting, door frames) become barriers
 let N=mw*mh,Y=new Float32Array(N),E=new Uint8Array(N),gs=new Float32Array(N),h=new Uint32Array(256),CR=new Float32Array(N),CG=new Float32Array(N);
 for(let i=0;i<N;i++){let p=i*4,t=d[p]+d[p+1]+d[p+2]+1;Y[i]=.299*d[p]+.587*d[p+1]+.114*d[p+2];CR[i]=d[p]/t;CG[i]=d[p+1]/t}
 for(let y=1;y<mh-1;y++)for(let x=1;x<mw-1;x++){let i=y*mw+x;
  let gx=Y[i-mw+1]+2*Y[i+1]+Y[i+mw+1]-Y[i-mw-1]-2*Y[i-1]-Y[i+mw-1],gy=Y[i+mw-1]+2*Y[i+mw]+Y[i+mw+1]-Y[i-mw-1]-2*Y[i-mw]-Y[i-mw+1];
  let g=Math.min(255,Math.sqrt(gx*gx+gy*gy)/4);gs[i]=g;h[g|0]++}
 let c=0,med=0,p90=0;for(let k=0;k<256;k++){c+=h[k];if(!med&&c>=N*.5)med=k||1;if(c>=N*.9){p90=k;break}}
 let thr=Math.max(14,med*3.2),EC=new Uint8Array(N);
 for(let y=1;y<mh-1;y++)for(let x=1;x<mw-1;x++){let i=y*mw+x;
  let cg=Math.max(Math.abs(CR[i+1]-CR[i-1]),Math.abs(CR[i+mw]-CR[i-mw]),Math.abs(CG[i+1]-CG[i-1]),Math.abs(CG[i+mw]-CG[i-mw]));
  if(gs[i]>thr)E[i]=1;if(cg>.035&&Y[i]>40)EC[i]=1}
 // coloured lines (cornices, skirting, frames): close small gaps so they form a continuous barrier
 // coloured lines: close small gaps, then keep only long thin lines (cornices, skirting) - not tile motifs
 let C=eroB(dilB(EC,mw,mh,cr),mw,mh,cr);for(let i=0;i<N;i++)C[i]=C[i]|EC[i];
 let L=new Uint8Array(N),lab=new Uint8Array(N),Qc=new Int32Array(N),minLen=Math.max(mw,mh)*.22;
 for(let s0=0;s0<N;s0++){if(!C[s0]||lab[s0])continue;let h0=0,t=0,x0=1e9,x1=-1,y0=1e9,y1=-1;Qc[t++]=s0;lab[s0]=1;
  while(h0<t){let i=Qc[h0++],x=i%mw,y=(i/mw)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
   if(x>0&&C[i-1]&&!lab[i-1]){lab[i-1]=1;Qc[t++]=i-1}if(x<mw-1&&C[i+1]&&!lab[i+1]){lab[i+1]=1;Qc[t++]=i+1}
   if(y>0&&C[i-mw]&&!lab[i-mw]){lab[i-mw]=1;Qc[t++]=i-mw}if(y<mh-1&&C[i+mw]&&!lab[i+mw]){lab[i+mw]=1;Qc[t++]=i+mw}}
  let len=Math.hypot(x1-x0+1,y1-y0+1),thick=t/Math.max(1,len);
  if(len>=minLen&&thick<=Math.max(5,mw/40))for(let k=0;k<t;k++)L[Qc[k]]=1}
 for(let i=0;i<N;i++)if(L[i])E[i]=1;
 LEC=L;
 // the outer frame of the image must also respect the lines (no 1-pixel path along the screen edge)
 for(let y=0;y<mh;y++){E[y*mw]=E[y*mw]|E[y*mw+1]|E[y*mw+2];E[y*mw+mw-1]=E[y*mw+mw-1]|E[y*mw+mw-2]|E[y*mw+mw-3]}
 for(let x=0;x<mw;x++){E[x]=E[x]|E[mw+x];E[(mh-1)*mw+x]=E[(mh-1)*mw+x]|E[(mh-2)*mw+x]}
 LGS=gs;return E;
}
let PREV=null,PN=0,LGS=null,PL=null,LMV=[0,0],LEC=null,EXPO=null,MPK=null,PA=null;
function dilB(A,w,h,r){let N=w*h,t=new Uint8Array(N),o=new Uint8Array(N);
 for(let y=0;y<h;y++){let c=0,row=y*w;for(let x=0;x<Math.min(r,w);x++)c+=A[row+x];for(let x=0;x<w;x++){if(x+r<w)c+=A[row+x+r];if(x-r-1>=0)c-=A[row+x-r-1];t[row+x]=c>0?1:0}}
 for(let x=0;x<w;x++){let c=0;for(let y=0;y<Math.min(r,h);y++)c+=t[y*w+x];for(let y=0;y<h;y++){if(y+r<h)c+=t[(y+r)*w+x];if(y-r-1>=0)c-=t[(y-r-1)*w+x];o[y*w+x]=c>0?1:0}}return o}
function eroB(A,w,h,r){let I=new Uint8Array(w*h);for(let i=0;i<I.length;i++)I[i]=A[i]?0:1;let D=dilB(I,w,h,r);for(let i=0;i<I.length;i++)I[i]=D[i]?0:1;return I}
function shiftArr(A,dx,dy,mw,mh){if(!dx&&!dy)return A;let o=new Uint8Array(mw*mh);for(let y=0;y<mh;y++){let sy=y-dy;if(sy<0||sy>=mh)continue;for(let x=0;x<mw;x++){let sx=x-dx;if(sx>=0&&sx<mw)o[y*mw+x]=A[sy*mw+sx]}}return o}
function motion(d,mw,mh){ // global camera shift between frames (block matching on a 1/4 image)
 let sw=mw>>2,sh=mh>>2,C=new Float32Array(sw*sh);
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){let s=0;for(let yy=0;yy<4;yy++)for(let xx=0;xx<4;xx++){let p=((y*4+yy)*mw+x*4+xx)*4;s+=d[p]+d[p+1]+d[p+2]}C[y*sw+x]=s/12}
 let P=PL;PL=C;if(!P)return[0,0];
 let best=1e18,bx=0,by=0,mx=8,my=14;
 for(let dy=-my;dy<=my;dy++)for(let dx=-mx;dx<=mx;dx++){let e=0,n=0;
  for(let y=my;y<sh-my;y+=2)for(let x=mx;x<sw-mx;x+=2){let a=C[y*sw+x]-P[(y-dy)*sw+x-dx];e+=a*a;n++}
  let pdx=LMV[0]/4,pdy=LMV[1]/4;e=e/n+(dx*dx+dy*dy)*.02+((dx-pdx)*(dx-pdx)+(dy-pdy)*(dy-pdy))*.6;if(e<best){best=e;bx=dx;by=dy}}
 return[bx*4,by*4];
}
function motionPeek(d,mw,mh){if(!MPK){MPK=motion(d,mw,mh)}return MPK}
function shiftPrev(dx,dy,mw,mh){if(!PREV||(!dx&&!dy))return;let o=new Uint8Array(mw*mh);
 for(let y=0;y<mh;y++){let sy=y-dy;if(sy<0||sy>=mh)continue;for(let x=0;x<mw;x++){let sx=x-dx;if(sx>=0&&sx<mw)o[y*mw+x]=PREV[sy*mw+sx]}}PREV=o}
function texAt(i,mw,mh){if(!LGS)return 0;let x0=i%mw,y0=(i/mw)|0,s=0,n=0;for(let y=y0-6;y<=y0+6;y++)for(let x=x0-6;x<=x0+6;x++){if(x<1||y<1||x>=mw-1||y>=mh-1)continue;s+=LGS[y*mw+x];n++}return n?s/n:0}
function track(G,mw,mh,seed){ // keep only the surface we were already painting (or the one under the dot at start)
 let N=mw*mh,lab=new Int32Array(N),Q=new Int32Array(N),out=new Uint8Array(N),nl=0,keep=[];
 for(let s=0;s<N;s++){if(!G[s]||lab[s])continue;nl++;
  let h0=0,t=0,ov=0,hasSeed=false;Q[t++]=s;lab[s]=nl;
  while(h0<t){let i=Q[h0++],x=i%mw;if(PREV&&PREV[i])ov++;if(i===seed)hasSeed=true;
   if(x>0&&G[i-1]&&!lab[i-1]){lab[i-1]=nl;Q[t++]=i-1}
   if(x<mw-1&&G[i+1]&&!lab[i+1]){lab[i+1]=nl;Q[t++]=i+1}
   if(i>=mw&&G[i-mw]&&!lab[i-mw]){lab[i-mw]=nl;Q[t++]=i-mw}
   if(i+mw<N&&G[i+mw]&&!lab[i+mw]){lab[i+mw]=nl;Q[t++]=i+mw}}
  let ok=PN>N*.01?(ov>=Math.max(15,t*.25)):hasSeed;
  if(ok)for(let k=0;k<t;k++)out[Q[k]]=1;
 }
 return out;
}
function liveMask(d,mw,mh,ref,tol,seed,reseed){
 let N=mw*mh,T=new Uint8Array(N),tw=.016+tol*.0006,sr=0,sg=0,sl=0,sn=0,neu=Math.hypot(ref.r-TH,ref.g-TH)<.045,E=edges(d,mw,mh);
 if(seed!==undefined&&PREV&&PREV.length===N&&PN>N*.04){ // camera exposure / white balance changed: re-measure the wall where it was
  let mv=PL?motionPeek(d,mw,mh):[0,0],P=eroB(shiftArr(PREV,mv[0],mv[1],mw,mh),mw,mh,3),mr=0,mg=0,ml=0,mn=0;
  for(let i=0;i<N;i+=2)if(P[i]){let p=i*4,t=d[p]+d[p+1]+d[p+2]+1;mr+=d[p]/t;mg+=d[p+1]/t;ml+=t;mn++}
  if(mn>N*.01){mr/=mn;mg/=mn;ml/=mn;let dc=Math.hypot(mr-ref.r,mg-ref.g),q=ml/ref.l;
   if(dc<.06&&q>.45&&q<2.2){ref={r:ref.r,g:ref.g,l:ref.l*.4+ml*.6,tex:ref.tex};EXPO={r:ref.r,g:ref.g,l:ml}}}}
 const EF=E;if(!neu){E=new Uint8Array(N)}
 if(PREV&&PREV.length!==N){PREV=null;PN=0;PL=null;LMV=[0,0]}
 if(PL&&PL.length!==(mw>>2)*(mh>>2)){PL=null;LMV=[0,0]}
 if(seed!==undefined){let mv=MPK||motion(d,mw,mh);MPK=null;LMV=mv;shiftPrev(mv[0],mv[1],mw,mh)}
 const A=new Uint8ClampedArray(N*4);
 for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){let r=0,g=0,b=0,n=0;for(let yy=y-1;yy<=y+1;yy++){if(yy<0||yy>=mh)continue;for(let xx=x-1;xx<=x+1;xx++){if(xx<0||xx>=mw)continue;let q=(yy*mw+xx)*4;r+=d[q];g+=d[q+1];b+=d[q+2];n++}}let o=(y*mw+x)*4;A[o]=r/n;A[o+1]=g/n;A[o+2]=b/n;A[o+3]=255}
 for(let i=0;i<N;i++){let p=i*4,k=E[i]?0:wallTest(A[p],A[p+1],A[p+2],ref,tw);T[i]=k;
  if(k===2){let t=d[p]+d[p+1]+d[p+2]+1;sr+=d[p]/t;sg+=d[p+1]/t;sl+=t;sn++}}
 // temporal continuity: a pixel that was wall in the previous frame stays wall while its own colour changes only a little
 // (follows sunlight / shadows gradually, but a different object entering that spot has a different colour -> rejected)
 if(seed!==undefined&&PREV&&PREV.length===N&&PA&&PA.length===N*4&&PN>N*.02){let P=PREV,dx=LMV[0],dy=LMV[1];
  for(let y=0;y<mh;y++){let sy=y-dy;if(sy<0||sy>=mh)continue;for(let x=0;x<mw;x++){let sx=x-dx;if(sx<0||sx>=mw)continue;let i=y*mw+x;if(T[i]||!P[i]||E[i])continue;
   let p=i*4,o=(sy*mw+sx)*4,ta=A[p]+A[p+1]+A[p+2]+1,tb=PA[o]+PA[o+1]+PA[o+2]+1,dr=A[p]/ta-PA[o]/tb,dg=A[p+1]/ta-PA[o+1]/tb,r=ta/tb,q=ta/ref.l;
   if(dr*dr+dg*dg<.0004&&r>.85&&r<1.18&&q>.3&&q<1.7&&wallTest(A[p],A[p+1],A[p+2],ref,tw*2.2)>0)T[i]=1}}}
 PA=A;
 let G=grow(T,mw,mh,Math.max(30,N*.01));
 // follow gradual light changes (sun patches): grow into smooth neighbours of almost the same colour,
 // never across any visible line (EF) or into textured areas (beds, curtains, rugs)
 { let Qg=new Int32Array(N),qt=0,qh=0,area=0;
  for(let i=0;i<N;i++)if(G[i]){area++;Qg[qt++]=i}
  let cap=area*.5,add=0,mnY=new Int32Array(mw).fill(1e9),mxY=new Int32Array(mw).fill(-1),lo=new Int32Array(mw),hi=new Int32Array(mw);
  for(let i=0;i<N;i++)if(G[i]){let x=i%mw,y=(i/mw)|0;if(y<mnY[x])mnY[x]=y;if(y>mxY[x])mxY[x]=y}
  for(let x=0;x<mw;x++){let a=1e9,b=-1;for(let k=Math.max(0,x-40);k<=Math.min(mw-1,x+40);k++){if(mnY[k]<a)a=mnY[k];if(mxY[k]>b)b=mxY[k]}lo[x]=a;hi[x]=b} // only between wall above and wall below (never floor / ceiling / beds)
  while(qh<qt&&add<cap){let i=Qg[qh++],x=i%mw,nb=[x>0?i-1:-1,x<mw-1?i+1:-1,i-mw,i+mw];
   for(let k=0;k<4;k++){let j=nb[k];if(j<0||j>=N||G[j]||EF[j]||(LGS&&LGS[j]>7))continue;{let jx=j%mw,jy=(j/mw)|0;if(jy<=lo[jx]||jy>=hi[jx])continue}
    let p=i*4,q=j*4,ta=A[p]+A[p+1]+A[p+2]+1,tb=A[q]+A[q+1]+A[q+2]+1,dr=A[p]/ta-A[q]/tb,dg=A[p+1]/ta-A[q+1]/tb,r=ta/tb,ql=tb/ref.l;
    if(dr*dr+dg*dg<.00003&&r>.97&&r<1.03&&ql>.6&&ql<1.7&&wallTest(A[q],A[q+1],A[q+2],ref,tw*2.4)>0){G[j]=1;add++;Qg[qt++]=j}}}}

 if(seed!==undefined){
  if(reseed&&seed>=0&&ref.tex!==undefined){let tx=texAt(seed,mw,mh),p=seed*4,q=(d[p]+d[p+1]+d[p+2]+1)/ref.l;if(!(tx<ref.tex*1.6+3&&tx>ref.tex*.4-3&&q>.8&&q<1.25))seed=-1}
  if(seed>=0&&!G[seed]){ // dot not on the wall: start from the nearest wall pixel
   let best=-1,bd=1e9,sx=seed%mw,sy=(seed/mw)|0;for(let i=0;i<N;i+=3)if(G[i]){let dx=i%mw-sx,dy=((i/mw)|0)-sy,dd=dx*dx+dy*dy;if(dd<bd){bd=dd;best=i}}seed=best}
  if(neu){
   if(LEC){ // cut narrow passages through gaps of coloured lines (dashed cornices) - only next to those lines
    let near=dilB(LEC,mw,mh,6),O=dilB(eroB(G,mw,mh,3),mw,mh,3);
    for(let i=0;i<N;i++)if(near[i]&&G[i]&&!O[i])G[i]=0}
   G=track(G,mw,mh,seed);
   if(PREV&&PN>N*.01){ // grow at most a few pixels per frame, except areas just entering the frame
    let R=dilB(PREV,mw,mh,6),dx=LMV[0],dy=LMV[1],m=8;
    for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){let i=y*mw+x;if(!G[i]||R[i])continue;
     let sx=x-dx,sy=y-dy,fresh=sx<m||sy<m||sx>=mw-m||sy>=mh-m;if(!fresh)G[i]=0}}
   // close thin seams (corners, grout) between two painted sides
   for(let y=3;y<mh-3;y++)for(let x=3;x<mw-3;x++){let i=y*mw+x;if(G[i]||!E[i])continue;
    let l=G[i-1]||G[i-2]||G[i-3],r=G[i+1]||G[i+2]||G[i+3],u=G[i-mw]||G[i-2*mw]||G[i-3*mw],dn=G[i+mw]||G[i+2*mw]||G[i+3*mw];
    if((l&&r)||(u&&dn))G[i]=1}}
  let n=0;for(let i=0;i<N;i++)n+=G[i];
  if(n>N*.01||!PREV){PREV=G;PN=n}else if(n===0){PN=0}}
 { let V=new Uint8Array(N),Qh=new Int32Array(N),lim=N*.012;
   for(let s0=0;s0<N;s0++){if(G[s0]||V[s0])continue;let h0=0,t=0,bd=false;Qh[t++]=s0;V[s0]=1;
    while(h0<t){let i=Qh[h0++],x=i%mw,y=(i/mw)|0;if(x===0||y===0||x===mw-1||y===mh-1)bd=true;
     if(x>0&&!G[i-1]&&!V[i-1]){V[i-1]=1;Qh[t++]=i-1}if(x<mw-1&&!G[i+1]&&!V[i+1]){V[i+1]=1;Qh[t++]=i+1}
     if(y>0&&!G[i-mw]&&!V[i-mw]){V[i-mw]=1;Qh[t++]=i-mw}if(y<mh-1&&!G[i+mw]&&!V[i+mw]){V[i+mw]=1;Qh[t++]=i+mw}}
    if(!bd&&t<lim)for(let k=0;k<t;k++)G[Qh[k]]=1}}
 let out=new Uint8Array(N),cnt=0;
 // 1px dilation: the GPU trims the edge precisely at full resolution
 for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){let i=y*mw+x;
  if(G[i]||(x>0&&G[i-1])||(x<mw-1&&G[i+1])||(y>0&&G[i-mw])||(y<mh-1&&G[i+mw])){out[i]=255;if(G[i])cnt++}}
 let mean=sn?{r:sr/sn,g:sg/sn,l:sl/sn}:null,ex=!!EXPO;if(EXPO){mean=EXPO;EXPO=null}
 return{m:out,n:cnt,mean:mean,tw:tw,fast:ex};
}
window.edgeMap=edges;window.liveReset=()=>{PREV=null;PN=0;PL=null;PA=null};window.lastMove=()=>LMV;window.shiftArr=shiftArr;window.texAt=texAt;window.wallTest=wallTest;window.growWall=grow;window.liveMask=liveMask;window.sampleRef=sampleRef;
if(typeof lvMask!=='function')return;

// full-resolution edge refinement in the shader
try{
 LVS.fs=LVS.fs.replace('uniform vec4 uT;','uniform vec4 uT;uniform vec4 uR;')
  .replace('float m=texture2D(uM,vUv).r;','float m=texture2D(uM,vUv).r;{float t3=c.r+c.g+c.b+.004;vec2 ch=vec2(c.r,c.g)/t3-uR.xy;float q=t3/uR.z;float te=uR.w*(1.+max(0.,1.-q)*1.4);float cm=1.-smoothstep(te*.9,te*1.6,length(ch));cm*=smoothstep(.15,.28,q)*(1.-smoothstep(1.55,1.9,q));m*=mix(1.,cm,.9);}');
}catch(e){}
let tw0=.04;
lvMask=function(){
 let vw=v.videoWidth,vh=v.videoHeight;if(!vw)return;
 let mw=240,mh=Math.round(mw*LV.c.height/LV.c.width);
 if(LV.mc.width!==mw||LV.mc.height!==mh){LV.mc.width=mw;LV.mc.height=mh;LV.m=new Uint8Array(mw*mh)}
 let sc=Math.max(mw/vw,mh/vh),sw=mw/sc,shh=mh/sc;
 LV.mg.drawImage(v,(vw-sw)/2,(vh-shh)/2,sw,shh,0,0,mw,mh);
 let d=LV.mg.getImageData(0,0,mw,mh).data;
 let seed=-1,rs=false;
 if(!REF||TAPPED){let cx=TAPPED?Math.round(TAPPED[0]*mw):mw>>1,cy=TAPPED?Math.round(TAPPED[1]*mh):Math.round(mh*.45);REF=sampleRef(d,mw,mh,cx,cy);seed=cy*mw+cx;PREV=null;PN=0;TAPPED=0;if(LV.m)LV.m.fill(0);REF.lock=1}
 else if(PN<mw*mh*.01){seed=Math.round(mh*.45)*mw+(mw>>1);rs=true}
 if(!REF)return;
 let r=liveMask(d,mw,mh,REF,+$('tol').value||34,seed,rs),nm=r.m,n=r.n,sl=0;tw0=r.tw;
 if(REF.lock){REF.tex=texAt(seed,mw,mh);delete REF.lock}
 if(r.mean&&(n>mw*mh*.05||r.fast)){let k=r.fast?.35:.06;REF={r:REF.r*(1-k)+r.mean.r*k,g:REF.g*(1-k)+r.mean.g*k,l:REF.l*(1-k)+r.mean.l*k,tex:REF.tex}}
 let pc=0;for(let i=0;i<nm.length;i++)if(nm[i]){let q=i*4;pc++;sl+=Math.log(.2126*L22[d[q]]+.7152*L22[d[q+1]]+.0722*L22[d[q+2]]+.002)}
 LV.m=shiftArr(LV.m,LMV[0],LMV[1],mw,mh);
 for(let i=0;i<nm.length;i++)LV.m[i]=(LV.m[i]*.45+nm[i]*.55)|0;
 if(pc>20){let rr=1/Math.max(.003,Math.exp(sl/pc)-.002);LV.ri=LV.ri?LV.ri*.7+rr*.3:rr}
 let gl=LV.gl;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,LV.tm);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,mw,mh,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,LV.m);
 LV.uS=[sw/vw,shh/vh];
};
if(typeof lvDraw==='function'){
 const _ld22=lvDraw;
 lvDraw=function(){
  let gl=LV.gl;
  if(gl){if(LV.uR===undefined){let pr=gl.getParameter(gl.CURRENT_PROGRAM);LV.uR=pr?gl.getUniformLocation(pr,'uR'):null}
   if(LV.uR){if(REF)gl.uniform4f(LV.uR,REF.r,REF.g,REF.l/255,tw0);else gl.uniform4f(LV.uR,.333,.333,1,9)}}
  _ld22();
 };
}
if(typeof lvStart==='function'){
 const _ls22=lvStart;
 lvStart=function(){
  REF=null;TAPPED=0;_ls22();
  if(LV.c&&!LV.c._tap){LV.c._tap=1;LV.c.addEventListener('click',e=>{let r=LV.c.getBoundingClientRect();TAPPED=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]})}
 };
}
})()}catch(e){window.addEventListener('load',function(){var d=document.createElement('div');d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:999;background:#b00;color:#fff;font-size:12px;padding:6px';d.textContent='b22 error: '+e;document.body.appendChild(d)})}
