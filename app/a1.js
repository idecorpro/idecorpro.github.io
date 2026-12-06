const $=id=>document.getElementById(id);
let W=480,H=854,LANG="ar";const LI={ar:0,en:1,fr:2};
const S={
paint:["طلاء","Paint","Peindre"],pick:["لاقط","Picker","Pipette"],calc:["حاسبة","Calc","Calcul"],save:["حفظ","Save","Sauver"],
room:["غرفة","Room","Pièce"],cam:["كاميرا","Camera","Caméra"],freeze:["تجميد","Freeze","Figer"],
sens:["الحساسية","Sensitivity","Sensibilité"],undo:["تراجع","Undo","Annuler"],clear:["مسح","Clear","Effacer"],matte:["مطفي","Matte","Mat"],
apply:["تطبيق","Apply","Appliquer"],near:["الأقرب: ","Closest: ","Plus proche : "],before:["قبل / بعد","Before / After","Avant / Après"],
hAr:["اضغط على الجدار لتلوينه","Tap a wall to paint it","Touchez le mur pour le peindre"],
hPk:["اضغط لالتقاط لون من الصورة","Tap to pick a colour","Touchez pour capter une couleur"],
hCl:["احسب كمية الطلاء","Calculate paint quantity","Calculez la quantité de peinture"],
hLive:["اضغط على الجدار: تتجمد الصورة ثم تُلوَّن","Tap the wall: image freezes, then paints","Touchez le mur : l'image se fige puis se peint"],
len:["الطول (م)","Length (m)","Longueur (m)"],wid:["العرض (م)","Width (m)","Largeur (m)"],hei:["الارتفاع (م)","Height (m)","Hauteur (m)"],
opn:["أبواب/نوافذ (م²)","Doors/windows (m²)","Portes/fenêtres (m²)"],coats:["عدد الطبقات","Coats","Couches"],cov:["التغطية (م²/لتر)","Coverage (m²/L)","Rendement (m²/L)"],
area:["مساحة الجدران: ","Wall area: ","Surface des murs : "],qty:["الكمية: ","Quantity: ","Quantité : "],m2:["م²","m²","m²"],lit:["لتر","L","L"],
margin:["مع هامش 10%","incl. 10% margin","avec marge 10 %"],
camErr:["تعذر تشغيل الكاميرا: ","Camera unavailable: ","Caméra indisponible : "],
saved:["✅ تم الحفظ في الهاتف","✅ Saved to phone","✅ Enregistré sur le téléphone"],
savedLocal:["تم الحفظ في الألبوم فقط","Saved to album only","Enregistré dans l'album seulement"],
saveErr:["تعذر الحفظ: ","Save failed: ","Échec : "],
settings:["الإعدادات","Settings","Paramètres"],lang:["اللغة","Language","Langue"],
album:["ألبوم الصور المحفوظة","Saved images","Images enregistrées"],empty:["لا توجد صور بعد","No images yet","Aucune image"],
delAll:["حذف الكل","Delete all","Tout supprimer"],sure:["اضغط مرة أخرى للتأكيد","Tap again to confirm","Touchez à nouveau pour confirmer"],
catalogs:["الكتالوجات","Catalogues","Catalogues"],
warmL:["أصفر دافئ","Warm","Chaud"],coolL:["أبيض LED بارد","Cool LED","LED froid"],natL:["أبيض طبيعي","Natural","Naturel"]};
const T=k=>S[k][LI[LANG]];
try{let l=localStorage.getItem("lang");if(l&&LI[l]!==undefined)LANG=l}catch(e){}
