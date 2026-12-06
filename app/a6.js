function galList(){try{if(window.AndroidBridge&&AndroidBridge.listImages)return JSON.parse(AndroidBridge.listImages())}catch(e){}try{return JSON.parse(localStorage.getItem('gal')||'[]')}catch(e){return[]}}
function galDel(n){try{if(window.AndroidBridge&&AndroidBridge.deleteImage){AndroidBridge.deleteImage(n);return}}catch(e){}try{localStorage.setItem('gal',JSON.stringify(galList().filter(x=>x.name!==n)))}catch(e){}}
function delOne(n){galDel(n);openSheet('set')}
function delAll(){if(!_dc){_dc=1;toast(T('sure'));setTimeout(()=>_dc=0,3000);return}_dc=0;galList().forEach(x=>galDel(x.name));openSheet('set')}
function closeSheet(){$('sheet').style.display='none'}
function openSheet(k){
 let h='<div class="sh"><span>'+T(k=='set'?'settings':'catalogs')+'</span><button class="ib" onclick="closeSheet()">✕</button></div><div class="sb">';
 if(k=='set'){
  h+='<h4>'+T('lang')+'</h4><div class="g">'+['ar','fr','en'].map(l=>'<button class="btn'+(l==LANG?' act':'')+'" onclick="setLang(\''+l+'\');openSheet(\'set\')">'+({ar:'العربية',fr:'Français',en:'English'})[l]+'</button>').join('')+'</div>';
  let g=galList();h+='<h4>'+T('album')+' ('+g.length+')</h4>';
  if(!g.length)h+='<p class="mut">'+T('empty')+'</p>';
  else h+='<div class="gr3">'+g.map(x=>'<div class="gi"><img src="'+x.thumb+'"><button onclick="delOne(\''+x.name+'\')">🗑</button></div>').join('')+'</div><button class="btn wide" onclick="delAll()">🗑 '+T('delAll')+'</button>';
  h+='<p class="mut">iDecor PRO · Opéra Peinture</p>';
 }else COLLECTIONS.forEach((c,ci)=>{h+='<h4>'+c.n[LI[LANG]]+'</h4><div class="gr">'+c.c.map((x,xi)=>'<div class="sw big" style="background:'+x[1]+'" onclick="pickColor(COLLECTIONS['+ci+'].c['+xi+'],'+ci+');closeSheet()"><span>'+x[0]+'<br>'+x[2][LI[LANG]]+'</span></div>').join('')+'</div>'});
 $('sheet').innerHTML=h+'</div>';$('sheet').style.display='block';
}
function init(){
 let t=$('top').offsetHeight;
 [canvas,$('lOv')].forEach(e=>{e.style.top=t+'px';e.style.height=(innerHeight-t)+'px'});
 H=Math.round(W*(innerHeight-t)/innerWidth);canvas.width=W;canvas.height=H;mask=new Uint8Array(W*H);
 $('bs').style.top=(t+14)+'px';$('ba').style.top=Math.round(innerHeight*.45)+'px';$('hint').style.top=(t+8)+'px';
 $('logoImg').src=LOGO;canvas.addEventListener('click',onTap);
 buildSw();applyLang();startDemo();
}
window.onload=init;
