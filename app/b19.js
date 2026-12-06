/* b19: clean home + inspiration gallery + tutorial card, projects sheet, before/after slider, live-video button, tutorial update */
try{(function(){
const L7=a=>a[LI[LANG]]||a[1];
const TX={
 insp:["إلهام: غرف ومكاتب","Inspiration: rooms & offices","Inspiration : pièces et bureaux","Inspiración: salas y oficinas","İlham: odalar ve ofisler","Inspiration: Räume & Büros","Inspiração: ambientes e escritórios"],
 inspS:["اضغط على صورة لتلوينها","Tap a picture to paint it","Touchez une image pour la peindre","Toca una imagen para pintarla","Boyamak için bir görsele dokunun","Tippe auf ein Bild, um es zu streichen","Toque numa imagem para pintá-la"],
 tut:["الشرح التعليمي","Tutorial","Tutoriel","Tutorial","Eğitim","Anleitung","Tutorial"],
 tutS:["تعرّف على كل الميزات في دقيقة","Learn every feature in one minute","Découvrez toutes les fonctions en une minute","Descubre todas las funciones en un minuto","Tüm özellikleri bir dakikada öğrenin","Alle Funktionen in einer Minute","Conheça todos os recursos em um minuto"],
 cmpTip:["اسحب الخط يميناً ويساراً للمقارنة","Drag the line left and right to compare","Faites glisser la ligne pour comparer","Arrastra la línea para comparar","Karşılaştırmak için çizgiyi kaydırın","Linie zum Vergleichen ziehen","Arraste a linha para comparar"]
};

/* ---------- 1) home ---------- */
const _hh19=homeHtml;
homeHtml=function(){
 let h=_hh19();
 let a=h.indexOf('<div class="sec">'),b=h.indexOf('<div class="hnav">');
 if(a>0&&b>a)h=h.slice(0,a)+h.slice(b);
 h=h.replace(/<button class="hcat"[\s\S]*?<\/button>/,'');
 let n=COLLECTIONS.reduce((s,c)=>s+c.c.length,0),tot=n+((window.ic16&&ic16.count)?ic16.count():0);
 h=h.replace('<span>'+n+' '+ht('shades')+'</span>','<span>'+tot+' '+ht('shades')+'</span>');
 h=h.replace(/<div class="ni" onclick="openSheet\('set'\)">/,'<div class="ni" onclick="openSheet(\'proj\')">');
 let g='<div class="sec"><b>'+L7(TX.insp)+'</b></div><div class="isub">'+L7(TX.inspS)+'</div><div class="igr">'+
  ROOMS.map((r,i)=>'<div class="ic" onclick="inspOpen('+i+')"><img src="inspo/'+(i+1)+'.jpg" onerror="this.onerror=null;this.src=ROOMS['+i+'].src"><b>'+L7(r.n)+'</b></div>').join('')+'</div>';
 g+='<div class="tcd" onclick="tutStart()"><div class="tci">'+(typeof sv==='function'?sv('help',26):'?')+'</div><div><b>'+L7(TX.tut)+'</b><span>'+L7(TX.tutS)+'</span></div><div class="barr">'+hsv('arrow',18)+'</div></div>';
 let k=h.indexOf('<div class="hnav">');
 return h.slice(0,k)+g+h.slice(k);
};
function inspOpen(i){
 let card=document.querySelectorAll('#home .ic img')[i],src=card?card.src:ROOMS[i].src;
 let im=new Image();
 im.onload=()=>{homeHide();HOME_RESET=0;if(mode!=='ar')setMode('ar');loadPhoto(im)};
 im.onerror=()=>toast(T('galErr'));
 im.src=src;
}
window.inspOpen=inspOpen;

/* ---------- 2) projects sheet (no languages, no tutorial) ---------- */
const _os19=openSheet;
openSheet=function(k){
 if(k==='proj'){_os19('set');projFix(true);return}
 _os19(k);
 if(k==='set')projFix(false);
};
function projFix(isProj){
 let sb=document.querySelector('#sheet .sb');if(!sb)return;
 let g=sb.querySelector('.g'),h4=sb.querySelector('h4');
 if(g&&h4&&h4.nextElementSibling===g){h4.remove();g.remove()}
 sb.querySelectorAll('button').forEach(b=>{if(b.textContent.indexOf(L7(S.tutRe))>=0)b.remove()});
 if(isProj){let t=document.querySelector('#sheet .sh span');if(t)t.textContent=ht('n5')}
}

/* ---------- 3) before / after slider (photos + live video) ---------- */
let CMP=false,SPL=.5,AFT=null,raf=0,CDIR=0;
function lvOn(){return typeof LV!=='undefined'&&LV.on}
function area(){return(lvOn()?LV.c:canvas).getBoundingClientRect()}
function cmpDraw(){
 raf=0;
 if(!CMP)return;
 let r=area(),x=r.left+SPL*r.width,o=$('cmpO');
 if(o){o.style.left=r.left+'px';o.style.top=r.top+'px';o.style.width=r.width+'px';o.style.height=r.height+'px';{let cl=o.querySelector('.cl');o.classList.toggle('hz',!!CDIR);if(CDIR){cl.style.left='0';cl.style.top=(SPL*100)+'%'}else{cl.style.top='0';cl.style.left=(SPL*100)+'%'}}}
 if(lvOn()){
  v.style.cssText='display:block;position:fixed;object-fit:cover;z-index:12;pointer-events:none;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;'+(CDIR?'clip-path:inset(0 0 '+((1-SPL)*100)+'% 0)':'clip-path:inset(0 '+((1-SPL)*100)+'% 0 0)');
 }else{
  v.style.cssText='display:none';
  if(baseData&&AFT&&!isLive){ctx.putImageData(AFT,0,0);ctx.putImageData(baseData,0,0,0,0,CDIR?W:Math.max(1,Math.round(SPL*W)),CDIR?Math.max(1,Math.round(SPL*H)):H)}
 }
}
function cmpQ(){if(!raf)raf=requestAnimationFrame(cmpDraw)}
const _r19=render;
render=function(){
 _r19();
 if(CMP&&baseData&&!isLive){AFT=ctx.getImageData(0,0,W,H);ctx.putImageData(baseData,0,0,0,0,CDIR?W:Math.max(1,Math.round(SPL*W)),CDIR?Math.max(1,Math.round(SPL*H)):H)}
};
const CROT=["المس الدائرة لتدوير الخط","tap the circle to rotate the line","touchez le cercle pour tourner la ligne","toca el círculo para girar la línea","çizgiyi döndürmek için daireye dokunun","Kreis antippen, um die Linie zu drehen","toque no círculo para girar a linha"];
function cmpUI(){
 let o=$('cmpO');
 let hn=$('hint');if(hn)hn.style.visibility=CMP?'hidden':'';
 if(!CMP){if(o)o.remove();v.style.cssText='display:none';return}
 if(!o){
  o=document.createElement('div');o.id='cmpO';
  let lb=S.before[LI[LANG]].split('/');
  o.innerHTML='<div class="cl"><i></i><b>⟷</b></div><span class="ca">'+(lb[0]||'').trim()+'</span><span class="cb">'+(lb[1]||'').trim()+'</span><div class="ct">'+L7(TX.cmpTip)+' · '+L7(CROT)+'</div>';
  let mv=e=>{let r=area(),p=e.touches?e.touches[0]:e;SPL=Math.min(.98,Math.max(.02,CDIR?(p.clientY-r.top)/r.height:(p.clientX-r.left)/r.width));cmpQ();e.preventDefault()};
  o.addEventListener('pointerup',e=>{let d=o._d;o._d=null;if(d&&d.b&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<10){CDIR=CDIR?0:1;SPL=.5;cmpQ()}});
  o.addEventListener('pointerdown',e=>{o._d={x:e.clientX,y:e.clientY,b:!!e.target.closest('.cl b')};o.setPointerCapture(e.pointerId);if(!o._d.b)mv(e);let t=o.querySelector('.ct');if(t)t.remove()});
  o.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')mv(e)});
  document.body.appendChild(o);
 }
 cmpQ();
}
toggleBefore=function(){
 CMP=!CMP;showBefore=false;SPL=.5;$('ba').classList.toggle('act',CMP);
 if(CMP&&baseData&&!isLive){_r19();AFT=ctx.getImageData(0,0,W,H)}
 else if(!CMP&&baseData&&!isLive)_r19();
 cmpUI();
};
if(typeof saveImg==='function'){const _sv19=saveImg;saveImg=function(){if(CMP)toggleBefore();return _sv19.apply(this,arguments)}}
addEventListener('resize',()=>{if(CMP)cmpQ()});

/* ---------- 4) live-video button replaces the language button ---------- */
function lvBtn(){
 let lg=$('b_lg'),lv=$('b_lv');if(!lg||!lv)return;
 lv.style.cssText='color:#00F5D4;border-color:#00F5D4;padding:7px 12px';
 lg.parentNode.replaceChild(lv,lg);
}
if(typeof lvStart==='function'){
 const _ls=lvStart,_lt=lvStop;
 lvStart=function(){_ls();let b=$('b_lv');if(b)b.classList.toggle('act',lvOn());if(CMP)cmpQ()};
 lvStop=function(){_lt();let b=$('b_lv');if(b)b.classList.remove('act');if(CMP){v.style.cssText='display:none';cmpQ()}};
}

/* ---------- 5) tutorial content for the new version ---------- */
try{
 if(typeof IC!=='undefined')IC.book='<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>';
 TL.items[1][2]=["مطفي · Sablé · ساتان · لامع · معدني · مخملي · بيتون · رخامي","Matte · Sablé · Satin · Gloss · Metallic · Velvet · Concrete · Marble","Mat · Sablé · Satiné · Brillant · Métallisé · Velours · Béton · Marbre","Mate · Sablé · Satinado · Brillante · Metalizado · Terciopelo · Microcemento · Mármol","Mat · Sablé · Saten · Parlak · Metalik · Kadife · Beton · Mermer","Matt · Sablé · Seidenmatt · Glänzend · Metallic · Samt · Beton · Marmor","Fosco · Sablé · Acetinado · Brilho · Metálico · Veludo · Cimento · Mármore"];
 TL.items[4][2]=["احسب الكمية باللتر أو بالغالون","Estimate liters or gallons","Estimez en litres ou en gallons","Calcula litros o galones","Litre veya galon hesaplayın","Liter oder Gallonen schätzen","Estime litros ou galões"];
 TL.items.splice(1,0,["book",["كتالوجات الألوان","Colour catalogues","Nuanciers","Catálogos de colores","Renk katalogları","Farbkataloge","Catálogos de cores"],["iDecor · JOTUN · RAL · HEX","iDecor · JOTUN · RAL · HEX","iDecor · JOTUN · RAL · HEX","iDecor · JOTUN · RAL · HEX","iDecor · JOTUN · RAL · HEX","iDecor · JOTUN · RAL · HEX","iDecor · JOTUN · RAL · HEX"]]);
 let st=TSTEP.filter(s=>s.t==='s');
 st[0].tx=["اضغط كاميرا لتوجيهها نحو جدارك ثم تجميد، أو افتح المعرض. وللتلوين المباشر مع التسجيل استخدم زر الفيديو المباشر في الأعلى.","Tap Camera and aim at your wall, then Freeze — or open Gallery. To paint live and record, use the Live video button at the top.","Touchez Caméra, visez le mur puis Figer — ou ouvrez la Galerie. Pour peindre en direct et filmer, utilisez Vidéo live en haut.","Toca Cámara, apunta a tu pared y luego Congelar, o abre la Galería. Para pintar en vivo y grabar, usa Vídeo en vivo arriba.","Kamera'ya dokunup duvara tutun, sonra Dondur'a basın ya da Galeri'yi açın. Canlı boyayıp kaydetmek için üstteki Canlı video düğmesini kullanın.","Tippe auf Kamera, richte sie auf die Wand und dann Einfrieren – oder öffne die Galerie. Live streichen und aufnehmen: Live-Video oben.","Toque em Câmera, aponte para a parede e depois Congelar, ou abra a Galeria. Para pintar ao vivo e gravar, use Vídeo ao vivo no topo."];
 st[0].sel=['#b_cm','#b_fz','#b_gl','#b_lv'];
 st[2].tx=["اختر لوناً من الأسفل، أو اضغط أيقونة الكتاب في الأعلى لكل الكتالوجات: iDecor وJOTUN وRAL، أو لونك الخاص بكود HEX أو من صورة.","Pick a colour below, or tap the book icon at the top for every catalogue: iDecor, JOTUN, RAL, or your own colour by HEX code or from a photo.","Choisissez une couleur en bas, ou touchez l'icône livre en haut pour tous les nuanciers : iDecor, JOTUN, RAL, ou votre couleur par code HEX ou photo.","Elige un color abajo o toca el icono del libro arriba para todos los catálogos: iDecor, JOTUN, RAL o tu propio color por código HEX o foto.","Aşağıdan bir renk seçin ya da tüm kataloglar için üstteki kitap simgesine dokunun: iDecor, JOTUN, RAL veya HEX kodu ya da fotoğrafla kendi renginiz.","Wähle unten eine Farbe oder tippe oben auf das Buch-Symbol für alle Kataloge: iDecor, JOTUN, RAL oder deine eigene Farbe per HEX-Code oder Foto.","Escolha uma cor abaixo ou toque no ícone do livro no topo para todos os catálogos: iDecor, JOTUN, RAL ou sua própria cor por código HEX ou foto."];
 st[2].sel=['.btm','#catHB'];
 st[3].tx=["اختر التشطيب (ساتان، لامع، معدني، مخملي، بيتون، رخامي…) ثم اضبط الإضاءة 3000K و4000K و6500K والسطوع لمعاينة واقعية.","Choose a finish (Satin, Gloss, Metallic, Velvet, Concrete, Marble…), then set the lighting 3000K / 4000K / 6500K and brightness for a realistic preview.","Choisissez une finition (Satiné, Brillant, Métallisé, Velours, Béton, Marbre…), puis réglez l'éclairage 3000K / 4000K / 6500K et la luminosité.","Elige un acabado (Satinado, Brillante, Metalizado, Terciopelo, Microcemento, Mármol…) y ajusta la luz 3000K / 4000K / 6500K y el brillo.","Bir yüzey seçin (Saten, Parlak, Metalik, Kadife, Beton, Mermer…), ardından 3000K / 4000K / 6500K ışığı ve parlaklığı ayarlayın.","Wähle eine Oberfläche (Seidenmatt, Glänzend, Metallic, Samt, Beton, Marmor…) und stelle Licht 3000K / 4000K / 6500K und Helligkeit ein.","Escolha um acabamento (Acetinado, Brilho, Metálico, Veludo, Cimento, Mármore…) e ajuste a luz 3000K / 4000K / 6500K e o brilho."];
 st[3].sel=['#decRow','@lights','#bs'];
 st[4].tx=["اضغط زر العين ثم اسحب الخط يميناً ويساراً للمقارنة بين الأصلية والتصميم الجديد، في الصور وفي الفيديو المباشر.","Tap the eye, then drag the line left and right to compare the original with your new design — on photos and in live video.","Touchez l'œil puis faites glisser la ligne pour comparer l'original et votre création — sur photo et en vidéo live.","Toca el ojo y arrastra la línea a izquierda y derecha para comparar el original con tu diseño, en fotos y en vídeo en vivo.","Göze dokunun, ardından orijinal ile yeni tasarımı karşılaştırmak için çizgiyi sağa sola kaydırın — fotoğrafta ve canlı videoda.","Tippe auf das Auge und ziehe die Linie nach links und rechts, um Original und Design zu vergleichen – auf Fotos und im Live-Video.","Toque no olho e arraste a linha para os lados para comparar o original com o novo design, em fotos e no vídeo ao vivo."];
 st[5].tx=["اضغط حفظ لتصدير الصورة بدقتها الكاملة إلى هاتفك، وستجد كل أعمالك في المشاريع بالشاشة الرئيسية.","Tap Save to export the full-resolution image to your phone. Find all your work in Projects on the home screen.","Touchez Enregistrer pour exporter l'image en pleine résolution. Retrouvez vos travaux dans Projets sur l'accueil.","Toca Guardar para exportar la imagen en alta resolución. Encuentra tus trabajos en Proyectos, en la pantalla de inicio.","Tam çözünürlüklü görseli telefonunuza aktarmak için Kaydet'e dokunun. Tüm çalışmalarınız ana ekrandaki Projeler'de.","Tippe auf Speichern, um das Bild in voller Auflösung zu exportieren. Alle Arbeiten findest du unter Projekte auf dem Startbildschirm.","Toque em Salvar para exportar a imagem em resolução total. Encontre seus trabalhos em Projetos na tela inicial."];
 st[5].sel=['[data-k="save"]'];
}catch(e){}

/* ---------- tutorial card always on screen ---------- */
if(typeof tutRender==='function'){
 const _tr19=tutRender;
 tutRender=function(){
  _tr19();
  let c=document.querySelector('#tut .tcard');
  if(c){let r=c.getBoundingClientRect();if(r.top<8||r.bottom>innerHeight-8){c.style.top='50%';c.style.bottom='auto';c.style.transform='translateY(-50%)'}}
 };
}
/* ---------- styles + start ---------- */
let css=document.createElement('style');
css.textContent=".isub{padding:0 18px 10px;color:#94A3B8;font-size:12px;margin-top:-4px}"+
 ".igr{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 14px}"+
 ".ic{position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.12);aspect-ratio:3/4;background:#15151a}"+
 ".ic img{width:100%;height:100%;object-fit:cover;display:block}"+
 ".ic b{position:absolute;left:0;right:0;bottom:0;padding:22px 10px 9px;font-size:13px;background:linear-gradient(transparent,rgba(0,0,0,.8));text-align:start}"+
 ".tcd{margin:16px 14px 0;padding:16px;border-radius:18px;border:1px solid rgba(212,175,55,.4);background:linear-gradient(100deg,#17150f,#0e0e12);display:flex;align-items:center;gap:14px}"+
 ".tcd>div:nth-child(2){flex:1}.tcd b{display:block;font-size:16px}.tcd span{display:block;color:#94A3B8;font-size:12px;margin-top:4px}"+
 ".tci{width:46px;height:46px;border-radius:50%;background:rgba(212,175,55,.15);color:#FFD700;display:flex;align-items:center;justify-content:center}"+
 "#cmpO{position:fixed;z-index:36;touch-action:none}"+
 "#cmpO .cl{position:absolute;top:0;bottom:0;width:0}"+
 "#cmpO .cl i{position:absolute;top:0;bottom:0;left:-1.5px;width:3px;background:#fff;box-shadow:0 0 6px #000a}"+
 "#cmpO .cl b{position:absolute;top:50%;left:-22px;width:44px;height:44px;margin-top:-22px;border-radius:50%;background:#FFD700;color:#111;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 2px 10px #000a}"+
 "#cmpO .ca,#cmpO .cb{position:absolute;top:12px;padding:4px 10px;border-radius:10px;background:#000b;color:#fff;font-size:12px;font-weight:700}"+
 "#cmpO .ca{left:12px}#cmpO .cb{right:12px}"+
 "#cmpO .ct{position:absolute;left:50%;bottom:30%;transform:translateX(-50%);background:#000c;border:1px solid #FFD700;color:#fff;font-size:12px;padding:6px 12px;border-radius:12px;white-space:nowrap}";
document.head.appendChild(css);
const _i19=window.onload;
window.onload=function(){
 if(typeof _i19==='function')try{_i19()}catch(e){(window.__iErr=window.__iErr||[]).push('_i19:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};
 lvBtn();applyLang();
 if(typeof homeOn==='function'&&homeOn())homeShow();
};
})()}catch(e){window.addEventListener('load',function(){var d=document.createElement('div');d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:999;background:#b00;color:#fff;font-size:12px;padding:6px';d.textContent='b19 error: '+e;document.body.appendChild(d)})}
