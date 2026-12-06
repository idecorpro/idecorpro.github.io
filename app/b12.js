Object.assign(S,{tutRe:["الشرح التعليمي","Tutorial","Tutoriel"]});
const TUTN=9,tx=a=>a[LI[LANG]];
let TI=0,TUT_FIRST=0,TUT_HOME=0;
const TI18={
next:["التالي","Next","Suivant"],back:["السابق","Back","Retour"],skip:["تخطّي","Skip","Passer"],
start:["ابدأ الشرح","Start Tutorial","Commencer"],go:["ابدأ التصميم","Start Designing","Commencer"],
replay:["أعد الشرح","Replay Tutorial","Revoir le tutoriel"]};
const TW={title:["صمّم غرفتك قبل أن تدهنها","Design your room before you paint.","Concevez votre pièce avant de peindre."],tag:["تخيّل · اختر · غيّر","Visualize · Choose · Transform","Visualisez · Choisissez · Transformez"]};
const TL={title:["اختر أداتك","Choose Your Tool","Choisissez votre outil"],sub:["اختر ما تريد تجربته.","Select what you want to visualize.","Choisissez ce que vous voulez visualiser."],items:[
["paint",["طلاء","Paint","Peinture"],["جرّب ألواناً مختلفة للجدران","Try different wall colors","Essayez différentes couleurs"]],
["layers",["ملمس وتأثيرات","Finishes","Finitions"],["Sablé · Sylvia · Mawj · Astral","Sablé · Sylvia · Mawj · Astral","Sablé · Sylvia · Mawj · Astral"]],
["video",["فيديو مباشر (AR)","Live AR video","Vidéo AR live"],["لوّن الجدار على الكاميرا وسجّل فيديو","Paint live on camera and record","Peignez en direct et filmez"]],
["image",["معرض الصور","Gallery","Galerie"],["استخدم صوراً من هاتفك","Use photos from your phone","Utilisez vos photos"]],
["calc",["حاسبة الطلاء","Paint calculator","Calculateur de peinture"],["احسب الكمية بالليتر","Estimate the liters needed","Estimez les litres nécessaires"]]]};
const TE={title:["أنت جاهز!","You're Ready!","Vous êtes prêt !"],tag:["غرفتك. ألوانك. رؤيتك.","Your room. Your colors. Your vision.","Votre pièce. Vos couleurs. Votre vision."]};
const IC={
paint:'<path d="M20 4l-8 8"/><path d="M9 11l4 4"/><path d="M8 12c-3 0-5 2-5 5 0 2-1 3-1 3s4 1 6-1c2-1 3-3 3-5"/>',
layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 8"/>',
calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>'};
const TSTEP=[{t:'w'},{t:'l'},
{t:'s',ti:["امسح جدارك","Scan Your Wall","Scannez votre mur"],tx:["وجّه الكاميرا نحو الجدار، ثم اضغط تجميد لالتقاط الصورة، أو اختر صورة من المعرض.","Point the camera at the wall, then tap Freeze to capture it, or pick a photo from the gallery.","Visez le mur puis touchez Figer pour capturer, ou choisissez une photo de la galerie."],sel:['#b_cm','#b_fz','#b_gl']},
{t:'s',ti:["حدّد الجدار","Select the Wall","Sélectionnez le mur"],tx:["المس الجدار لتلوينه، أو اضغط تحليل تلقائي لتلوين كل الجدران دفعة واحدة.","Tap the wall to paint it, or tap Auto scene to paint every wall at once.","Touchez le mur pour le peindre, ou Analyse auto pour tous les murs."],sel:['@wall'],hand:1},
{t:'s',ti:["اختر لوناً","Choose a Color","Choisissez une couleur"],tx:["تصفّح الألوان وشاهد النتيجة فوراً على الجدار. اضغط اسم المجموعة لكل الكتالوجات.","Browse the colours and preview them instantly. Tap the collection name for every catalogue.","Parcourez les couleurs et voyez le résultat aussitôt. Touchez le nom de la collection pour tout voir."],sel:['.btm']},
{t:'s',ti:["اضبط النتيجة","Adjust the Result","Ajustez le résultat"],tx:["إضاءة 3000K و4000K و6500K، وشريط السطوع، وفي الأسفل الحساسية ونعومة الدهان لمعاينة أكثر واقعية.","Lighting 3000K / 4000K / 6500K, the brightness bar, and below it sensitivity and paint smoothness for a more realistic preview.","Éclairage 3000K / 4000K / 6500K, luminosité, puis sensibilité et lissage pour un rendu plus réaliste."],sel:['@lights','#bs']},
{t:'s',ti:["قبل / بعد","Before / After","Avant / Après"],tx:["اضغط زر العين لمقارنة الغرفة الأصلية بتصميمك الجديد.","Tap the eye button to compare the original room with your new design.","Touchez l'œil pour comparer la pièce d'origine et votre création."],sel:['#ba']},
{t:'s',ti:["احفظ عملك","Save Your Work","Enregistrez votre travail"],tx:["اضغط حفظ لتصدير الصورة بدقتها الكاملة مع الختم إلى معرض الهاتف، وشاركها من الألبوم ⚙.","Tap Save to export the full-resolution image with the stamp to your gallery, then share it from the album ⚙.","Touchez Enregistrer pour exporter l'image en pleine résolution, puis partagez-la depuis l'album ⚙."],sel:['[data-k="save"]','.hd button:last-child']},
{t:'e'}];
function tutHoles(sels){
 let r=[];
 sels.forEach(s=>{
  let x=null;
  if(s==='@wall'){let h0=innerHeight-TOPH;x={left:innerWidth*.08,top:TOPH+h0*.12,width:innerWidth*.84,height:h0*.28}}
  else if(s==='@lights'){
   let a=[].slice.call(document.querySelectorAll('.lt'));
   if(a.length){let L=1e9,T0=1e9,R=0,B=0;a.forEach(e=>{let q=e.getBoundingClientRect();L=Math.min(L,q.left);T0=Math.min(T0,q.top);R=Math.max(R,q.right);B=Math.max(B,q.bottom)});x={left:L,top:T0,width:R-L,height:B-T0}}
  }else{let e=document.querySelector(s);if(e)x=e.getBoundingClientRect()}
  if(x&&x.width>0&&x.height>0)r.push({x:x.left-5,y:x.top-5,w:x.width+10,h:x.height+10});
 });
 return r;
}
function tutDots(){let h='';for(let i=0;i<TUTN;i++)h+='<i'+(i==TI?' class="on"':'')+'></i>';return'<div class="tdots">'+h+'</div>'}
function tutNav(){
 let ar=LANG=='ar'?'←':'→';
 return'<div class="tnav"><button class="tb" onclick="tutGo(-1)">'+tx(TI18.back)+'</button>'+tutDots()+'<button class="tb tg" onclick="tutGo(1)">'+tx(TI18.next)+' '+ar+'</button></div>';
}
function tutRe(){TI=0;tutRender()}
function tutRender(){
 let t=$('tut'),st=TSTEP[TI],ar=LANG=='ar'?'←':'→',h='';
 let cnt=String(TI+1).padStart(2,'0')+' / '+String(TUTN).padStart(2,'0');
 h+='<button class="tskip" onclick="tutEnd()">'+tx(TI18.skip)+'</button>';
 if(st.t==='w'){
  h+='<div class="bg"></div><div class="tc"><img src="'+LOGO+'" class="tlogo"><div class="tbig">'+tx(TW.title)+'</div><div class="ttag">'+tx(TW.tag)+'</div><button class="tb tg tbigb" onclick="tutGo(1)">'+tx(TI18.start)+' '+ar+'</button></div><div class="tdw">'+tutDots()+'</div>';
 }else if(st.t==='l'){
  h+='<div class="bg"></div><div class="tc tl"><div class="tcount">'+cnt+'</div><div class="tbig" style="font-size:24px">'+tx(TL.title)+'</div><div class="ttx">'+tx(TL.sub)+'</div><div class="tlist">'+TL.items.map((it,i)=>'<div class="tr'+(i?'':' on')+'"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#FFD700" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+IC[it[0]]+'</svg><div><div class="trt">'+tx(it[1])+'</div><div class="ttx">'+tx(it[2])+'</div></div></div>').join('')+'</div></div><div class="tbot">'+tutNav()+'</div>';
 }else if(st.t==='e'){
  h+='<div class="bg"></div><div class="tc"><img src="'+LOGO+'" class="tlogo"><div class="tbig">'+tx(TE.title)+'</div><div class="ttag" style="color:#E2E8F0">'+tx(TE.tag)+'</div><button class="tb tg tbigb" onclick="tutEnd()">'+tx(TI18.go)+' '+ar+'</button><button class="tb" style="margin-top:14px;border:none;color:#94A3B8" onclick="tutRe()">↻ '+tx(TI18.replay)+'</button></div><div class="tdw">'+tutDots()+'</div>';
 }else{
  let hs=tutHoles(st.sel),top=1e9,bot=0;
  hs.forEach(o=>{top=Math.min(top,o.y);bot=Math.max(bot,o.y+o.h)});
  if(!hs.length){top=innerHeight*.4;bot=top}
  let ds=st.hand?' stroke-dasharray="8 6"':'';
  h+='<svg width="'+innerWidth+'" height="'+innerHeight+'" style="position:absolute;left:0;top:0"><defs><mask id="tm"><rect width="100%" height="100%" fill="#fff"/>'+hs.map(o=>'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="12" fill="#000"/>').join('')+'</mask></defs><rect width="100%" height="100%" fill="rgba(4,4,6,.84)" mask="url(#tm)"/>'+hs.map(o=>'<rect x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="12" fill="none" stroke="#FFD700" stroke-width="2"'+ds+'/>').join('')+'</svg>';
  if(st.hand&&hs[0])h+='<div class="tring" style="left:'+(hs[0].x+hs[0].w/2)+'px;top:'+(hs[0].y+hs[0].h/2)+'px"></div>';
  let pos=(top+bot)/2<innerHeight*.5?'top:'+(bot+14)+'px':'bottom:'+(innerHeight-top+14)+'px';
  h+='<div class="tcard" style="'+pos+'"><div class="tcount">'+cnt+'</div><div class="ttl">'+tx(st.ti)+'</div><div class="ttx">'+tx(st.tx)+'</div>'+tutNav()+'</div>';
 }
 t.innerHTML=h;
}
function tutGo(d){TI+=d;if(TI<0)TI=0;if(TI>=TUTN){tutEnd();return}tutRender()}
function tutStart(){
 try{closeSheet();if(typeof LV!=='undefined'&&LV.on)lvStop()}catch(e){}
 TUT_HOME=(typeof homeOn==='function'&&homeOn())?1:0;
 if(TUT_HOME)homeHide();
 if(mode!=='ar')setMode('ar');
 let t=$('tut');if(!t){t=document.createElement('div');t.id='tut';document.body.appendChild(t)}
 TI=0;t.style.display='block';tutRender();
}
function tutEnd(){
 let t=$('tut');if(t)t.style.display='none';
 try{localStorage.setItem('tutDone','1')}catch(e){}
 if((TUT_FIRST||TUT_HOME)&&typeof homeShow==='function')homeShow();
 TUT_FIRST=0;TUT_HOME=0;
}
function tutCSS(){
 let s=document.createElement('style');
 s.textContent=`#tut{position:fixed;inset:0;z-index:200;display:none;font-family:system-ui,sans-serif;color:#F8FAFC;overflow:hidden}
#tut .bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 18%,#241c0b,#07070a 68%)}
.tc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:70px 22px 90px;text-align:center}
.tc.tl{justify-content:flex-start;padding-top:64px;align-items:stretch;text-align:start}
.tlogo{height:74px;max-width:80%;object-fit:contain;margin-bottom:26px}
.tbig{font-size:27px;font-weight:800;line-height:1.3}
.ttag{color:#FFD700;margin-top:14px;font-size:14px}
.tbigb{margin-top:40px;padding:14px 34px;font-size:15px}
.tcard{position:absolute;left:14px;right:14px;background:rgba(14,14,18,.95);border:1px solid #D4AF37;border-radius:18px;padding:14px 16px;box-shadow:0 8px 30px #000a}
.tcount{color:#FFD700;font-weight:800;font-size:12px;letter-spacing:1px}
.ttl{font-size:19px;font-weight:800;margin:4px 0}
.ttx{font-size:13px;color:#CBD5E1;line-height:1.55}
.tnav{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px}
.tb{padding:9px 16px;border-radius:22px;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;font-weight:700;font-size:13px;font-family:inherit}
.tg{background:linear-gradient(#F2D38A,#D4AF37);color:#111;border-color:#D4AF37}
.tdots{display:flex;gap:6px}
.tdots i{width:7px;height:7px;border-radius:50%;background:#4a463c}
.tdots i.on{background:#FFD700}
.tbot{position:absolute;left:18px;right:18px;bottom:22px}
.tdw{position:absolute;left:0;right:0;bottom:30px;display:flex;justify-content:center}
.tlist{margin-top:8px}
.tr{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid rgba(255,255,255,.15);border-radius:14px;margin-top:10px;background:rgba(255,255,255,.04)}
.tr.on{border-color:#FFD700;background:rgba(212,175,55,.12)}
.trt{font-weight:800;font-size:15px}
.tskip{position:absolute;top:14px;right:16px;z-index:3;color:#E2E8F0;font-size:13px;font-weight:700;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.25);border-radius:14px;padding:5px 14px;font-family:inherit}
html[dir=rtl] .tskip{right:auto;left:16px}
.tring{position:absolute;width:72px;height:72px;margin:-36px 0 0 -36px;border:3px solid #FFD700;border-radius:50%;animation:tp 1.4s infinite;pointer-events:none}
@keyframes tp{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.5);opacity:0}}`;
 document.head.appendChild(s);
}
const _osT=openSheet;
openSheet=function(k){_osT(k);if(k==='set'){let sb=document.querySelector('#sheet .sb');if(sb){let b=document.createElement('button');b.className='btn wide';b.style.marginTop='12px';b.textContent='🎓 '+tx(S.tutRe);b.onclick=()=>{closeSheet();tutStart()};sb.appendChild(b)}}};
const _i12=window.onload;
window.onload=function(){try{_i12()}catch(e){(window.__iErr=window.__iErr||[]).push('_i12:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};tutCSS();let d='';try{d=localStorage.getItem('tutDone')||''}catch(e){}if(!d){TUT_FIRST=1;tutStart()}};
