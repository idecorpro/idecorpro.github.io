Object.assign(S,{
lvBtn:["فيديو مباشر","Live video","Vidéo live"],
lvOn:["وجّه الدائرة نحو الجدار واختر لوناً ثم اضغط ⏺ للتسجيل","Aim the ring at a wall, pick a colour, then tap ⏺ to record","Visez un mur, choisissez une couleur, puis ⏺ pour filmer"],
lvNoGL:["الرسوميات WebGL غير متاحة على هذا الهاتف","WebGL is not available on this phone","WebGL indisponible sur ce téléphone"],
lvSaved:["✅ حُفظ الفيديو في المعرض (Movies/iDecor)","✅ Video saved to gallery (Movies/iDecor)","✅ Vidéo enregistrée (Movies/iDecor)"],
lvErr:["تعذر التسجيل: ","Recording failed: ","Échec de l'enregistrement : "]});
const L22=new Float32Array(256);
for(let i=0;i<256;i++)L22[i]=Math.pow(i/255,2.2);
let LV={on:0,c:null,gl:null,u:null,tv:null,tm:null,mc:null,mg:null,m:null,ri:0,t:0,sized:0,uS:[1,1],oldHL:null};
let REC={mr:null,ch:[],mt:'',t0:0,tm:null},_tp=[0,0,0,0],_ts='';
const LVS={
vs:'attribute vec2 p;varying vec2 vUv;void main(){vUv=(p+1.)*.5;gl_Position=vec4(p,0.,1.);}',
fs:'precision mediump float;varying vec2 vUv;uniform sampler2D uV,uM;uniform vec2 uS;uniform vec3 uP;uniform float uRi,uBr;uniform vec4 uT;void main(){vec2 uv=(vUv-.5)*uS+.5;vec3 c=texture2D(uV,uv).rgb;float m=texture2D(uM,vUv).r;vec3 l=pow(c,vec3(2.2));float Y=dot(l,vec3(.2126,.7152,.0722));float s=clamp(Y*uRi,.12,3.);vec3 q=uP*s;vec3 h=.8+.2*(1.-exp((.8-q)*5.));q=mix(q,h,step(vec3(.8),q));vec3 o=mix(c,pow(q,vec3(.4545)),m);o*=uBr;o=mix(o,uT.rgb,uT.a);gl_FragColor=vec4(o,1.);}'};
function lvInit(){
 if(LV.gl)return true;
 let c=document.createElement('canvas');c.style.cssText='position:fixed;left:0;width:100vw;z-index:6;display:none;background:#000';
 c.style.top=canvas.style.top;c.style.height=canvas.style.height;
 document.body.insertBefore(c,$('lOv'));
 let gl=c.getContext('webgl',{preserveDrawingBuffer:true,alpha:false})||c.getContext('experimental-webgl',{preserveDrawingBuffer:true,alpha:false});
 if(!gl){c.remove();return false}
 let mk=(t,s)=>{let o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 let pr=gl.createProgram();
 gl.attachShader(pr,mk(gl.VERTEX_SHADER,LVS.vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,LVS.fs));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){c.remove();return false}
 gl.useProgram(pr);
 let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 let pl=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
 let tx=()=>{let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
 gl.activeTexture(gl.TEXTURE0);LV.tv=tx();
 gl.activeTexture(gl.TEXTURE1);LV.tm=tx();
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
 let u={};['uV','uM','uS','uP','uRi','uBr','uT'].forEach(n=>u[n]=gl.getUniformLocation(pr,n));
 gl.uniform1i(u.uV,0);gl.uniform1i(u.uM,1);
 LV.c=c;LV.gl=gl;LV.u=u;
 LV.mc=document.createElement('canvas');LV.mg=LV.mc.getContext('2d',{willReadFrequently:true});
 return true;
}
function lvTint(){
 if(lightCol!==_ts){_ts=lightCol;let m=/rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/.exec(lightCol);_tp=m?[m[1]/255,m[2]/255,m[3]/255,+m[4]]:[0,0,0,0]}
 return _tp;
}
function lvMask(){
 let vw=v.videoWidth,vh=v.videoHeight;if(!vw)return;
 let mw=192,mh=Math.round(mw*LV.c.height/LV.c.width);
 if(LV.mc.width!==mw||LV.mc.height!==mh){LV.mc.width=mw;LV.mc.height=mh;LV.m=new Uint8Array(mw*mh)}
 let sc=Math.max(mw/vw,mh/vh),sw=mw/sc,shh=mh/sc;
 LV.mg.drawImage(v,(vw-sw)/2,(vh-shh)/2,sw,shh,0,0,mw,mh);
 let id=LV.mg.getImageData(0,0,mw,mh),d=id.data,f=floodG(d,mw,mh,mw>>1,Math.round(mh*.45),+$('tol').value);
 let nm=new Uint8Array(mw*mh),sl=0,n=f.px.length;
 for(let k=0;k<n;k++){let p=f.px[k];nm[p]=255;let q=p*4;sl+=Math.log(.2126*L22[d[q]]+.7152*L22[d[q+1]]+.0722*L22[d[q+2]]+.002)}
 for(let i=0;i<nm.length;i++)LV.m[i]=(LV.m[i]*.5+nm[i]*.5)|0;
 if(n>20){let r=1/Math.max(.003,Math.exp(sl/n)-.002);LV.ri=LV.ri?LV.ri*.7+r*.3:r}
 let gl=LV.gl;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,LV.tm);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,mw,mh,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,LV.m);
 LV.uS=[sw/vw,shh/vh];
}
function lvDraw(){
 let gl=LV.gl,u=LV.u,tp=lvTint(),bs=$('bs').querySelector('input');
 gl.viewport(0,0,LV.c.width,LV.c.height);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,LV.tv);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,v);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,LV.tm);
 gl.uniform2f(u.uS,LV.uS[0],LV.uS[1]);
 gl.uniform3f(u.uP,Math.pow(selCol.r/255,2.2),Math.pow(selCol.g/255,2.2),Math.pow(selCol.b/255,2.2));
 gl.uniform1f(u.uRi,LV.ri||1);
 gl.uniform1f(u.uBr,(+bs.value||100)/100);
 gl.uniform4f(u.uT,tp[0],tp[1],tp[2],tp[3]);
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
}
function lvLoop(t){
 if(!LV.on)return;
 if(v.readyState>=2&&v.videoWidth){
  if(!LV.sized){let w=Math.min(1080,Math.min(v.videoWidth,v.videoHeight))&~1,h=Math.round(w*H/W)&~1;LV.c.width=w;LV.c.height=h;LV.sized=1;LV.t=0}
  if(t-LV.t>110){LV.t=t;lvMask()}
  lvDraw();
 }
 requestAnimationFrame(lvLoop);
}
function lvStart(){
 if(!lvInit()){toast(T('lvNoGL'));return}
 LV.on=1;LV.t=0;LV.ri=0;LV.sized=0;
 LV.oldHL=S.hLive;S.hLive=S.lvOn;
 LV.c.style.display='block';$('lOv').style.display='none';$('recB').style.display='block';
 if(!isLive)startCam();else setMode(mode);
 requestAnimationFrame(lvLoop);
}
function lvStop(){
 if(!LV.on)return;
 if(REC.mr)recStop();
 LV.on=0;LV.c.style.display='none';$('lOv').style.display='';$('recB').style.display='none';
 if(LV.oldHL){S.hLive=LV.oldHL;LV.oldHL=null}
 setMode(mode);
}
function lvToggle(){if(LV.on)lvStop();else lvStart()}
function recStart(){
 try{
  let st=LV.c.captureStream(30);
  let mt=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||'';
  REC.ch=[];REC.mt=mt;
  let mr=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:3000000}:{videoBitsPerSecond:3000000});
  mr.ondataavailable=e=>{if(e.data&&e.data.size)REC.ch.push(e.data)};
  mr.onstop=recDone;mr.start(1000);REC.mr=mr;REC.t0=Date.now();
  $('recB').textContent='⏹0';
  REC.tm=setInterval(()=>{let s=Math.floor((Date.now()-REC.t0)/1000);$('recB').textContent='⏹'+s;if(s>=25)recStop()},500);
 }catch(e){toast(T('lvErr')+e)}
}
function recStop(){
 clearInterval(REC.tm);
 if(REC.mr){try{REC.mr.stop()}catch(e){}}
}
function recDone(){
 REC.mr=null;let b=$('recB');if(b)b.textContent='⏺';
 let mt=REC.mt||'video/webm',blob=new Blob(REC.ch,{type:mt}),ext=mt.indexOf('mp4')>=0?'mp4':'webm';
 let name='iDecor_'+new Date().toISOString().replace(/[-:T]/g,'').slice(0,14)+'.'+ext;
 let fr=new FileReader();
 fr.onload=()=>{
  let d=String(fr.result),b64=d.slice(d.indexOf(',')+1);
  try{
   if(window.AndroidBridge&&AndroidBridge.saveVideo){
    let r=''+AndroidBridge.saveVideo(b64,name);
    toast(r.indexOf('ok')==0?T('lvSaved'):T('lvErr')+r);return}
  }catch(e){toast(T('lvErr')+e);return}
  let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();
 };
 fr.readAsDataURL(blob);
}
loopCam=function(t){
 if(!isLive)return;
 if(!LV.on&&v.readyState>=2){drawVideo();if(!_pv||t-_pvT>250){_pvT=t;livePreview()}if(_pv)ctx.drawImage(_pv,0,0,W,H)}
 requestAnimationFrame(loopCam);
};
const _sdL=startDemo;startDemo=function(){lvStop();_sdL()};
const _fzL=freezeCam;freezeCam=function(){lvStop();_fzL()};
const _lpL=loadPhoto;loadPhoto=function(i){lvStop();_lpL(i)};
function mkLV(){
 let b=document.createElement('button');b.id='recB';b.textContent='⏺';
 b.style.cssText='position:fixed;right:8px;z-index:45;width:56px;height:56px;border-radius:50%;background:#B00020;border:2px solid #fff;color:#fff;font-size:18px;font-weight:800;display:none';
 b.style.top=Math.round(innerHeight*.45+68)+'px';
 b.onclick=()=>{if(REC.mr)recStop();else recStart()};
 document.body.appendChild(b);
 let t=document.createElement('button');t.className='btn';t.id='b_lv';t.dataset.i='🎥';t.dataset.k='lvBtn';
 t.textContent='🎥 '+T('lvBtn');t.onclick=lvToggle;$('decRow').prepend(t);
}
const _i10=window.onload;window.onload=function(){try{_i10()}catch(e){(window.__iErr=window.__iErr||[]).push('_i10:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};mkLV()};
