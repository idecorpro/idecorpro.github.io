function startDemo(){
 isLive=false;stopCam();setSrc('b_rm');
 let o=document.createElement('canvas');o.width=W;o.height=H;let g=o.getContext('2d'),wh=Math.round(H*.76);
 let gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#BDBBB5');gr.addColorStop(.5,'#D4D2CB');gr.addColorStop(1,'#C2C0BA');
 g.fillStyle=gr;g.fillRect(0,0,W,wh);g.fillStyle='#7A5A3A';g.fillRect(0,wh,W,H-wh);
 g.fillStyle='#EDE9DF';g.fillRect(40,H*.12,150,H*.3);g.fillStyle='#9ED0F0';g.fillRect(52,H*.12+12,126,H*.3-24);g.fillStyle='#EDE9DF';g.fillRect(113,H*.12+12,4,H*.3-24);
 g.fillStyle='#3E4A5A';g.fillRect(230,H*.52,230,130);g.fillRect(230,H*.52-30,230,40);g.fillStyle='#2D3643';g.fillRect(215,H*.52+10,28,120);g.fillRect(447,H*.52+10,28,120);
 baseData=g.getImageData(0,0,W,H);clearAll();
}
function startCam(){
 setSrc('b_cm');
 navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false}).then(s=>{v.srcObject=s;v.play();isLive=true;requestAnimationFrame(loopCam);setMode(mode)}).catch(e=>{toast(T('camErr')+e);startDemo()});
}
function stopCam(){if(v.srcObject){v.srcObject.getTracks().forEach(t=>t.stop());v.srcObject=null}}
function drawVideo(){let vw=v.videoWidth||W,vh=v.videoHeight||H,s=Math.max(W/vw,H/vh),dw=vw*s,dh=vh*s;ctx.drawImage(v,(W-dw)/2,(H-dh)/2,dw,dh)}
function loopCam(){if(!isLive)return;if(v.readyState>=2)drawVideo();requestAnimationFrame(loopCam)}
function freezeCam(){if(!isLive)return;drawVideo();baseData=ctx.getImageData(0,0,W,H);isLive=false;stopCam();setSrc('b_fz');clearAll();setMode(mode)}
function flood(sx,sy,tol){
 let d=baseData.data,r0=0,g0=0,b0=0,n=0;
 for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){let x=sx+i,y=sy+j;if(x<0||y<0||x>=W||y>=H)continue;let k=(y*W+x)*4;r0+=d[k];g0+=d[k+1];b0+=d[k+2];n++}
 r0/=n;g0/=n;b0/=n;let vis=new Uint8Array(W*H),stk=[sy*W+sx],out=[];vis[sy*W+sx]=1;
 while(stk.length){let p=stk.pop(),i=p*4;
  if(Math.abs(d[i]-r0)>tol||Math.abs(d[i+1]-g0)>tol||Math.abs(d[i+2]-b0)>tol)continue;
  out.push(p);let x=p%W,y=(p/W)|0;
  if(x>0&&!vis[p-1]){vis[p-1]=1;stk.push(p-1)}if(x<W-1&&!vis[p+1]){vis[p+1]=1;stk.push(p+1)}
  if(y>0&&!vis[p-W]){vis[p-W]=1;stk.push(p-W)}if(y<H-1&&!vis[p+W]){vis[p+W]=1;stk.push(p+W)}}
 return{px:out,lum:0.299*r0+0.587*g0+0.114*b0};
}
