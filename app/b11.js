const OVS={fs:'precision mediump float;varying vec2 vUv;uniform sampler2D uO;void main(){gl_FragColor=texture2D(uO,vUv);}'};
function ovInit(){
 let gl=LV.gl;if(LV.sp)return;
 LV.mp=gl.getParameter(gl.CURRENT_PROGRAM);
 let mk=(t,s)=>{let o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 let sp=gl.createProgram();
 gl.attachShader(sp,mk(gl.VERTEX_SHADER,LVS.vs));gl.attachShader(sp,mk(gl.FRAGMENT_SHADER,OVS.fs));
 gl.bindAttribLocation(sp,0,'p');gl.linkProgram(sp);
 if(!gl.getProgramParameter(sp,gl.LINK_STATUS))return;
 gl.activeTexture(gl.TEXTURE2);
 let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 LV.to=t;LV.su=gl.getUniformLocation(sp,'uO');LV.sp=sp;LV.oc=document.createElement('canvas');LV.ok='';
}
function ovRender(){
 let c=LV.oc,w=LV.c.width,h=LV.c.height;if(!w||!h)return;
 c.width=w;c.height=h;
 let g=c.getContext('2d'),f=w/1080,bar=150*f;
 let gr=g.createLinearGradient(0,h-bar*1.4,0,h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.7)');
 g.fillStyle=gr;g.fillRect(0,h-bar*1.4,w,bar*1.4);
 try{let lh=64*f,lw=LG.width?lh*LG.width/LG.height:250*f;g.drawImage(LG,28*f,h-bar+8*f,lw,lh)}catch(e){}
 g.fillStyle='#FFFFFF';g.textAlign='left';g.font='600 '+(24*f)+'px system-ui,sans-serif';
 g.fillText('iDecor PRO',28*f,h-24*f);
 g.fillStyle=selC[1];g.fillRect(w-300*f,h-bar+14*f,34*f,34*f);
 g.strokeStyle='#FFFFFF';g.lineWidth=2*f;g.strokeRect(w-300*f,h-bar+14*f,34*f,34*f);
 g.fillStyle='#FFFFFF';g.font='bold '+(22*f)+'px system-ui,sans-serif';g.fillText(selC[0]+'  '+selC[1],w-258*f,h-bar+39*f,230*f);
 g.fillStyle='#E2E8F0';g.font=(20*f)+'px system-ui,sans-serif';g.fillText(selC[2][LI[LANG]],w-258*f,h-bar+68*f,230*f);
 let gl=LV.gl;gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,LV.to);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 LV.ok=w+'x'+h+'|'+selC[0]+'|'+LANG;
}
const _ld=lvDraw;
lvDraw=function(){
 _ld();
 let gl=LV.gl;ovInit();if(!LV.sp)return;
 if(LV.ok!==LV.c.width+'x'+LV.c.height+'|'+selC[0]+'|'+LANG)ovRender();
 gl.useProgram(LV.sp);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,LV.to);gl.uniform1i(LV.su,2);
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 gl.disable(gl.BLEND);gl.useProgram(LV.mp);
};
function sdv(dv,o,v,val){if(v){dv.setUint32(o,Math.floor(val/4294967296));dv.setUint32(o+4,val>>>0)}else dv.setUint32(o,val>>>0)}
function fixMp4(u,ms){
 let dv=new DataView(u.buffer,u.byteOffset,u.byteLength),n=u.length;
 const T=p=>String.fromCharCode(u[p+4],u[p+5],u[p+6],u[p+7]);
 const list=(s,e)=>{let r=[],p=s;while(p+8<=e){let sz=dv.getUint32(p),h=8;if(sz===1){sz=dv.getUint32(p+8)*4294967296+dv.getUint32(p+12);h=16}else if(sz===0)sz=e-p;if(sz<8||p+sz>e)break;r.push({t:T(p),s:p+h,e:p+sz});p+=sz}return r};
 const get=(a,t)=>a.find(b=>b.t===t);
 let moov=get(list(0,n),'moov');if(!moov)return false;
 let mo=list(moov.s,moov.e),mv=get(mo,'mvhd');if(!mv)return false;
 let v=u[mv.s],ts=dv.getUint32(mv.s+(v?20:12)),dur=Math.round(ms/1000*ts);
 sdv(dv,mv.s+(v?24:16),v,dur);
 mo.filter(b=>b.t==='trak').forEach(tk=>{
  let tr=list(tk.s,tk.e),th=get(tr,'tkhd');
  if(th){let tv=u[th.s];sdv(dv,th.s+(tv?28:20),tv,dur)}
  let ed=get(tr,'edts');
  if(ed){let el=get(list(ed.s,ed.e),'elst');if(el&&dv.getUint32(el.s+4)>=1)sdv(dv,el.s+8,u[el.s],dur)}
  let md=get(tr,'mdia');
  if(md){let mh=get(list(md.s,md.e),'mdhd');if(mh){let hv=u[mh.s],t2=dv.getUint32(mh.s+(hv?20:12));sdv(dv,mh.s+(hv?24:16),hv,Math.round(ms/1000*t2))}}
 });
 let mx=get(mo,'mvex');
 if(mx){let me=get(list(mx.s,mx.e),'mehd');if(me)sdv(dv,me.s+4,u[me.s],dur)}
 return true;
}
const _rs=recStop;recStop=function(){if(REC.mr&&!REC.t1)REC.t1=Date.now();_rs()};
const _rst=recStart;recStart=function(){REC.t1=0;_rst()};
recDone=function(){
 REC.mr=null;let bt=$('recB');if(bt)bt.textContent='⏺';
 let mt=REC.mt||'video/webm',ext=mt.indexOf('mp4')>=0?'mp4':'webm',ms=Math.max(500,(REC.t1||Date.now())-REC.t0);
 let name='iDecor_'+new Date().toISOString().replace(/[-:T]/g,'').slice(0,14)+'.'+ext,blob=new Blob(REC.ch,{type:mt});
 const out=b=>{
  let fr=new FileReader();
  fr.onload=()=>{
   let d=String(fr.result),b64=d.slice(d.indexOf(',')+1);
   try{
    if(window.AndroidBridge&&AndroidBridge.saveVideo){let r=''+AndroidBridge.saveVideo(b64,name);toast(r.indexOf('ok')==0?T('lvSaved'):T('lvErr')+r);return}
   }catch(e){toast(T('lvErr')+e);return}
   let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();
  };
  fr.readAsDataURL(b);
 };
 if(ext==='mp4'&&blob.arrayBuffer){blob.arrayBuffer().then(ab=>{let u=new Uint8Array(ab);try{fixMp4(u,ms)}catch(e){}out(new Blob([u],{type:mt}))})}
 else out(blob);
};
