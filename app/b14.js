Object.assign(S,{sat:["التشبّع","Saturation","Saturation"]});
let SAT=1,FACING='environment';
function satCol(c){
 let Y=.299*c.r+.587*c.g+.114*c.b,f=v=>Math.max(0,Math.min(255,Y+(v-Y)*SAT));
 return{r:f(c.r),g:f(c.g),b:f(c.b)};
}
const _pr14=prepRegions;
prepRegions=function(){
 _pr14();
 if(SAT===1)return;
 for(let m=1;m<regions.length;m++){
  let g=regions[m];if(!g||!g.pl)continue;
  let Y=.2126*g.pl[0]+.7152*g.pl[1]+.0722*g.pl[2];
  g.pl=[Math.max(0,Y+(g.pl[0]-Y)*SAT),Math.max(0,Y+(g.pl[1]-Y)*SAT),Math.max(0,Y+(g.pl[2]-Y)*SAT)];
 }
};
const _ld14=lvDraw;
lvDraw=function(){let o=selCol;if(SAT!==1)selCol=satCol(o);_ld14();selCol=o};
startCam=function(){
 setSrc('b_cm');
 navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:FACING},width:{ideal:1920},height:{ideal:1080}},audio:false})
 .then(s=>{v.srcObject=s;v.play();isLive=true;requestAnimationFrame(loopCam);setMode(mode)})
 .catch(e=>{toast(T('camErr')+e);startDemo()});
};
function flipCam(){
 FACING=FACING==='user'?'environment':'user';
 if(isLive){stopCam();if(typeof LV!=='undefined')LV.sized=0;startCam()}
}
const _ur14=updRet;
updRet=function(){_ur14();let f=$('flipB');if(f)f.style.display=isLive?'flex':'none'};
const _bs14=buildSw;
buildSw=function(){_bs14();tabsRefresh()};
function tabsRefresh(){
 let r=$('tabsRow');if(!r)return;
 r.innerHTML=COLLECTIONS.map((c,i)=>'<button class="tabb'+(i==CUR?' on':'')+'" onclick="tabGo('+i+')">'+c.n[LI[LANG]]+'</button>').join('');
}
function tabGo(i){CUR=i;buildSw();updCol()}
function mkSAT(){
 let d=document.createElement('div');d.style.cssText='display:flex;align-items:center;gap:8px;margin-top:4px;font-size:11px';
 d.innerHTML='<span></span><input type="range" min="0" max="200" value="100" style="flex:1;accent-color:#FFD700">';
 d.firstChild.dataset.k='sat';d.firstChild.textContent=T('sat');
 d.querySelector('input').oninput=e=>{SAT=e.target.value/100;render()};
 $('p_ar').appendChild(d);
}
function mkTabs(){
 let r=document.createElement('div');r.className='row';r.id='tabsRow';
 $('swRow').parentNode.insertBefore(r,$('swRow'));tabsRefresh();
}
function mkFlip(){
 let b=document.createElement('button');b.id='flipB';
 b.style.cssText='position:fixed;right:8px;z-index:45;width:56px;height:56px;border-radius:50%;background:rgba(15,23,42,.9);border:2px solid #D4AF37;color:#FFD700;display:none;align-items:center;justify-content:center';
 b.style.top=Math.round(innerHeight*.45-68)+'px';
 b.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/><path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"/><circle cx="12" cy="12" r="3"/><path d="m18 22-3-3 3-3"/><path d="m6 2 3 3-3 3"/></svg>';
 b.onclick=flipCam;document.body.appendChild(b);
}
const _i14=window.onload;
window.onload=function(){
 try{_i14()}catch(e){(window.__iErr=window.__iErr||[]).push('_i14:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};
 let s=document.createElement('style');
 s.textContent='.tabb{background:none;border:none;color:#94A3B8;font-size:11.5px;font-weight:700;padding:5px 10px;white-space:nowrap;font-family:inherit;border-bottom:2px solid transparent}.tabb.on{color:#FFD700;border-bottom-color:#FFD700}';
 document.head.appendChild(s);
 mkSAT();mkTabs();mkFlip();
};
