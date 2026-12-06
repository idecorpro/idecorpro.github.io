Object.assign(S,{smooth:["نعومة الدهان","Paint smoothness","Lissage de la peinture"]});
let SM=.35,LB=null,lbSrc=null;
const EXPT=new Float32Array(1024);
for(let i=0;i<1024;i++)EXPT[i]=Math.exp(-(i*64)/648);
function ensureLB(){
 if(lbSrc===baseData&&LB)return;
 let a=document.createElement('canvas');a.width=W;a.height=H;a.getContext('2d').putImageData(baseData,0,0);
 let b=document.createElement('canvas');b.width=W;b.height=H;
 let g=b.getContext('2d',{willReadFrequently:true});g.filter='blur(5px)';g.drawImage(a,0,0);
 let d=g.getImageData(0,0,W,H).data;LB=new Float32Array(W*H);
 for(let i=0,N=W*H;i<N;i++){let p=i*4;LB[i]=.2126*S2L[d[p]]+.7152*S2L[d[p+1]]+.0722*S2L[d[p+2]]}
 lbSrc=baseData;
}
function sh(g,R,G,B,x,y,k,Yb){
 let Y=.2126*S2L[R]+.7152*S2L[G]+.0722*S2L[B],s;
 if(SM>0&&Yb>0)s=Math.pow(Math.max(Y,.002)*g.ri,1-SM)*Math.pow(Math.max(Yb,.002)*g.ri,SM);
 else s=Y*g.ri;
 s=s<.12?.12:(s>3?3:s);
 if(g.dec!=='flat')s*=dec2(x,y,g.dec,k);
 let u=g.pl[0]*s,v=g.pl[1]*s,w=g.pl[2]*s;
 if(u>.8)u=.8+.2*(1-Math.exp((.8-u)*5));
 if(v>.8)v=.8+.2*(1-Math.exp((.8-v)*5));
 if(w>.8)w=.8+.2*(1-Math.exp((.8-w)*5));
 NR=L2S[(u*4095)|0];NG=L2S[(v*4095)|0];NB=L2S[(w*4095)|0];
}
function renderBase(){
 if(!baseData)return;
 if(showBefore){ctx.putImageData(baseData,0,0);return}
 prepRegions();ensureLB();
 let AL=buildAlpha(),A=AL.A,ID=AL.ID,out=ctx.createImageData(W,H),s=baseData.data,t=out.data;
 for(let i=0,N=W*H;i<N;i++){
  let p=i*4,a=A[i];
  if(!a){t[p]=s[p];t[p+1]=s[p+1];t[p+2]=s[p+2];t[p+3]=255;continue}
  sh(regions[ID[i]],s[p],s[p+1],s[p+2],i%W,(i/W)|0,1,LB[i]);
  if(a===255){t[p]=NR;t[p+1]=NG;t[p+2]=NB}
  else{let w=a/255;t[p]=s[p]*(1-w)+NR*w;t[p+1]=s[p+1]*(1-w)+NG*w;t[p+2]=s[p+2]*(1-w)+NB*w}
  t[p+3]=255}
 ctx.putImageData(out,0,0);
}
function recolorHi(){
 let base=hi.c,R=hi.R,HW=base.width,HH=base.height,kx=HW/R.w;
 let o=document.createElement('canvas');o.width=HW;o.height=HH;
 let g=o.getContext('2d',{willReadFrequently:true});g.drawImage(base,0,0);
 let im=g.getImageData(0,0,HW,HH),d=im.data;
 prepRegions();ensureLB();
 let AL=buildAlpha(),A=AL.A,ID=AL.ID,sd=baseData.data;
 const gw=(i,w,r,gg,b)=>{let q=i*4,dr=r-sd[q],dg=gg-sd[q+1],db=b-sd[q+2];return w*EXPT[Math.min(1023,((dr*dr+dg*dg+db*db)/3)>>6)]};
 for(let Y=0;Y<HH;Y++){
  let fy=R.y+(Y+.5)*R.h/HH-.5,y0=Math.floor(fy),wy=fy-y0;
  if(y0<0){y0=0;wy=0}else if(y0>=H-1){y0=H-2;wy=1}
  for(let X=0;X<HW;X++){
   let fx=R.x+(X+.5)*R.w/HW-.5,x0=Math.floor(fx),wx=fx-x0;
   if(x0<0){x0=0;wx=0}else if(x0>=W-1){x0=W-2;wx=1}
   let i0=y0*W+x0,i1=i0+1,i2=i0+W,i3=i2+1,a0=A[i0],a1=A[i1],a2=A[i2],a3=A[i3],p=(Y*HW+X)*4,a,id;
   if(a0===a1&&a1===a2&&a2===a3){
    if(!a0)continue;
    a=a0/255;id=ID[i0]||ID[i1]||ID[i2]||ID[i3];
   }else{
    let r=d[p],gg=d[p+1],b=d[p+2];
    let e0=gw(i0,(1-wx)*(1-wy),r,gg,b),e1=gw(i1,wx*(1-wy),r,gg,b),e2=gw(i2,(1-wx)*wy,r,gg,b),e3=gw(i3,wx*wy,r,gg,b),sw=e0+e1+e2+e3;
    if(sw<1e-4){e0=(1-wx)*(1-wy);e1=wx*(1-wy);e2=(1-wx)*wy;e3=wx*wy;sw=1}
    a=(e0*a0+e1*a1+e2*a2+e3*a3)/(sw*255);
    let bw=-1;id=0;
    if(ID[i0]&&e0>bw){bw=e0;id=ID[i0]}
    if(ID[i1]&&e1>bw){bw=e1;id=ID[i1]}
    if(ID[i2]&&e2>bw){bw=e2;id=ID[i2]}
    if(ID[i3]&&e3>bw){bw=e3;id=ID[i3]}
   }
   if(a<.02||!id)continue;
   let yb=(LB[i0]*(1-wx)+LB[i1]*wx)*(1-wy)+(LB[i2]*(1-wx)+LB[i3]*wx)*wy;
   sh(regions[id],d[p],d[p+1],d[p+2],X,Y,kx,yb);
   if(a>.98){d[p]=NR;d[p+1]=NG;d[p+2]=NB}
   else{d[p]=d[p]*(1-a)+NR*a;d[p+1]=d[p+1]*(1-a)+NG*a;d[p+2]=d[p+2]*(1-a)+NB*a}
  }}
 g.putImageData(im,0,0);return o;
}
function compose(){
 let hv=hi&&hi.src===baseData,src,so=1,rx=0,ry=0,rw,rh;
 if(hv){src=recolorHi();rw=src.width;rh=src.height}
 else{src=canvas;so=2;rw=src.width;rh=src.height;if(rect&&rect.src===baseData){rx=rect.x;ry=rect.y;rw=rect.w;rh=rect.h}}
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
 let cap=Math.min(1,3000/Math.max(img.width,img.height)),HW=Math.round(img.width*cap),HH=Math.round(img.height*cap);
 let hc=document.createElement('canvas');hc.width=HW;hc.height=HH;
 let hg=hc.getContext('2d');hg.imageSmoothingQuality='high';hg.drawImage(img,0,0,HW,HH);
 rect={x:Math.round(dx),y:Math.round(dy),w:Math.round(dw),h:Math.round(dh),src:baseData};
 hi={c:hc,R:{x:dx,y:dy,w:dw,h:dh},src:baseData};
 clearAll();setMode(mode);toast(T('galOk'));
}
freezeCam=function(){
 if(!isLive)return;
 let pend=null;
 if(v.readyState>=2){
  let vw=v.videoWidth||W,vh=v.videoHeight||H,sc=Math.max(W/vw,H/vh),sw=W/sc,shh=H/sc;
  let cap=Math.min(1,3000/Math.max(sw,shh)),hc=document.createElement('canvas');
  hc.width=Math.round(sw*cap);hc.height=Math.round(shh*cap);
  hc.getContext('2d').drawImage(v,(vw-sw)/2,(vh-shh)/2,sw,shh,0,0,hc.width,hc.height);pend=hc;
 }
 drawVideo();baseData=ctx.getImageData(0,0,W,H);
 isLive=false;stopCam();setSrc('b_fz');clearAll();setMode(mode);
 if(pend){hi={c:pend,R:{x:0,y:0,w:W,h:H},src:baseData};rect=null}
};
function mkSM(){
 let d=document.createElement('div');d.style.cssText='display:flex;align-items:center;gap:8px;margin-top:4px;font-size:11px';
 d.innerHTML='<span></span><input type="range" min="0" max="100" value="35" style="flex:1;accent-color:#FFD700">';
 d.firstChild.dataset.k='smooth';d.firstChild.textContent=T('smooth');
 d.querySelector('input').oninput=e=>{SM=e.target.value/100;render()};
 $('p_ar').appendChild(d);
}
const _i8=window.onload;window.onload=function(){try{_i8()}catch(e){(window.__iErr=window.__iErr||[]).push('_i8:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};mkSM()};
try{localStorage.removeItem('gkey');localStorage.removeItem('gmodel')}catch(e){}
