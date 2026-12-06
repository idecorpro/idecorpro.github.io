let hi=null,rect=null,NR=0,NG=0,NB=0;
const S2L=new Float32Array(256),L2S=new Uint8Array(4096);
for(let i=0;i<256;i++){let c=i/255;S2L[i]=c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}
for(let i=0;i<4096;i++){let c=i/4095;c=c<=.0031308?c*12.92:1.055*Math.pow(c,1/2.4)-.055;L2S[i]=Math.round(Math.max(0,Math.min(1,c))*255)}
function hr(x,y){let n=(Math.imul(x,374761393)+Math.imul(y,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296}
function dec2(x,y,d,k){
 switch(d){
  case 'sable':return 1+(hr(x,y)-.5)*.10;
  case 'sylvia':return 1+.035*Math.sin(x/k*.55)+(hr(x,y>>2)-.5)*.02;
  case 'mawj':return 1+.05*Math.sin(x/k*.045+Math.sin(y/k*.03)*2.5);
  case 'astral':return(hr(x,y)>.997?1.45:1)*(1+(hr(x>>1,y>>1)-.5)*.05);
  default:return 1}
}
function sh(g,R,G,B,x,y,k){
 let Y=.2126*S2L[R]+.7152*S2L[G]+.0722*S2L[B],s=Y*g.ri;
 s=s<.12?.12:(s>3?3:s);
 if(g.dec!=='flat')s*=dec2(x,y,g.dec,k);
 let u=g.pl[0]*s,v=g.pl[1]*s,w=g.pl[2]*s;
 if(u>.8)u=.8+.2*(1-Math.exp((.8-u)*5));
 if(v>.8)v=.8+.2*(1-Math.exp((.8-v)*5));
 if(w>.8)w=.8+.2*(1-Math.exp((.8-w)*5));
 NR=L2S[(u*4095)|0];NG=L2S[(v*4095)|0];NB=L2S[(w*4095)|0];
}
function prepRegions(){
 let n=regions.length,sr=new Float64Array(n),sg=new Float64Array(n),sb=new Float64Array(n),sl=new Float64Array(n),ct=new Float64Array(n),s=baseData.data;
 for(let i=0,N=W*H;i<N;i++){let m=mask[i];if(m){let p=i*4,r=S2L[s[p]],g=S2L[s[p+1]],b=S2L[s[p+2]];sr[m]+=r;sg[m]+=g;sb[m]+=b;sl[m]+=Math.log(.2126*r+.7152*g+.0722*b+.002);ct[m]++}}
 for(let m=1;m<n;m++){let g=regions[m];if(!g||!ct[m])continue;let c=ct[m],ar=sr[m]/c,ag=sg[m]/c,ab=sb[m]/c,ay=Math.max(.003,.2126*ar+.7152*ag+.0722*ab);
  g.ri=1/Math.max(.003,Math.exp(sl[m]/c)-.002);
  g.pl=[S2L[g.r]*(1+.2*(ar/ay-1)),S2L[g.g]*(1+.2*(ag/ay-1)),S2L[g.b]*(1+.2*(ab/ay-1))]}
}
function buildAlpha(){
 let A=new Uint8Array(W*H),ID=new Uint8Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  let i=y*W+x,m=mask[i];
  if(m){ID[i]=m;let e=(x>0&&mask[i-1]!==m)||(x<W-1&&mask[i+1]!==m)||(y>0&&mask[i-W]!==m)||(y<H-1&&mask[i+W]!==m);A[i]=e?190:255}
  else{let n=0;
   if(x>0&&mask[i-1])n=mask[i-1];else if(x<W-1&&mask[i+1])n=mask[i+1];else if(y>0&&mask[i-W])n=mask[i-W];else if(y<H-1&&mask[i+W])n=mask[i+W];
   if(n){ID[i]=n;A[i]=90}}
 }
 return{A:A,ID:ID};
}
function renderBase(){
 if(!baseData)return;
 if(showBefore){ctx.putImageData(baseData,0,0);return}
 prepRegions();
 let AL=buildAlpha(),A=AL.A,ID=AL.ID,out=ctx.createImageData(W,H),s=baseData.data,t=out.data;
 for(let i=0,N=W*H;i<N;i++){
  let p=i*4,a=A[i];
  if(!a){t[p]=s[p];t[p+1]=s[p+1];t[p+2]=s[p+2];t[p+3]=255;continue}
  sh(regions[ID[i]],s[p],s[p+1],s[p+2],i%W,(i/W)|0,1);
  if(a===255){t[p]=NR;t[p+1]=NG;t[p+2]=NB}
  else{let w=a/255;t[p]=s[p]*(1-w)+NR*w;t[p+1]=s[p+1]*(1-w)+NG*w;t[p+2]=s[p+2]*(1-w)+NB*w}
  t[p+3]=255}
 ctx.putImageData(out,0,0);
}
render=function(){
 renderBase();
 if(cls&&clsSrc===baseData&&Date.now()<_clsUntil&&!showBefore){
  let o=ctx.getImageData(0,0,W,H),d=o.data;
  for(let i=0,N=W*H;i<N;i++){let c=OVC[cls[i]];if(c){let p=i*4;d[p]=d[p]*.55+c[0]*.45;d[p+1]=d[p+1]*.55+c[1]*.45;d[p+2]=d[p+2]*.55+c[2]*.45}}
  ctx.putImageData(o,0,0)}
};
function recolorHi(){
 let base=hi.c,k=hi.k,HW=base.width,HH=base.height,o=document.createElement('canvas');o.width=HW;o.height=HH;
 let g=o.getContext('2d',{willReadFrequently:true});g.drawImage(base,0,0);
 let im=g.getImageData(0,0,HW,HH),d=im.data;
 prepRegions();let AL=buildAlpha(),A=AL.A,ID=AL.ID;
 for(let Y=0;Y<HH;Y++){
  let fy=(Y+.5)/k-.5,y0=Math.floor(fy),wy=fy-y0;
  if(y0<0){y0=0;wy=0}else if(y0>=H-1){y0=H-2;wy=1}
  for(let X=0;X<HW;X++){
   let fx=(X+.5)/k-.5,x0=Math.floor(fx),wx=fx-x0;
   if(x0<0){x0=0;wx=0}else if(x0>=W-1){x0=W-2;wx=1}
   let i0=y0*W+x0,a=((A[i0]*(1-wx)+A[i0+1]*wx)*(1-wy)+(A[i0+W]*(1-wx)+A[i0+W+1]*wx)*wy)/255;
   if(a<.02)continue;
   let id=ID[i0+(wx>.5?1:0)+(wy>.5?W:0)]||ID[i0]||ID[i0+1]||ID[i0+W]||ID[i0+W+1];
   if(!id)continue;
   let p=(Y*HW+X)*4;
   sh(regions[id],d[p],d[p+1],d[p+2],X,Y,k);
   if(a>.98){d[p]=NR;d[p+1]=NG;d[p+2]=NB}
   else{d[p]=d[p]*(1-a)+NR*a;d[p+1]=d[p+1]*(1-a)+NG*a;d[p+2]=d[p+2]*(1-a)+NB*a}
  }}
 g.putImageData(im,0,0);return o;
}
function compose(){
 let hv=hi&&hi.src===baseData,src,so;
 if(hv){src=recolorHi();so=1}else{src=canvas;so=2}
 let rx=0,ry=0,rw=src.width,rh=src.height;
 if(rect&&rect.src===baseData){let fx=src.width/W,fy=src.height/H;rx=Math.round(rect.x*fx);ry=Math.round(rect.y*fy);rw=Math.round(rect.w*fx);rh=Math.round(rect.h*fy)}
 let cw=Math.round(rw*so),ch=Math.round(rh*so),f=Math.max(.6,cw/1440),bar=Math.round(170*f);
 let c=document.createElement('canvas');c.width=cw;c.height=ch+bar;
 let g=c.getContext('2d');g.imageSmoothingQuality='high';
 g.filter=canvas.style.filter||'none';g.drawImage(src,rx,ry,rw,rh,0,0,cw,ch);g.filter='none';
 if(lightCol!=='transparent'){g.fillStyle=lightCol;g.fillRect(0,0,cw,ch)}
 g.fillStyle='#0B0B0F';g.fillRect(0,ch,cw,bar);g.fillStyle='#D4AF37';g.fillRect(0,ch,cw,Math.max(3,5*f));
 try{let lh=72*f,lw=LG.width?lh*LG.width/LG.height:300*f;g.drawImage(LG,24*f,ch+26*f,lw,lh)}catch(e){}
 g.textAlign='left';g.fillStyle='#94A3B8';g.font=(21*f)+'px system-ui,sans-serif';
 g.fillText('iDecor PRO',24*f,ch+118*f);g.fillText(new Date().toLocaleDateString(),24*f,ch+148*f);
 let u=usedRegions().slice(0,3);if(!u.length)u=[{code:selC[0],hex:selC[1],dec:selDec,nm:selC[2]}];
 u.forEach((r,i)=>{let y=ch+(24+i*46)*f,x=cw*0.42,z=36*f;
  g.fillStyle=r.hex;g.fillRect(x,y,z,z);g.strokeStyle='#fff';g.lineWidth=2*f;g.strokeRect(x,y,z,z);
  g.fillStyle='#F8FAFC';g.font='bold '+(22*f)+'px system-ui,sans-serif';
  g.fillText(r.code+'  '+r.hex+(r.dec!='flat'?'  ['+r.dec+']':'')+'  '+r.nm[LI[LANG]],x+48*f,y+27*f,cw-x-60*f)});
 return c;
}
function loadPhoto(img){
 isLive=false;stopCam();setSrc('b_gl');
 let o=document.createElement('canvas');o.width=W;o.height=H;let g=o.getContext('2d');
 g.fillStyle='#000';g.fillRect(0,0,W,H);
 let s=Math.min(W/img.width,H/img.height),dw=img.width*s,dh=img.height*s,dx=(W-dw)/2,dy=(H-dh)/2;
 g.drawImage(img,dx,dy,dw,dh);baseData=g.getImageData(0,0,W,H);
 let k=Math.max(1,Math.min(1.5,1/s)),hc=document.createElement('canvas');hc.width=Math.round(W*k);hc.height=Math.round(H*k);
 let hg=hc.getContext('2d');hg.fillStyle='#000';hg.fillRect(0,0,hc.width,hc.height);hg.imageSmoothingQuality='high';hg.drawImage(img,dx*k,dy*k,dw*k,dh*k);
 hi={c:hc,k:k,src:baseData};rect={x:Math.round(dx),y:Math.round(dy),w:Math.round(dw),h:Math.round(dh),src:baseData};
 clearAll();setMode(mode);toast(T('galOk'));
}
const _fz6=freezeCam;
freezeCam=function(){
 let pend=null;
 if(isLive&&v.readyState>=2){
  let vw=v.videoWidth||W,vh=v.videoHeight||H,sc=Math.max(W/vw,H/vh),k=Math.max(1,Math.min(1.5,1/sc)),hc=document.createElement('canvas');
  hc.width=Math.round(W*k);hc.height=Math.round(H*k);
  let dw=vw*sc*k,dh=vh*sc*k;hc.getContext('2d').drawImage(v,(hc.width-dw)/2,(hc.height-dh)/2,dw,dh);pend={c:hc,k:k};
 }
 _fz6();
 if(pend){hi={c:pend.c,k:pend.k,src:baseData};rect=null}
};
const _sd6=startDemo;startDemo=function(){hi=null;rect=null;_sd6()};
const _an6=analyze;
analyze=async function(){
 let r=await _an6();
 if(r&&rect&&rect.src===baseData&&cls&&clsSrc===baseData&&cls._fx!==1){
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(x<rect.x||x>=rect.x+rect.w||y<rect.y||y>=rect.y+rect.h)cls[y*W+x]=0}
  cls._fx=1;render();
 }
 return r;
};
