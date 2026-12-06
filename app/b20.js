/* b20: favourites from every catalogue + favourites strip, gallery button instead of settings, editable inspiration pictures */
try{(function(){
const L7=a=>a[LI[LANG]]||a[1];
const TX={
 gal:["المعرض","Gallery","Galerie","Galería","Galeri","Galerie","Galeria"],
 favs:["المفضلة","Favourites","Favoris","Favoritos","Favoriler","Favoriten","Favoritos"],
 rep:["تغيير الصورة","Change picture","Changer l'image","Cambiar imagen","Görseli değiştir","Bild ändern","Trocar imagem"],
 rst:["الصورة الأصلية","Original picture","Image d'origine","Imagen original","Orijinal görsel","Originalbild","Imagem original"],
 femp:["اضغط ♥ على أي لون لإضافته هنا","Tap ♥ on any colour to add it here","Touchez ♥ sur une couleur pour l'ajouter ici","Toca ♥ en un color para añadirlo aquí","Buraya eklemek için bir renkte ♥'e dokunun","Tippe bei einer Farbe auf ♥, um sie hier hinzuzufügen","Toque em ♥ numa cor para adicioná-la aqui"],
 full:["الذاكرة ممتلئة، اختر صورة أصغر","Storage is full, choose a smaller picture","Mémoire pleine, choisissez une image plus petite","Memoria llena, elige una imagen más pequeña","Depolama dolu, daha küçük bir görsel seçin","Speicher voll, wähle ein kleineres Bild","Memória cheia, escolha uma imagem menor"]
};

/* ---------- 1) favourites (any colour: iDecor, JOTUN, RAL, HEX) ---------- */
let FX={};try{FX=JSON.parse(localStorage.getItem('favX')||'{}')}catch(e){}
function fxSave(){try{localStorage.setItem('favX',JSON.stringify(FX))}catch(e){}}
function inCol(code){for(let ci=0;ci<COLLECTIONS.length;ci++){let x=COLLECTIONS[ci].c.find(z=>z[0]===code);if(x)return[ci,x]}return null}
function entry(code){let f=inCol(code);if(f)return f;let x=FX[code];return x?[-1,x]:null}
function has(code){return FAV.indexOf(code)>=0}
function toggle(x){
 let c=x[0];if(!c||c==='PICK')return false;
 let i=FAV.indexOf(c);
 if(i<0){FAV.push(c);if(!inCol(c)){FX[c]=[x[0],x[1],x[2].slice()];fxSave()}}
 else{FAV.splice(i,1);if(FX[c]){delete FX[c];fxSave()}}
 favSave();favRefresh();if(FT)buildSw();
 return i<0;
}
function use(code){let f=entry(code);if(!f)return;pickColor(f[1],f[0]>=0?f[0]:CUR)}
window.FV={has:has,toggle:toggle,use:use};
hfind=function(code){let f=entry(code);return f&&f[0]>=0?f:null};
favToggle=function(){toggle(selC)};
homeFav=function(){
 let h='<div class="sh"><span>♥ '+ht('favT')+'</span><button class="ib" onclick="closeSheet()">✕</button></div><div class="sb">';
 let it=FAV.map(entry).filter(Boolean);
 if(!it.length)h+='<p class="mut">'+ht('favE')+'</p>';
 else h+='<div class="gr">'+it.map(f=>'<div class="sw big" style="background:'+f[1][1]+'" onclick="FV.use(\''+f[1][0].replace(/'/g,"\\'")+'\');closeSheet()"><span>'+f[1][0]+'<br>'+(f[1][2][LI[LANG]]||f[1][2][1])+'</span></div>').join('')+'</div>';
 $('sheet').innerHTML=h+'</div>';$('sheet').style.display='block';
};
function stripRefresh(){
 let s=$('favStrip');if(!s)return;
 let it=FAV.map(entry).filter(Boolean);
 s.style.display=it.length?'flex':'none';
 s.innerHTML='<span class="fsl">♥</span>'+it.map(f=>'<button class="fch'+(selC&&selC[0]===f[1][0]?' on':'')+'" style="background:'+f[1][1]+'" title="'+f[1][0]+'" onclick="FV.use(\''+f[1][0].replace(/'/g,"\\'")+'\')"></button>').join('');
}
function mkStrip(){
 let row=$('decRow');if(!row||$('favStrip'))return;
 let s=document.createElement('div');s.id='favStrip';
 let an=row.querySelector('[data-k="anBtn"]');
 if(an&&an.nextSibling)row.insertBefore(s,an.nextSibling);else row.insertBefore(s,row.firstChild);
 stripRefresh();
}
let FT=0;
const _bs20=buildSw;
buildSw=function(){
 if(!FT){_bs20();return}
 let c=$('swRow');c.innerHTML='';
 let it=FAV.map(entry).filter(Boolean);
 if(!it.length){c.innerHTML='<div class="fem">'+L7(TX.femp)+'</div>'}
 it.forEach(f=>{let x=f[1],d=document.createElement('div');d.className='sw'+(selC&&selC[0]===x[0]?' act':'');d.style.background=x[1];d.innerHTML='<span>'+x[0].replace('JOTUN ','J ')+'</span>';d.onclick=()=>pickColor(x,f[0]>=0?f[0]:CUR);c.appendChild(d)});
 tabsRefresh();
};
tabsRefresh=function(){
 let r=$('tabsRow');if(!r)return;
 r.innerHTML='<button class="tabb ftab'+(FT?' on':'')+'" onclick="favTab()">♥ '+L7(TX.favs)+'</button>'+COLLECTIONS.map((c,i)=>'<button class="tabb'+(!FT&&i==CUR?' on':'')+'" onclick="tabGo('+i+')">'+(c.n[LI[LANG]]||c.n[1])+'</button>').join('');
};
const _tg20=tabGo;tabGo=function(i){FT=0;_tg20(i)};
window.favTab=function(){FT=1;buildSw();let r=$('tabsRow');if(r)r.scrollLeft=document.documentElement.dir==='rtl'?r.scrollWidth:0};

/* ---------- 2) gallery button instead of settings ---------- */
const GI='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>';
function galBtns(){
 let g=document.querySelector('.hd button:last-child');
 if(g&&!g.dataset.gal){g.dataset.gal=1;g.removeAttribute('onclick');g.innerHTML=GI;g.onclick=e=>{e.preventDefault();openSheet('gal')}}
}
const _hh20=homeHtml;
homeHtml=function(){
 return _hh20().replace(/<button class="hib" onclick="openSheet\('set'\)">[\s\S]*?<\/button>/,'<button class="hib" onclick="openSheet(\'gal\')">'+GI+'</button>');
};
const _os20=openSheet;
openSheet=function(k){
 if(k==='gal'){_os20('proj');let t=document.querySelector('#sheet .sh span');if(t)t.textContent=L7(TX.gal);return}
 _os20(k);
};

/* ---------- 3) inspiration pictures: user can replace each one ---------- */
function ikey(i){return'insp'+i}
function isrc(i){let d=null;try{d=localStorage.getItem(ikey(i))}catch(e){}return d}
const _hh20b=homeHtml;
homeHtml=function(){
 let h=_hh20b();
 for(let i=0;i<10;i++){
  let d=isrc(i);
  let a='<div class="ic" onclick="inspOpen('+i+')"><img src="inspo/'+(i+1)+'.jpg"';
  let b='<div class="ic" onclick="inspOpen('+i+')"><button class="ied" onclick="event.stopPropagation();inspEdit('+i+')">✎</button><img src="'+(d||('inspo/'+(i+1)+'.jpg'))+'"';
  h=h.replace(a,b);
 }
 return h;
};
let IIN=null,IIDX=0;
function inspEdit(i){
 IIDX=i;
 if(isrc(i)){
  let m=document.createElement('div');m.id='iedM';m.onclick=e=>{if(e.target===m)m.remove()};
  m.innerHTML='<div class="ibx"><button onclick="document.getElementById(\'iedM\').remove();inspPick()">'+L7(TX.rep)+'</button><button onclick="document.getElementById(\'iedM\').remove();inspReset('+i+')">'+L7(TX.rst)+'</button></div>';
  document.body.appendChild(m);return;
 }
 inspPick();
}
function inspPick(){
 if(!IIN){IIN=document.createElement('input');IIN.type='file';IIN.accept='image/*';IIN.style.display='none';document.body.appendChild(IIN);
  IIN.onchange=()=>{let f=IIN.files&&IIN.files[0];IIN.value='';if(f)inspSave(f)}}
 IIN.click();
}
function inspSave(f){
 let u=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{
  let s=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
  let d=c.toDataURL('image/jpeg',.82);
  try{localStorage.setItem(ikey(IIDX),d)}catch(e){toast(L7(TX.full));return}
  if(homeOn())homeShow();
 };
 im.onerror=()=>toast(T('galErr'));im.src=u;
}
function inspReset(i){try{localStorage.removeItem(ikey(i))}catch(e){}if(homeOn())homeShow()}
window.inspEdit=inspEdit;window.inspPick=inspPick;window.inspReset=inspReset;

/* ---------- styles + start ---------- */
let css=document.createElement('style');
css.textContent=".tabb.ftab{color:#FFD700}.fem{color:#94A3B8;font-size:12px;padding:14px 6px;white-space:nowrap}#favStrip{display:none;align-items:center;gap:6px;flex:0 0 auto;padding:0 8px;border:1px solid rgba(255,215,0,.35);border-radius:22px;height:40px}"+
 "#favStrip .fsl{color:#FFD700;font-size:14px}"+
 "#favStrip .fch{width:28px;height:28px;min-width:28px;border-radius:50%;border:2px solid rgba(255,255,255,.35);padding:0;flex:0 0 auto}"+
 "#favStrip .fch.on{border-color:#FFD700;box-shadow:0 0 0 2px rgba(255,215,0,.35)}"+
 ".ied{position:absolute;top:8px;inset-inline-end:8px;z-index:2;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.55);color:#fff;font-size:16px}"+
 "#iedM{position:fixed;inset:0;z-index:600;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center}"+
 "#iedM .ibx{width:100%;max-width:520px;background:#111116;border-top:2px solid #D4AF37;border-radius:22px 22px 0 0;padding:14px 14px calc(18px + env(safe-area-inset-bottom,0px))}"+
 "#iedM button{display:block;width:100%;padding:14px;margin-top:8px;border-radius:12px;border:1px solid #26262d;background:#16161b;color:#F8FAFC;font-size:15px}";
document.head.appendChild(css);
const _i20=window.onload;
window.onload=function(){
 if(typeof _i20==='function')try{_i20()}catch(e){(window.__iErr=window.__iErr||[]).push('_i20:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};
 galBtns();tabsRefresh();
 if(homeOn())homeShow();
};
})()}catch(e){window.addEventListener('load',function(){var d=document.createElement('div');d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:999;background:#b00;color:#fff;font-size:12px;padding:6px';d.textContent='b20 error: '+e;document.body.appendChild(d)})}
