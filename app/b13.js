const HS={
tag:["اجعل بيتك أكثر إشراقاً","Make a Brighter Home","Un foyer plus lumineux"],
ttl:["تخيّل منزل أحلامك","Visualize Your Dream Interior","Visualisez l'intérieur de vos rêves"],
sub:["اطلِ. عاين. أتقن.","Paint. Preview. Perfect.","Peignez. Prévisualisez. Perfectionnez."],
start:["ابدأ التلوين","Start Painting","Commencer à peindre"],
t1:["تلوين مباشر","Live Paint","Peinture live"],t1s:["جرّب على جدارك","Try on your wall","Essayez sur votre mur"],
t2:["مكتبة الألوان","Color Library","Nuancier"],
t3:["الصور","Gallery","Galerie"],t3s:["استخدم صورك","Use your photos","Vos photos"],
t4:["الحاسبة","Calculator","Calculateur"],t4s:["قدّر الكمية","Estimate liters","Estimez les litres"],
ban:["حوّل أي غرفة إلى أسلوبك","Turn Any Room Into Your Style","Transformez toute pièce à votre style"],
bans:["شاهدها. أحسّها. عِشها.","See it. Feel it. Live it.","Voyez-la. Ressentez-la. Vivez-la."],
pop:["الألوان الشائعة","Popular Colors","Couleurs populaires"],all:["عرض الكل","See All","Tout voir"],
feat:["مجموعات مميزة","Featured Collections","Collections à l'honneur"],shades:["لون","shades","teintes"],
n1:["الرئيسية","Home","Accueil"],n2:["استكشف","Explore","Explorer"],n3:["مسح","Scan","Scan"],n4:["المفضلة","Favorites","Favoris"],n5:["المشاريع","Projects","Projets"],
favT:["الألوان المفضلة","Favorite colors","Couleurs favorites"],
favE:["أضف ألواناً بالقلب ♡ فوق لوحة الألوان","Add colours with the ♡ above the colour panel","Ajoutez des couleurs avec ♡ au-dessus du panneau"]};
const ht=k=>HS[k][LI[LANG]];
const HI={
home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
scan:'<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3"/><circle cx="12" cy="12" r="3"/>',
heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',
proj:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13" r="3.5"/>',
palette:'<path d="M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2-.5-1 0-2 1.5-2h2a3 3 0 003-3c0-6-4-11-8-11z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 8"/>',
calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>',
arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const hsv=(n,s)=>'<svg viewBox="0 0 24 24" width="'+(s||26)+'" height="'+(s||26)+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+HI[n]+'</svg>';
function hfind(code){for(let ci=0;ci<COLLECTIONS.length;ci++){let x=COLLECTIONS[ci].c.find(z=>z[0]===code);if(x)return[ci,x]}return null}
let HOME_RESET=0,FAV=[];
try{FAV=JSON.parse(localStorage.getItem('fav')||'[]')}catch(e){}
function homeOn(){let h=$('home');return !!h&&h.style.display==='block'}
function homeHide(){let h=$('home');if(h)h.style.display='none'}
function homeHtml(){
 let ar=LANG=='ar'?'←':'→',n=COLLECTIONS.reduce((a,c)=>a+c.c.length,0);
 let pop=['OP-201','OP-104','OP-103','OP-102','OP-101'].map(hfind).filter(Boolean);
 let h='<div class="hh"><div><img src="'+LOGO+'" class="hlogo"><div class="hsub">'+ht('tag')+'</div></div><button class="hib" onclick="openSheet(\'set\')">⚙</button></div>';
 h+='<div class="hero"><div class="ht">'+ht('ttl')+'</div><div class="hs">'+ht('sub')+'</div><button class="gold" onclick="homeGo(\'studio\')">'+ht('start')+' '+ar+'</button></div>';
 let T4=[['camera','t1','t1s','live'],['palette','t2',null,'lib'],['image','t3','t3s','gallery'],['calc','t4','t4s','calc']];
 h+='<div class="tiles">'+T4.map(t=>'<div class="tile" onclick="homeTile(\''+t[3]+'\')">'+hsv(t[0],28)+'<b>'+ht(t[1])+'</b><span>'+(t[2]?ht(t[2]):n+' '+ht('shades'))+'</span></div>').join('')+'</div>';
 h+='<div class="ban" onclick="homeGo(\'studio\')"><div><b>'+ht('ban')+'</b><span>'+ht('bans')+'</span></div><div class="barr">'+hsv('arrow',20)+'</div></div>';
 h+='<div class="sec"><b>'+ht('pop')+'</b><a onclick="openSheet(\'cat\')">'+ht('all')+'</a></div><div class="hrow">'+pop.map(f=>'<div class="pc" onclick="homePick(\''+f[1][0]+'\')"><div class="pcs" style="background:'+f[1][1]+'"></div><b>'+f[1][0]+'</b><span>'+f[1][2][LI[LANG]]+'</span></div>').join('')+'</div>';
 h+='<div class="sec"><b>'+ht('feat')+'</b><a onclick="openSheet(\'cat\')">'+ht('all')+'</a></div><div class="hrow">'+COLLECTIONS.map((c,i)=>{let m=c.c.slice(0,4);while(m.length<4)m.push(m[0]);return'<div class="fc" onclick="homeCol('+i+')"><div class="fm">'+m.map(x=>'<i style="background:'+x[1]+'"></i>').join('')+'</div><div class="fo"><b>'+c.n[LI[LANG]]+'</b><span>'+c.c.length+' '+ht('shades')+'</span></div></div>'}).join('')+'</div>';
 h+='<div class="hnav">'+[['home','n1','homeShow()',1],['search','n2',"openSheet('cat')",0],['scan','n3',"homeGo('scan')",2],['heart','n4','homeFav()',0],['proj','n5',"openSheet('set')",0]].map(it=>it[3]==2?'<div class="ns" onclick="'+it[2]+'"><div class="scanb">'+hsv(it[0],28)+'</div>'+ht(it[1])+'</div>':'<div class="ni'+(it[3]?' on':'')+'" onclick="'+it[2]+'">'+hsv(it[0],24)+ht(it[1])+'</div>').join('')+'</div>';
 return h;
}
function homeShow(){
 try{closeSheet()}catch(e){}
 if(typeof LV!=='undefined'&&LV.on)lvStop();
 if(isLive){isLive=false;stopCam();HOME_RESET=1}
 let h=$('home');if(!h){h=document.createElement('div');h.id='home';document.body.appendChild(h)}
 h.innerHTML=homeHtml();h.style.display='block';h.scrollTop=0;
}
function homeGo(w){
 homeHide();
 if(HOME_RESET){HOME_RESET=0;if(w!=='scan'&&w!=='live')startDemo()}
 if(w==='live'){if(typeof lvStart==='function')lvStart();else startCam()}
 else if(w==='scan')startCam();
 else if(w==='gallery')$('b_gl').click();
 else if(w==='calc')setMode('cl');
 else if(mode!=='ar')setMode('ar');
}
function homeTile(k){if(k==='lib')openSheet('cat');else homeGo(k)}
function homePick(code){let f=hfind(code);if(f)pickColor(f[1],f[0]);homeGo('studio')}
function homeCol(i){let c=COLLECTIONS[i];pickColor(c.c[0],i);homeGo('studio')}
const _pcH=pickColor;
pickColor=function(x,ci){_pcH(x,ci);if(homeOn()){homeHide();if(HOME_RESET){HOME_RESET=0;startDemo()}}};
function favSave(){try{localStorage.setItem('fav',JSON.stringify(FAV))}catch(e){}}
function favToggle(){let c=selC[0];if(c==='PICK')return;let i=FAV.indexOf(c);if(i<0)FAV.push(c);else FAV.splice(i,1);favSave();favRefresh()}
function favRefresh(){
 let b=$('favB');if(!b)return;
 let on=FAV.indexOf(selC[0])>=0;
 b.innerHTML=hsv('heart',22);b.style.color=on?'#FFD700':'#94A3B8';b.firstChild.style.fill=on?'#FFD700':'none';
}
function mkFav(){
 let b=document.createElement('button');b.id='favB';
 b.style.cssText='position:absolute;top:6px;inset-inline-end:12px;background:none;border:none;color:#94A3B8;padding:4px;z-index:2';
 b.onclick=favToggle;document.querySelector('.btm').appendChild(b);favRefresh();
}
const _ucH=updCol;
updCol=function(){_ucH();favRefresh()};
function homeFav(){
 let h='<div class="sh"><span>♥ '+ht('favT')+'</span><button class="ib" onclick="closeSheet()">✕</button></div><div class="sb">';
 let it=FAV.map(hfind).filter(Boolean);
 if(!it.length)h+='<p class="mut">'+ht('favE')+'</p>';
 else h+='<div class="gr">'+it.map(f=>'<div class="sw big" style="background:'+f[1][1]+'" onclick="pickColor(COLLECTIONS['+f[0]+'].c['+COLLECTIONS[f[0]].c.indexOf(f[1])+'],'+f[0]+');closeSheet()"><span>'+f[1][0]+'<br>'+f[1][2][LI[LANG]]+'</span></div>').join('')+'</div>';
 $('sheet').innerHTML=h+'</div>';$('sheet').style.display='block';
}
function homeCSS(){
 let s=document.createElement('style');
 s.textContent=`#home{position:fixed;inset:0;z-index:90;background:#09090c;overflow-y:auto;display:none;color:#F8FAFC;font-family:system-ui,sans-serif;padding-bottom:100px}
.hh{display:flex;justify-content:space-between;align-items:flex-start;padding:16px 18px 0}
.hlogo{height:38px;max-width:60vw;object-fit:contain}
.hsub{letter-spacing:2px;font-size:11px;color:#B8B2A3;margin-top:8px}
.hib{width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#FFD700;font-size:18px}
.hero{margin:16px 14px 0;padding:28px 20px 26px;border-radius:24px;border:1px solid rgba(212,175,55,.28);background:radial-gradient(circle at 85% 15%,rgba(212,175,55,.30),transparent 55%),radial-gradient(circle at 10% 110%,rgba(90,120,100,.35),transparent 55%),linear-gradient(160deg,#1d1b14,#0d0d10 75%)}
.ht{font-family:Georgia,'Noto Serif',serif;font-size:32px;line-height:1.18;font-weight:500}
.hs{margin-top:12px;color:#CFC8B6;font-size:15px}
.gold{margin-top:22px;padding:14px 26px;border-radius:30px;border:none;background:linear-gradient(#F2D38A,#D4AF37);color:#1a1405;font-weight:800;font-size:16px;font-family:inherit}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:16px 14px 0}
.tile{border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:12px 4px;text-align:center;background:rgba(255,255,255,.04);color:#FFD700;display:flex;flex-direction:column;align-items:center;gap:6px}
.tile b{color:#F8FAFC;font-size:11.5px;font-weight:800}
.tile span{color:#94A3B8;font-size:9.5px}
.ban{margin:16px 14px 0;padding:18px;border-radius:18px;border:1px solid rgba(212,175,55,.4);background:linear-gradient(100deg,#17150f,#0e0e12);display:flex;justify-content:space-between;align-items:center}
.ban b{display:block;font-family:Georgia,'Noto Serif',serif;font-size:19px;font-weight:500;line-height:1.3;max-width:70%}
.ban span{display:block;color:#94A3B8;font-size:12px;margin-top:6px}
.barr{width:40px;height:40px;border-radius:50%;background:#101014;border:1px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;color:#fff}
.sec{display:flex;justify-content:space-between;align-items:baseline;padding:22px 18px 10px}
.sec b{font-size:18px;font-weight:800}
.sec a{color:#D4AF37;font-size:12px}
.hrow{display:flex;gap:10px;overflow-x:auto;padding:0 18px;scrollbar-width:none}
.pc{flex:0 0 76px;text-align:center}
.pcs{height:76px;border-radius:14px;border:1px solid rgba(255,255,255,.2)}
.pc b{display:block;font-size:11px;margin-top:6px;font-weight:600}
.pc span{display:block;font-size:9.5px;color:#94A3B8}
.fc{flex:0 0 150px;height:140px;border-radius:16px;overflow:hidden;position:relative;border:1px solid rgba(255,255,255,.15)}
.fm{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr}
.fm i{display:block}
.fo{position:absolute;left:0;right:0;bottom:0;padding:26px 10px 10px;background:linear-gradient(transparent,rgba(0,0,0,.85));text-align:start}
.fo b{display:block;font-size:15px;font-weight:800}
.fo span{font-size:10.5px;color:#CBD5E1}
.hnav{position:fixed;left:10px;right:10px;bottom:10px;z-index:91;height:64px;border-radius:22px;background:rgba(18,18,22,.97);border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:space-around}
.ni{display:flex;flex-direction:column;align-items:center;gap:3px;color:#94A3B8;font-size:10px;min-width:56px}
.ni.on{color:#FFD700}
.scanb{width:62px;height:62px;margin-top:-34px;border-radius:50%;background:linear-gradient(#F2D38A,#D4AF37);color:#1a1405;display:flex;align-items:center;justify-content:center;border:4px solid #09090c;box-shadow:0 6px 18px #000a}
.ns{display:flex;flex-direction:column;align-items:center;gap:2px;color:#CBD5E1;font-size:10px;min-width:56px}`;
 document.head.appendChild(s);
}
const _i13=window.onload;
window.onload=function(){
 try{_i13()}catch(e){(window.__iErr=window.__iErr||[]).push('_i13:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};homeCSS();mkFav();
 let b=document.querySelector('.hd button:first-child');
 if(b){b.innerHTML=hsv('home',20);b.style.color='#FFD700';b.onclick=homeShow}
 let d='';try{d=localStorage.getItem('tutDone')||''}catch(e){}
 if(d)homeShow();
};
