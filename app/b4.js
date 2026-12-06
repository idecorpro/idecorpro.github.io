function floodG(d,w,h,sx,sy,tol,cl,cc){
 let t=tol*.8,A=t*t,B=t*t*.05,C=t*t*2.9,A2=t*t*2.6,r0=0,g0=0,b0=0,n=0;
 for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){let x=sx+i,y=sy+j;if(x<0||y<0||x>=w||y>=h)continue;let k=(y*w+x)*4;r0+=d[k];g0+=d[k+1];b0+=d[k+2];n++}
 r0/=n;g0/=n;b0/=n;
 let s0=sy*w+sx,vis=new Uint8Array(w*h),stk=[s0],par=[s0],out=[];vis[s0]=1;
 while(stk.length){
  let p=stk.pop(),q=par.pop(),i=p*4,ds=dd(d,i,r0,g0,b0);
  if(cl){if(cl[p]!==cc||ds>=A2)continue}
  else if(!(ds<A||(ds<C&&dd(d,i,d[q*4],d[q*4+1],d[q*4+2])<B)))continue;
  out.push(p);let x=p%w,y=(p/w)|0;
  if(x>0&&!vis[p-1]){vis[p-1]=1;stk.push(p-1);par.push(p)}
  if(x<w-1&&!vis[p+1]){vis[p+1]=1;stk.push(p+1);par.push(p)}
  if(y>0&&!vis[p-w]){vis[p-w]=1;stk.push(p-w);par.push(p)}
  if(y<h-1&&!vis[p+w]){vis[p+w]=1;stk.push(p+w);par.push(p)}
 }
 return{px:out,lum:.299*r0+.587*g0+.114*b0};
}
function flood(sx,sy,tol){
 if(segSrc!==baseData){segData=makeSeg(baseData);segSrc=baseData}
 let cl=null,cc=0;
 if(cls&&clsSrc===baseData){let c=cls[sy*W+sx];if(c===1||c===7){cl=cls;cc=c}}
 return floodG(segData.data,W,H,sx,sy,tol,cl,cc);
}
const _r0=render,OVC=[null,[0,200,90],[40,120,255],[255,140,0],[255,40,40],[140,220,40],null,[200,90,255]];
render=function(){
 _r0();
 if(cls&&clsSrc===baseData&&Date.now()<_clsUntil&&!showBefore){
  let o=ctx.getImageData(0,0,W,H),d=o.data;
  for(let i=0;i<W*H;i++){let c=OVC[cls[i]];if(c){let p=i*4;d[p]=d[p]*.55+c[0]*.45;d[p+1]=d[p+1]*.55+c[1]*.45;d[p+2]=d[p+2]*.55+c[2]*.45}}
  ctx.putImageData(o,0,0);
 }
};
function showCls(){_clsUntil=Date.now()+3500;render();setTimeout(render,3600)}
async function autoPaint(){
 if(!await analyze())return;
 let n=0,sum=0,b=baseData.data;
 for(let i=0;i<W*H;i++)if(cls[i]===1){n++;let p=i*4;sum+=.299*b[p]+.587*b[p+1]+.114*b[p+2]}
 if(!n){toast(T('anNone'));return}
 if(regions.length>=255){regions=[null];mask.fill(0)}
 regions.push({r:selCol.r,g:selCol.g,b:selCol.b,dec:selDec,sl:Math.max(sum/n,30),code:selC[0],hex:selC[1],nm:selC[2]});
 let id=regions.length-1;
 for(let i=0;i<W*H;i++)if(cls[i]===1)mask[i]=id;
 last={x:0,y:0,id:id,auto:1};_clsUntil=0;render();
}
function retol(){
 $('tolV').textContent=$('tol').value;if(!last||last.auto)return;clearTimeout(_rt);
 _rt=setTimeout(()=>{let L=last;if(!L)return;for(let i=0;i<mask.length;i++)if(mask[i]===L.id)mask[i]=0;paintAt(L.x,L.y,L.id)},50);
}
function layout(){
 let t=$('top').offsetHeight;TOPH=t;
 [canvas,$('lOv')].forEach(e=>{e.style.top=t+'px';e.style.height=(innerHeight-t)+'px'});
 H=Math.round(W*(innerHeight-t)/innerWidth);canvas.width=W;canvas.height=H;mask=new Uint8Array(W*H);segSrc=null;cls=null;
 $('hint').style.top=(t+8)+'px';$('bs').style.top=(t+66)+'px';$('ba').style.top=Math.round(innerHeight*.45)+'px';
 let b=$('aiB');if(b)b.style.top=Math.round(innerHeight*.45+68)+'px';
}
function startCam(){
 setSrc('b_cm');
 navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false})
 .then(s=>{v.srcObject=s;v.play();isLive=true;requestAnimationFrame(loopCam);setMode(mode)})
 .catch(e=>{toast(T('camErr')+e);startDemo()});
}
function mkAN(){
 let b=document.createElement('button');b.className='btn';b.id='b_an';b.dataset.i='🧠';b.dataset.k='anBtn';b.onclick=autoPaint;
 b.textContent='🧠 '+T('anBtn');$('decRow').prepend(b);
}
const _i3=window.onload;window.onload=function(){try{_i3()}catch(e){(window.__iErr=window.__iErr||[]).push('_i3:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};mkAN()};
