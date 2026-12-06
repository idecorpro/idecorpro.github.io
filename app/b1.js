S.hLive=["وجّه الدائرة نحو الجدار وعدّل الحساسية ثم اضغط للتلوين","Aim the ring at the wall, set sensitivity, then tap to paint","Visez le mur avec le cercle, réglez la sensibilité, puis touchez"];
let segData=null,segSrc=null,TOPH=0,_pv=null,_pvT=0;
function dd(d,i,r,g,b){let a=d[i]-r,c=d[i+1]-g,e=d[i+2]-b,y=(.299*a+.587*c+.114*e)*.45,u=-.1687*a-.3313*c+.5*e,w=.5*a-.4187*c-.0813*e;return y*y+u*u+w*w}
function floodG(d,w,h,sx,sy,tol){
 let t=tol*.8,A=t*t,B=t*t*.05,C=t*t*2.9,r0=0,g0=0,b0=0,n=0;
 for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){let x=sx+i,y=sy+j;if(x<0||y<0||x>=w||y>=h)continue;let k=(y*w+x)*4;r0+=d[k];g0+=d[k+1];b0+=d[k+2];n++}
 r0/=n;g0/=n;b0/=n;
 let s0=sy*w+sx,vis=new Uint8Array(w*h),stk=[s0],par=[s0],out=[];vis[s0]=1;
 while(stk.length){
  let p=stk.pop(),q=par.pop(),i=p*4,ds=dd(d,i,r0,g0,b0);
  if(!(ds<A||(ds<C&&dd(d,i,d[q*4],d[q*4+1],d[q*4+2])<B)))continue;
  out.push(p);let x=p%w,y=(p/w)|0;
  if(x>0&&!vis[p-1]){vis[p-1]=1;stk.push(p-1);par.push(p)}
  if(x<w-1&&!vis[p+1]){vis[p+1]=1;stk.push(p+1);par.push(p)}
  if(y>0&&!vis[p-w]){vis[p-w]=1;stk.push(p-w);par.push(p)}
  if(y<h-1&&!vis[p+w]){vis[p+w]=1;stk.push(p+w);par.push(p)}
 }
 return{px:out,lum:.299*r0+.587*g0+.114*b0};
}
function makeSeg(id){try{let a=document.createElement('canvas');a.width=W;a.height=H;a.getContext('2d').putImageData(id,0,0);let b=document.createElement('canvas');b.width=W;b.height=H;let g=b.getContext('2d',{willReadFrequently:true});g.filter='blur(3px)';g.drawImage(a,0,0);return g.getImageData(0,0,W,H)}catch(e){return id}}
function flood(sx,sy,tol){if(segSrc!==baseData){segData=makeSeg(baseData);segSrc=baseData}return floodG(segData.data,W,H,sx,sy,tol)}
function pickColor(x,ci){CUR=ci;selC=x;selCol=hex2rgb(x[1]);
 if(last&&regions[last.id]){Object.assign(regions[last.id],{r:selCol.r,g:selCol.g,b:selCol.b,code:x[0],hex:x[1],nm:x[2]});render()}
 buildSw();updCol()}
function setDec(d,b){selDec=d;$('decRow').querySelectorAll('.btn').forEach(x=>x.classList.remove('act'));b.classList.add('act');
 if(last&&regions[last.id]){regions[last.id].dec=d;render()}}
function updRet(){let r=$('ret');if(!isLive)_pv=null;
 if(isLive&&mode==='ar'){r.style.display='flex';r.style.left='50%';r.style.top=(TOPH+.45*(innerHeight-TOPH))+'px'}else r.style.display='none'}
function setMode(m){
 mode=m;['ar','pk','cl'].forEach(k=>{$('b_'+k).classList.toggle('act',k==m);$('p_'+k).classList.toggle('act',k==m)});
 $('hint').textContent=T((isLive&&m!=='cl')?'hLive':m=='ar'?'hAr':m=='pk'?'hPk':'hCl');updRet();
}
const _sd=startDemo;startDemo=function(){_sd();setMode(mode)};
const pvC=document.createElement('canvas'),pvG=pvC.getContext('2d',{willReadFrequently:true}),pvO=document.createElement('canvas'),pvOG=pvO.getContext('2d');
function livePreview(){
 let w=96,h=Math.round(w*H/W);
 if(pvC.width!==w||pvC.height!==h){pvC.width=pvO.width=w;pvC.height=pvO.height=h}
 pvG.drawImage(canvas,0,0,w,h);
 let id=pvG.getImageData(0,0,w,h),f=floodG(id.data,w,h,w>>1,Math.round(h*.45),+$('tol').value);
 let o=pvOG.createImageData(w,h),q=o.data;
 for(let k=0;k<f.px.length;k++){let i=f.px[k]*4;q[i]=0;q[i+1]=245;q[i+2]=212;q[i+3]=105}
 pvOG.putImageData(o,0,0);_pv=pvO;
}
function loopCam(t){
 if(!isLive)return;
 if(v.readyState>=2){drawVideo();if(!_pv||t-_pvT>250){_pvT=t;livePreview()}if(_pv)ctx.drawImage(_pv,0,0,W,H)}
 requestAnimationFrame(loopCam);
}
function layout(){
 let t=$('top').offsetHeight;TOPH=t;
 [canvas,$('lOv')].forEach(e=>{e.style.top=t+'px';e.style.height=(innerHeight-t)+'px'});
 let nh=Math.round(W*(innerHeight-t)/innerWidth);
 if(nh!==H){H=nh;canvas.width=W;canvas.height=H;mask=new Uint8Array(W*H);segSrc=null}
 $('hint').style.top=(t+8)+'px';$('bs').style.top=(t+66)+'px';$('ba').style.top=Math.round(innerHeight*.45)+'px';
}
function init2(){
 let st=document.createElement('style');
 st.textContent='#hint{z-index:60;font-size:13px;font-weight:700;padding:6px 14px;background:#000e;border:1.5px solid #FFD700;color:#fff;max-width:92vw;white-space:normal;text-align:center}#bs,#ba{z-index:45}.lt{position:relative;height:46px}.lt.act::after{content:"✓";position:absolute;top:3px;right:5px;background:#3B9CFF;color:#fff;border-radius:50%;width:16px;height:16px;font-size:11px;line-height:16px;text-align:center}';
 document.head.appendChild(st);
 $('logoImg').src=LOGO;canvas.addEventListener('click',onTap);
 buildSw();applyLang();
 setTimeout(()=>{layout();startDemo()},60);
}
window.onload=init2;
