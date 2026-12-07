/* iDecor PRO for iPhone / web (PWA): a web version of the Android bridge, so the same app runs in Safari.
   Projects and the app gallery live in IndexedDB (localStorage is only 5 MB on iPhone).
   Saving a picture, video or PDF opens the iPhone share sheet («Save Image», WhatsApp…). */
(function(){
 var ua=navigator.userAgent||'',IOS=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 var SA=window.navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
 window.IDECOR_PWA=1;window.IDECOR_IOS=IOS?1:0;
 var lang=(function(){try{var l=localStorage.getItem('lang')||'';if(/^(ar|fr|en)$/.test(l))return l}catch(e){}return (navigator.language||'').slice(0,2)==='fr'?'fr':'ar'})();
 var SV=+((ua.match(/Version\/(\d+)/)||[])[1]||0);
 var TX=function(a){try{var l=localStorage.getItem('lang');if(/^(ar|fr|en)$/.test(l))lang=l}catch(e){}return lang==='fr'?a[2]:lang==='en'?a[1]:a[0]};

 /* ---- no APK update offers here: the web version updates itself (v4: «Check now» answers «latest», not «can't connect») ---- */
 var F0=window.fetch;if(F0)window.fetch=function(u,o){var s=String(u&&u.url||u);if(/idecor-releases\/[^?]*version(_beta)?\.json/.test(s))return Promise.resolve(new Response(JSON.stringify({build:+window.APP_BUILD||0,version:String(window.APP_VER||'')}),{headers:{'Content-Type':'application/json'}}));return F0.apply(this,arguments)};

 /* ---- storage ---- */
 var P={},G={},GT={},GO=[],ready=false,waits=[];
 var DBP=new Promise(function(ok){try{var r=indexedDB.open('idecorPWA',1);r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains('proj'))d.createObjectStore('proj');if(!d.objectStoreNames.contains('gal'))d.createObjectStore('gal')};r.onsuccess=function(){ok(r.result)};r.onerror=function(){ok(null)}}catch(e){ok(null)}});
 function put(st,k,v){DBP.then(function(d){if(!d)return;try{var t=d.transaction(st,'readwrite');t.objectStore(st).put(v,k)}catch(e){}})}
 function del(st,k){DBP.then(function(d){if(!d)return;try{var t=d.transaction(st,'readwrite');t.objectStore(st).delete(k)}catch(e){}})}
 function all(d,st,cb){try{var o={},t=d.transaction(st,'readonly'),c=t.objectStore(st).openCursor();c.onsuccess=function(){var x=c.result;if(x){o[x.key]=x.value;x.continue()}else cb(o)};c.onerror=function(){cb(o)}}catch(e){cb({})}}
 DBP.then(function(d){if(!d){ready=true;return}all(d,'proj',function(p){P=p;all(d,'gal',function(g){for(var k in g){var v=g[k]||{};G[k]=v.d||'';GT[k]=v.t||v.d||'';GO.push([k,v.m||0])}GO.sort(function(a,b){return b[1]-a[1]});ready=true;waits.forEach(function(f){try{f()}catch(e){}})})})});
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 function thumb(d,cb){try{var i=new Image();i.onload=function(){var w=240,h=Math.round(i.height*w/i.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0,w,h);cb(c.toDataURL('image/jpeg',.7))};i.onerror=function(){cb(d)};i.src=d}catch(e){cb(d)}}
 function galAdd(name,d){G[name]=d;GT[name]=d;GO=GO.filter(function(x){return x[0]!==name});var m=Date.now();GO.unshift([name,m]);put('gal',name,{d:d,t:d,m:m});thumb(d,function(t){GT[name]=t;put('gal',name,{d:d,t:t,m:m})})}

 /* ---- files: save / share through the iPhone share sheet ---- */
 var FILES={},LASTN='',LASTT=0;
 function b64blob(b64,type){var s=atob(b64),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Blob([u],{type:type})}
 function typeOf(n){n=String(n).toLowerCase();return /\.png$/.test(n)?'image/png':/\.mp4$/.test(n)?'video/mp4':/\.webm$/.test(n)?'video/webm':/\.pdf$/.test(n)?'application/pdf':/\.json$/.test(n)?'application/json':'image/jpeg'}
 var css=document.createElement('style');css.textContent=
  '#iosSv{position:fixed;inset:0;z-index:2147483600;background:rgba(5,5,8,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 18px calc(18px + env(safe-area-inset-bottom));font-family:system-ui,-apple-system,sans-serif;color:#F1F5F9;-webkit-user-select:none;user-select:none}'+
  '#iosSv .pv{max-width:100%;max-height:58vh;border-radius:16px;border:1px solid rgba(224,177,0,.45);-webkit-user-select:auto;user-select:auto;-webkit-touch-callout:default}'+
  '#iosSv .fi{width:120px;height:150px;border-radius:16px;border:1px solid rgba(224,177,0,.45);display:flex;align-items:center;justify-content:center;font-weight:800;color:#F5D06A;font-size:20px}'+
  '#iosSv b{font-size:17px;margin:16px 0 4px;text-align:center}#iosSv p{font-size:13px;color:#94A3B8;text-align:center;line-height:1.6;margin:0 0 14px;max-width:420px}'+
  '#iosSv button{width:min(100%,420px);height:52px;border-radius:16px;border:0;font:inherit;font-weight:800;font-size:16px;margin-top:8px}#iosSv .go{background:linear-gradient(180deg,#F5D06A,#E0B100);color:#17130A}#iosSv .cl{background:#1A1A22;color:#F1F5F9;border:1px solid rgba(255,255,255,.14)}';
 (document.head||document.documentElement).appendChild(css);
 function sheet(name,text){var o=document.getElementById('iosSv');if(o)o.remove();var f=FILES[name];if(!f)return;
  var tp=f.type,url=URL.createObjectURL(f),isI=/^image/.test(tp),isV=/^video/.test(tp);
  o=document.createElement('div');o.id='iosSv';o.dir=lang==='ar'?'rtl':'ltr';
  o.innerHTML=(isI?'<img class="pv" src="'+url+'">':isV?'<video class="pv" src="'+url+'" controls playsinline></video>':'<div class="fi">'+(/pdf/.test(tp)?'PDF':/backup/i.test(name)?'BACKUP':'FILE')+'</div>')+
   '<b>'+TX(["جاهز","Ready","Prêt"])+'</b><p>'+(isI?TX(["اضغط «حفظ أو مشاركة» ثم «حفظ الصورة». أو اضغط مطولاً على الصورة.","Tap «Save or share», then «Save Image». Or long-press the picture.","Touchez « Enregistrer ou partager », puis « Enregistrer l'image ». Ou appui long sur l'image."]):isV?TX(["اضغط «حفظ أو مشاركة» ثم «حفظ الفيديو».","Tap «Save or share», then «Save Video».","Touchez « Enregistrer ou partager », puis « Enregistrer la vidéo »."]):TX(["اضغط «حفظ أو مشاركة» ثم «حفظ في الملفات» أو واتساب.","Tap «Save or share», then «Save to Files» or WhatsApp.","Touchez « Enregistrer ou partager », puis « Enregistrer dans Fichiers » ou WhatsApp."]))+'</p>'+
   '<button class="go">'+TX(["حفظ أو مشاركة","Save or share","Enregistrer ou partager"])+'</button><button class="cl">'+TX(["إغلاق","Close","Fermer"])+'</button>';
  document.body.appendChild(o);
  o.querySelector('.cl').onclick=function(){o.remove();setTimeout(function(){URL.revokeObjectURL(url)},3000)};
  o.querySelector('.go').onclick=function(){var file;try{file=new File([f],name,{type:tp})}catch(e){file=f}var d={files:[file]};if(text)d.text=text;
   if(/backup/i.test(name)){try{localStorage.setItem('iosBkT',String(Date.now()))}catch(e){}}
   if(navigator.canShare&&navigator.canShare(d)&&navigator.share){navigator.share(d).catch(function(){})}
   else{var a=document.createElement('a');a.href=url;a.download=name;a.target='_blank';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},800)}}}
 function keep(b64,name,type){name=String(name||'iDecor').split('/').pop();FILES[name]=b64blob(b64,type||typeOf(name));return name}
 function show(name,text){if(name===LASTN&&Date.now()-LASTT<2500&&document.getElementById('iosSv'))return;LASTN=name;LASTT=Date.now();sheet(name,text)}

 /* ---- backup file (written in pieces) ---- */
 var BK=null,BKN='',BKS=0,TAP=0;
 document.addEventListener('pointerdown',function(){TAP=Date.now()},true);document.addEventListener('touchstart',function(){TAP=Date.now()},true);

 window.AndroidBridge={
  projSave:function(id,s){P[id]=s;put('proj',id,s);return 'ok'},
  projLoad:function(id){return P[id]||''},
  projDel:function(id){delete P[id];del('proj',id);return 'ok'},
  projKeys:function(){return JSON.stringify(Object.keys(P))},
  saveImage:function(b64,name){var n=keep(b64,name,'image/jpeg');galAdd(n,'data:image/jpeg;base64,'+b64);show(n);return 'ok:'+n},
  saveImageIn:function(b64,name,folder){var n=keep(b64,name,'image/jpeg');galAdd(n,'data:image/jpeg;base64,'+b64);show(n);return 'ok:'+n},
  listImages:function(){return JSON.stringify(GO.filter(function(x){return G[x[0]]}).map(function(x){return{name:x[0],thumb:GT[x[0]]||G[x[0]]}}))},
  getImage:function(name,maxW){return G[String(name).split('/').pop()]||''},
  deleteImage:function(name){name=String(name).split('/').pop();delete G[name];delete GT[name];GO=GO.filter(function(x){return x[0]!==name});del('gal',name);return 'ok'},
  shareImage:function(name){name=String(name||'').split('/').pop();if(!FILES[name]&&G[name])FILES[name]=b64blob(G[name].split(',')[1],'image/jpeg');show(name);return 'ok'},
  shareImageTo:function(b64,text,phone){var n=keep(b64,'iDecor_'+Date.now()+'.jpg','image/jpeg');show(n,text);return 'ok'},
  saveVideo:function(b64,name){var n=keep(b64,name);show(n);return 'ok:'+n},
  shareVideo:function(name){name=String(name||'').split('/').pop();show(name);return 'ok'},
  savePdf:function(b64,name){var n=keep(b64,name,'application/pdf');show(n);return 'ok:'+n},
  sharePdf:function(name){name=String(name||'').split('/').pop();show(name);return 'ok'},
  /* the iPhone can't write a file by itself: only a backup the painter asked for is made, then «Save to Files» */
  bkOpen:function(name){if(Date.now()-TAP>6000)return 'err:auto';BK=[];BKN=String(name||'iDecor_backup.json').split('/').pop();return 'ok'},
  bkWrite:function(t){if(!BK)return 'err:closed';BK.push(t);return 'ok'},
  bkClose:function(){if(BK){FILES[BKN]=new Blob(BK,{type:'application/json'});BK=null;var n=BKN;setTimeout(function(){BKS=1;show(n)},400)}return 'ok'},
  bkShare:function(name){name=String(name||BKN).split('/').pop();if(!FILES[name])return 'err:none';show(name);return 'ok'},
  copyText:function(t){try{var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:-100px;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);document.execCommand('copy');a.remove()}catch(e){}try{navigator.clipboard&&navigator.clipboard.writeText(t)}catch(e){}return 'ok'},
  readClip:function(){return ''},
  shareText:function(t){try{if(navigator.share){navigator.share({text:t}).catch(function(){});return 'ok'}}catch(e){}window.AndroidBridge.copyText(t);return 'ok'},
  openUrl:function(u){u=String(u||'');if(/^(mailto:|tel:|sms:)/.test(u))location.href=u;else window.open(u,'_blank');return 'ok'},
  haptic:function(){},setLandscape:function(){}
 };

 /* ---- install guide (Safari tab) / do-not-delete notice (installed) ---- */
 function guide(){if(SA)return;var k='iosGuideOff';try{if(sessionStorage.getItem(k))return}catch(e){}
  var o=document.createElement('div');o.id='iosIn';o.dir=lang==='ar'?'rtl':'ltr';
  o.style.cssText='position:fixed;inset:0;z-index:2147483640;overflow-y:auto;background:radial-gradient(120% 60% at 50% 0,rgba(224,177,0,.18),transparent 60%),#0B0B0F;color:#F1F5F9;font-family:system-ui,-apple-system,sans-serif;padding:max(22px,env(safe-area-inset-top)) 20px 30px;text-align:center';
  var dotsIc='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#3B9CFF" stroke-width="2.2" stroke-linecap="round" style="vertical-align:-5px"><path d="M6 12h.01M12 12h.01M18 12h.01"/></svg>';
  var menuIc='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#3B9CFF" stroke-width="2" stroke-linecap="round" style="vertical-align:-5px"><path d="M5 7h14M5 12h14M5 17h10"/></svg>';
  var shareIc='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#3B9CFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-5px"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M6 11H5v10h14V11h-1"/></svg>';
  var addIc='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#F1F5F9" stroke-width="2" stroke-linecap="round" style="vertical-align:-5px"><rect x="4" y="4" width="16" height="16" rx="4"/><rect x="8.5" y="8.5" width="7" height="7" rx="1.5"/></svg>';
  var st=function(n,t){return '<div style="display:flex;gap:12px;align-items:center;text-align:start;background:#14141A;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:14px;margin-top:10px"><span style="flex:none;width:32px;height:32px;border-radius:50%;background:#E0B100;color:#17130A;font-weight:900;display:flex;align-items:center;justify-content:center">'+n+'</span><span style="font-size:15px;line-height:1.6">'+t+'</span></div>'};
  o.innerHTML='<img src="icon-180.png" style="width:88px;height:88px;border-radius:22px;margin-top:10px;box-shadow:0 14px 40px -12px rgba(224,177,0,.6)"><h2 style="font-size:22px;margin:16px 0 6px">'+TX(["ثبّت iDecor PRO على الأيفون","Install iDecor PRO on your iPhone","Installez iDecor PRO sur l'iPhone"])+'</h2>'+
   '<p style="color:#94A3B8;font-size:14px;line-height:1.7;margin:0 0 8px">'+(IOS?TX(["ثلاث خطوات في Safari، ثم يفتح كتطبيق عادي من الشاشة الرئيسية.","Three steps in Safari, then it opens like a normal app from your home screen.","Trois étapes dans Safari, puis l'app s'ouvre depuis l'écran d'accueil."]):TX(["هذه نسخة الأيفون. على أندرويد حمّل التطبيق من موقعنا.","This is the iPhone version. On Android, download the app from our website.","Ceci est la version iPhone. Sur Android, téléchargez l'app sur notre site."]))+'</p>'+
   (IOS?(SV>=26?
     st(1,TX(["اضغط زر القائمة ","Tap the menu button ","Touchez le bouton menu "])+menuIc+TX([" داخل شريط العنوان أسفل الشاشة (أو ","  inside the address bar at the bottom (or ","  dans la barre d'adresse en bas (ou "])+dotsIc+TX([")، ثم «مشاركة» ",") then «Share» ",") puis « Partager » "])+shareIc)+
     st(2,TX(["مرّر للأسفل واختر «إضافة إلى الشاشة الرئيسية» ","Scroll and choose «Add to Home Screen» ","Faites défiler et choisissez « Sur l'écran d'accueil » "])+addIc+TX([" (قد تجده تحت «المزيد»)"," (it may be under «More»)"," (parfois sous « Plus »)"]))+
     st(3,TX(["اترك «فتح كتطبيق ويب» مفعّلاً، اضغط «إضافة»، ثم افتح iDecor PRO من الشاشة الرئيسية","Keep «Open as Web App» on, tap «Add», then open iDecor PRO from the home screen","Laissez « Ouvrir comme app web » activé, touchez « Ajouter », puis ouvrez iDecor PRO"]))
    :st(1,TX(["اضغط زر المشاركة ","Tap the Share button ","Touchez Partager "])+shareIc+TX([" أسفل Safari"," at the bottom of Safari"," en bas de Safari"]))+st(2,TX(["اختر «إضافة إلى الشاشة الرئيسية» ","Choose «Add to Home Screen» ","Choisissez « Sur l'écran d'accueil » "])+addIc)+st(3,TX(["اضغط «إضافة»، ثم افتح iDecor PRO من الشاشة الرئيسية","Tap «Add», then open iDecor PRO from the home screen","Touchez « Ajouter », puis ouvrez iDecor PRO depuis l'écran d'accueil"])))+
    '<p style="color:#F5D06A;font-size:13px;line-height:1.7;margin:16px 0 0">'+TX(["افتحه دائماً من الأيقونة وليس من Safari: مشاريعك واشتراكك تُحفظ داخل التطبيق المثبّت.","Always open it from the icon, not from Safari: your projects and plan are kept in the installed app.","Ouvrez-la toujours depuis l'icône, pas depuis Safari : vos projets et votre abonnement sont dans l'app installée."])+'</p>'
   :'<a href="https://idecorpro.github.io/" style="display:block;margin-top:14px;padding:15px;border-radius:16px;background:linear-gradient(180deg,#F5D06A,#E0B100);color:#17130A;font-weight:800;text-decoration:none">'+TX(["تحميل تطبيق أندرويد","Get the Android app","Télécharger l'app Android"])+'</a>')+
   '<button id="iosGo" style="margin-top:18px;background:none;border:0;color:#94A3B8;font:inherit;font-size:13px;text-decoration:underline">'+TX(["متابعة في المتصفح (للتجربة فقط)","Continue in the browser (test only)","Continuer dans le navigateur (test)"])+'</button>';
  document.body.appendChild(o);document.getElementById('iosGo').onclick=function(){try{sessionStorage.setItem(k,'1')}catch(e){}o.remove()}}
 function notice(){if(!SA)return;try{if(localStorage.getItem('iosKeep1'))return}catch(e){}
  var o=document.createElement('div');o.dir=lang==='ar'?'rtl':'ltr';o.style.cssText='position:fixed;inset:0;z-index:2147483630;background:rgba(5,5,8,.88);display:flex;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,sans-serif';
  o.innerHTML='<div style="width:100%;max-width:520px;background:#121217;border-top:2px solid #E0B100;border-radius:22px 22px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom));color:#F1F5F9"><b style="display:block;font-size:17px;color:#F5D06A;margin-bottom:8px">'+TX(["مهم: لا تحذف التطبيق من الشاشة الرئيسية","Important: don't delete the app from your home screen","Important : ne supprimez pas l'app de l'écran d'accueil"])+'</b>'+
   '<p style="font-size:14px;line-height:1.8;color:#CBD5E1;margin:0 0 14px">'+TX(["في الأيفون، حذف أيقونة iDecor PRO يمسح مشاريعك وصورك واشتراكك معها. خذ نسخة احتياطية من الإعدادات من وقت لآخر.","On iPhone, deleting the iDecor PRO icon erases your projects, pictures and plan with it. Make a backup from Settings from time to time.","Sur iPhone, supprimer l'icône iDecor PRO efface vos projets, photos et abonnement. Faites une sauvegarde depuis les Réglages de temps en temps."])+'</p>'+
   '<button style="width:100%;height:52px;border-radius:16px;border:0;background:linear-gradient(180deg,#F5D06A,#E0B100);color:#17130A;font:inherit;font-weight:800;font-size:16px">'+TX(["فهمت","Got it","Compris"])+'</button></div>';
  document.body.appendChild(o);o.querySelector('button').onclick=function(){try{localStorage.setItem('iosKeep1','1')}catch(e){}o.remove()}}
 var BKW=TX(["على الأيفون: اضغط «احفظ الآن» ثم «حفظ في الملفات» (iCloud). تبقى حتى لو حُذف التطبيق.","On iPhone: tap «Save now», then «Save to Files» (iCloud). It stays even if the app is deleted.","Sur iPhone : touchez « Enregistrer », puis « Enregistrer dans Fichiers » (iCloud). Elle reste même si l'app est supprimée."]);
 function fixBk(){var c=document.getElementById('bk_box');if(!c)return;c.querySelectorAll('small').forEach(function(e){var t=e.textContent;if(/Download\/iDecor/.test(t))e.textContent=BKW;else if(/^(تلقائية|Automatic|Automatique)/.test(t))e.style.display='none'})}
 function remind(){if(!SA)return;var t=0;try{t=+(localStorage.getItem('iosBkT')||0)}catch(e){}if(!Object.keys(P).length||Date.now()-t<7*864e5)return;
  var o=document.createElement('div');o.dir=lang==='ar'?'rtl':'ltr';o.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:2147483620;background:rgba(18,18,23,.94);border:1px solid rgba(224,177,0,.6);border-radius:18px;padding:12px 14px;color:#F1F5F9;font:14px/1.6 system-ui,-apple-system,sans-serif;display:flex;gap:10px;align-items:center;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)';
  o.innerHTML='<span style="flex:1">'+TX(["مرّ أسبوع بدون نسخة احتياطية. الإعدادات ← النسخ الاحتياطي ← «احفظ الآن» ثم «حفظ في الملفات».","A week without a backup. Settings › Backup › «Save now», then «Save to Files».","Une semaine sans sauvegarde. Réglages › Sauvegarde › « Enregistrer », puis « Enregistrer dans Fichiers »."])+'</span><button style="flex:none;border:0;background:#E0B100;color:#17130A;font:inherit;font-weight:800;border-radius:12px;padding:8px 14px">'+TX(["حسناً","OK","OK"])+'</button>';
  document.body.appendChild(o);o.querySelector('button').onclick=function(){try{localStorage.setItem('iosBkT',String(Date.now()-5*864e5))}catch(e){}o.remove()}}
 function start(){guide();setTimeout(notice,6500);try{new MutationObserver(fixBk).observe(document.body,{childList:true,subtree:true})}catch(e){}if(ready)setTimeout(remind,15000);else waits.push(function(){setTimeout(remind,15000)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();

 /* ---- offline + updates ---- */
 var T0=Date.now();
 if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
  var had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',function(){if(!had){had=true;return}if(Date.now()-T0<8000){location.reload();return}
   try{toast(TX(["تم تنزيل تحديث جديد: يُطبَّق عند فتح التطبيق مرة أخرى","An update was downloaded: it applies next time you open the app","Mise à jour téléchargée : elle s'appliquera à la prochaine ouverture"]))}catch(e){}})}
})();
