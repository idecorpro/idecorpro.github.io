/* b16 v20: iDecor + JOTUN + RAL + custom, isolated */
try{(function(){
const JOTUN=[
{"code": "1931", "en": "CASHEW", "ar": "كاشو", "hex": "#E3DDCD"},
{"code": "1876", "en": "WILD EARL", "ar": "وايلد أيرل", "hex": "#D4CBB9"},
{"code": "1117", "en": "PEACH SKY", "ar": "بيتش سكاي", "hex": "#EAD0B1"},
{"code": "10411", "en": "SHAMS", "ar": "شمس", "hex": "#E3C4A2"},
{"code": "8124", "en": "MALMO", "ar": "مالمو", "hex": "#E4DCBC"},
{"code": "11228", "en": "FOREST LIGHT", "ar": "فورست لايت", "hex": "#D8C8A2"},
{"code": "12314", "en": "GREY TOUCH", "ar": "جراي تاتش", "hex": "#D8D4CB"},
{"code": "0553", "en": "CHINO", "ar": "شينو", "hex": "#C8C3B8"},
{"code": "7718", "en": "SECRET GREEN", "ar": "سيكرت غرين", "hex": "#D9DDC5"},
{"code": "7386", "en": "PISTACHIO", "ar": "بيستاشيو", "hex": "#C8CDB0"},
{"code": "6167", "en": "SPRING BREEZE", "ar": "سبرينغ بريز", "hex": "#D5E0DC"},
{"code": "6253", "en": "SEA MIST", "ar": "سي مست", "hex": "#BCD0CC"},
{"code": "11130", "en": "SHADE", "ar": "شايد", "hex": "#9D9386"},
{"code": "1939", "en": "SANDBEIGE", "ar": "ساند بيج", "hex": "#B7AD9C"},
{"code": "11175", "en": "ADVENTURE", "ar": "أدفنتشر", "hex": "#A48269"},
{"code": "12074", "en": "PEACHY", "ar": "بيتشي", "hex": "#C2A083"},
{"code": "8625", "en": "KHAKI YELLOW", "ar": "كاكي يلو", "hex": "#AF9E7A"},
{"code": "8583", "en": "EARTHY YELLOW", "ar": "أرثي يلو", "hex": "#CDBC94"},
{"code": "12306", "en": "TENDER GREIGE", "ar": "تندر جريج", "hex": "#908C85"},
{"code": "12078", "en": "COMFORT GREY", "ar": "كومفورت جراي", "hex": "#BEB9AF"},
{"code": "7040", "en": "CYPRESS", "ar": "سايبرس", "hex": "#919D81"},
{"code": "0470", "en": "AVOCADO GREEN", "ar": "أفوكادو غرين", "hex": "#B9BF9B"},
{"code": "6128", "en": "ATHENIAN BLUE", "ar": "أثينيان بلو", "hex": "#8B9B99"},
{"code": "6236", "en": "DARJEELING", "ar": "دارجيلينغ", "hex": "#9BADAB"},
{"code": "12085", "en": "RURAL", "ar": "رورال", "hex": "#B0957A"},
{"code": "20217", "en": "MUTED CORAL", "ar": "ميوتد كورال", "hex": "#BB7D69"},
{"code": "20162", "en": "MELLOW", "ar": "ميلو", "hex": "#8B7367"},
{"code": "4666", "en": "SILKY BLUE", "ar": "سلكي بلو", "hex": "#D2DADB"},
{"code": "5489", "en": "FREE SPIRIT", "ar": "فري سبيرت", "hex": "#6A7E7E"},
{"code": "8596", "en": "SUNNY GREEN", "ar": "صني غرين", "hex": "#D0CCB1"}
];
const RAL_TXT=`
1000|#CCC58F|Green beige
1001|#D1BC8A|Beige
1002|#D2B773|Sand yellow
1003|#F7BA0B|Signal yellow
1004|#E2B007|Golden yellow
1005|#C89F04|Honey yellow
1006|#E1A100|Maize yellow
1007|#E79C00|Daffodil yellow
1011|#AF8A54|Brown beige
1012|#D9C022|Lemon yellow
1013|#E9E5CE|Oyster white
1014|#DFCEA1|Ivory
1015|#EADEBD|Light ivory
1016|#EAF044|Sulfur yellow
1017|#F4B752|Saffron yellow
1018|#F3E03B|Zinc yellow
1019|#A4957D|Grey beige
1020|#9A9464|Olive yellow
1021|#EEC900|Rape yellow
1023|#F0CA00|Traffic yellow
1024|#B89C50|Ochre yellow
1026|#F5FF00|Luminous yellow
1027|#A38C15|Curry
1028|#FFAB00|Melon yellow
1032|#DDB20F|Broom yellow
1033|#FAAB21|Dahlia yellow
1034|#EDAB56|Pastel yellow
1035|#A29985|Pearl beige
1036|#927549|Pearl gold
1037|#EEA205|Sun yellow
2000|#DD7907|Yellow orange
2001|#BE4E20|Red orange
2002|#C63927|Vermilion
2003|#FA842B|Pastel orange
2004|#E75B12|Pure orange
2005|#FF2300|Luminous orange
2007|#FFA421|Luminous bright orange
2008|#F3752C|Bright red orange
2009|#E15501|Traffic orange
2010|#D4652F|Signal orange
2011|#EC7C25|Deep orange
2012|#DB6A50|Salmon orange
2013|#954527|Pearl orange
3000|#AB2524|Flame red
3001|#A02128|Signal red
3002|#A1232B|Carmine red
3003|#8D1D2C|Ruby red
3004|#701F29|Purple red
3005|#5E2028|Wine red
3007|#402225|Black red
3009|#703731|Oxide red
3011|#7E292C|Brown red
3012|#CB8D73|Beige red
3013|#9C322E|Tomato red
3014|#D47479|Antique pink
3015|#E1A6AD|Light pink
3016|#AC4034|Coral red
3017|#D3545F|Rose
3018|#D14152|Strawberry red
3020|#C1121C|Traffic red
3022|#D56D56|Salmon pink
3024|#F70000|Luminous red
3026|#FF0000|Luminous bright red
3027|#B42041|Raspberry red
3028|#E72512|Pure red
3031|#AC323B|Orient red
3032|#711521|Pearl ruby red
3033|#B24C43|Pearl pink
4001|#8A5A83|Red lilac
4002|#933D50|Red violet
4003|#D15B8F|Heather violet
4004|#691639|Claret violet
4005|#83639D|Blue lilac
4006|#992572|Traffic purple
4007|#4A203B|Purple violet
4008|#904684|Signal violet
4009|#A38995|Pastel violet
4010|#C63678|Telemagenta
4011|#8773A1|Pearl violet
4012|#6B6880|Pearl blackberry
5000|#384C70|Violet blue
5001|#1F4764|Green blue
5002|#2B2C7C|Ultramarine blue
5003|#2A3756|Sapphire blue
5004|#1D1F2A|Black blue
5005|#154889|Signal blue
5007|#41678D|Brilliant blue
5008|#313C48|Grey blue
5009|#2E5978|Azure blue
5010|#13447C|Gentian blue
5011|#232C3F|Steel blue
5012|#3481B8|Light blue
5013|#232D53|Cobalt blue
5014|#6C7C98|Pigeon blue
5015|#2874B2|Sky blue
5017|#0E518D|Traffic blue
5018|#21888F|Turquoise blue
5019|#1A5784|Capri blue
5020|#0B4151|Ocean blue
5021|#07737A|Water blue
5022|#2F2A5A|Night blue
5023|#4D668E|Distant blue
5024|#6A93B0|Pastel blue
5025|#296478|Pearl gentian blue
5026|#102C54|Pearl night blue
6000|#327662|Patina green
6001|#28713E|Emerald green
6002|#276235|Leaf green
6003|#4B573E|Olive green
6004|#0E4243|Blue green
6005|#0F4336|Moss green
6006|#40433B|Grey olive
6007|#283424|Bottle green
6008|#35382E|Brown green
6009|#26392F|Fir green
6010|#3E753B|Grass green
6011|#68825B|Reseda green
6012|#31403D|Black green
6013|#797C5A|Reed green
6014|#444337|Yellow olive
6015|#3D403A|Black olive
6016|#026A52|Turquoise green
6017|#468641|May green
6018|#48A43F|Yellow green
6019|#B7D9B1|Pastel green
6020|#354733|Chrome green
6021|#86A47C|Pale green
6022|#3E3C32|Brown olive
6024|#008754|Traffic green
6025|#53753C|Fern green
6026|#005D52|Opal green
6027|#81C0BB|Light green
6028|#2D5546|Pine green
6029|#007243|Mint green
6032|#0F8558|Signal green
6033|#478A84|Mint turquoise
6034|#7FB0B2|Pastel turquoise
6035|#1B542C|Pearl green
6036|#005D4C|Pearl opal green
6037|#25E712|Pure green
6038|#00F700|Luminous green
7000|#7E8B92|Squirrel grey
7001|#8F999F|Silver grey
7002|#817F68|Olive grey
7003|#7A7B6D|Moss grey
7004|#9EA0A1|Signal grey
7005|#6B716F|Mouse grey
7006|#756F61|Beige grey
7008|#746643|Khaki grey
7009|#5B6259|Green grey
7010|#575D57|Tarpaulin grey
7011|#555D61|Iron grey
7012|#596163|Basalt grey
7013|#555548|Brown grey
7015|#51565C|Slate grey
7016|#373F43|Anthracite grey
7021|#2E3234|Black grey
7022|#4B4D46|Umbra grey
7023|#818479|Concrete grey
7024|#474A50|Graphite grey
7026|#374447|Granite grey
7030|#939388|Stone grey
7031|#5D6970|Blue grey
7032|#B9B9A8|Pebble grey
7033|#818979|Cement grey
7034|#939176|Yellow grey
7035|#CBD0CC|Light grey
7036|#9A9697|Platinum grey
7037|#7C7F7E|Dusty grey
7038|#B4B8B0|Agate grey
7039|#6B695F|Quartz grey
7040|#9DA3A6|Window grey
7042|#8F9695|Traffic grey A
7043|#4E5451|Traffic grey B
7044|#BDBDB2|Silk grey
7045|#91969A|Telegrey 1
7046|#82898E|Telegrey 2
7047|#CFD0CF|Telegrey 4
7048|#888175|Pearl mouse grey
8000|#887142|Green brown
8001|#9C6B30|Ochre brown
8002|#7B5141|Signal brown
8003|#80542F|Clay brown
8004|#8F4E35|Copper brown
8007|#6F4A2F|Fawn brown
8008|#6F4F28|Olive brown
8011|#5A3A29|Nut brown
8012|#673831|Red brown
8014|#49392D|Sepia brown
8015|#633A34|Chestnut brown
8016|#4C2F26|Mahogany brown
8017|#44322D|Chocolate brown
8019|#3F3A3A|Grey brown
8022|#211F20|Black brown
8023|#A65E2F|Orange brown
8024|#79553C|Beige brown
8025|#755C49|Pale brown
8028|#4E3B31|Terra brown
8029|#763C28|Pearl copper
9001|#FDF4E3|Cream
9002|#E7EBDA|Grey white
9003|#F4F4F4|Signal white
9004|#282828|Signal black
9005|#0A0A0A|Jet black
9006|#A5A5A5|White aluminium
9007|#8F8F8F|Grey aluminium
9010|#FFFFFF|Pure white
9011|#1C1C1C|Graphite black
9016|#F6F6F6|Traffic white
9017|#1E1E1E|Traffic black
9018|#D7D7D7|Papyrus white
9022|#9C9C9C|Pearl light grey
9023|#828282|Pearl dark grey
`;
const L3=(a,e,f)=>LANG==='ar'?a:LANG==='fr'?f:LANG==='en'?e:((window.TR7&&TR7[e]&&TR7[e][LI[LANG]-3])||e);

/* 1) remove front-camera flip + saturation */
SAT=1;FACING='environment';
satCol=function(c){return c};
flipCam=function(){};
function rmGone(){
 let f=document.getElementById('flipB');if(f)f.remove();
 document.querySelectorAll('input[type=range][max="200"]').forEach(i=>{let p=i.parentElement;if(p&&p.parentElement)p.remove()});
}

/* 2) font: Avenir Next Arabic everywhere (incl. canvas export) */
(function(){
 let s=document.createElement('style');
 s.textContent="*{font-family:'AppFont','AppLatin',system-ui,sans-serif!important}#flipB{display:none!important}"+
 "#cat{position:fixed;inset:0;z-index:250;background:#09090c;color:#eee;overflow:auto;padding:14px;padding-top:calc(14px + env(safe-area-inset-top,0px))}"+
 "#cat h2{margin:0;font-size:18px;color:#FFD700}#cat .hdc{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}"+
 "#cat .tb{display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap}"+
 "#cat .tb button,#cat .x{background:#1a1a20;color:#eee;border:1px solid #333;border-radius:18px;padding:8px 14px;font-size:13px}#cat .tb .on{background:#FFD700;color:#000;border-color:#FFD700}"+
 "#cat input.q{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #333;background:#15151a;color:#eee;margin-bottom:10px;font-size:14px}"+
 "#cat .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}#cat .jsw{display:block!important;border-radius:12px;overflow:hidden;background:#15151a;font-size:11px;text-align:center;padding-bottom:6px;cursor:pointer}"+
 "#cat .jsw{position:relative}#cat .fh{position:absolute;top:4px;inset-inline-end:4px;width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;font-size:14px;line-height:26px;text-decoration:none;text-align:center}#cat .fh.on{color:#FFD700;background:rgba(0,0,0,.7)}"+
 "#cat .jsw:active{outline:2px solid #FFD700}#cat .jsw b,#cat .jsw span{display:block;padding:0 4px}#cat .jsw span{opacity:.75;margin-top:2px}"+
 "#cat .jsw i{display:block!important;width:100%!important;height:64px;margin-bottom:5px}"+
 "#cat .cus label{display:block;font-size:13px;margin:6px 0 8px;opacity:.85}#cat .cr{display:flex;gap:10px}#cat .cr .q{flex:1;margin:0;font-family:monospace!important;text-transform:uppercase}"+
 "#cat input[type=color]{width:52px;height:42px;border:1px solid #333;border-radius:10px;background:#15151a;padding:2px}"+
 "#cat .cpv{display:flex;gap:12px;align-items:flex-start;margin:12px 0;font-size:13px;line-height:1.6}#cat .cpv i{flex:none;width:84px;height:84px;border-radius:14px;border:1px solid #333}"+
 "#cat .mt{display:inline-flex;align-items:center;gap:6px;color:#FFD700;cursor:pointer}#cat .mt s{width:14px;height:14px;border-radius:4px;display:inline-block}"+
 "#cat .ap{width:100%;padding:12px;border-radius:12px;border:0;background:#FFD700;color:#000;font-weight:700;font-size:14px}#cat .ap.sec{background:#1a1a20;color:#FFD700;border:1px solid rgba(255,215,0,.4)}"+
 "#cat h3.cs{color:#FFD700;font-size:15px;margin:16px 2px 10px}#cat h3.cs small{opacity:.5;font-size:11px;font-weight:400}"+
 "#cusCv{width:100%;border-radius:12px;margin-top:10px;touch-action:manipulation}#cat details{background:#15151a;border-radius:12px;margin-bottom:8px;padding:10px 12px}#cat summary{font-weight:700}"+
 "#cat .pr{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid #26262d;font-size:13px}#cat .pr span{opacity:.6;font-size:11px}"+
 "#cat .inf{font-size:12px;opacity:.8;margin-bottom:10px;line-height:1.7}#cat .inf a{color:#FFD700;text-decoration:none}#cat .em{opacity:.5;text-align:center;padding:30px 0}"+
 ".hcat{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:10px;padding:12px;border-radius:14px;border:1px solid rgba(255,215,0,.35);background:#15151a;color:#FFD700;font-size:14px}";
 document.head.appendChild(s);
 let d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');
 if(d&&d.set)Object.defineProperty(CanvasRenderingContext2D.prototype,'font',{get:d.get,set:function(v){d.set.call(this,String(v).replace(/^(.*?\d+(?:\.\d+)?px)\s+.*$/,'$1 AppFont,AppLatin,sans-serif'))}});
 let lk=document.createElement("link");lk.rel="stylesheet";lk.href="fonts/fonts.css";document.head.appendChild(lk);
 if(document.fonts){["400 16px AppFont","700 16px AppFont","400 16px AppLatin","700 16px AppLatin"].forEach(f=>document.fonts.load(f).catch(()=>{}))}
})();

/* 3) catalogue: JOTUN + RAL + custom (HEX / photo sample) */
if(typeof ICO!=='undefined')ICO.book='<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>';
const RAL=RAL_TXT.trim().split('\n').map(l=>{let p=l.split('|');return{code:'RAL '+p[0],en:p[2],ar:p[2],hex:p[1]}});
const PALS={JOTUN:JOTUN,RAL:RAL};
let CAT_TAB='IDECOR',CAT_Q='',CUS_HEX='#C8B79A';
function catEsc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function catIco(n,z){try{return typeof sv==='function'?sv(n,z):''}catch(e){return''}}
function hx2rgb(h){h=h.replace('#','');return{r:parseInt(h.substr(0,2),16),g:parseInt(h.substr(2,2),16),b:parseInt(h.substr(4,2),16)}}
function rgb2hx(r,g,b){return'#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase()}
function normHex(v){v=String(v||'').trim().replace(/^#/,'');if(/^[0-9a-f]{3}$/i.test(v))v=v.split('').map(c=>c+c).join('');return /^[0-9a-f]{6}$/i.test(v)?'#'+v.toUpperCase():null}
/* closest colour (CIE76 in Lab) */
function lab(h){let c=hx2rgb(h),f=v=>{v/=255;return v>.04045?Math.pow((v+.055)/1.055,2.4):v/12.92},R=f(c.r),G=f(c.g),B=f(c.b);
 let X=(R*.4124+G*.3576+B*.1805)/.95047,Y=R*.2126+G*.7152+B*.0722,Z=(R*.0193+G*.1192+B*.9505)/1.08883,t=v=>v>.008856?Math.cbrt(v):7.787*v+16/116;
 return[116*t(Y)-16,500*(t(X)-t(Y)),200*(t(Y)-t(Z))]}
function nearest(hex,list){let a=lab(hex),best=null,bd=1e9;list.forEach(c=>{let b=lab(c.hex),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(d<bd){bd=d;best=c}});return best}
function catName(c){return(LANG==='ar'?c.ar:c.en)}
function nm7(en,ar){let a=[ar||en,en,en];try{let t=window.TR7&&TR7[en];if(t)a=a.concat(t);else a=a.concat([en,en,en,en])}catch(e){a=a.concat([en,en,en,en])}return a}
function catOpen(tab,ci){
 let d=document.getElementById('cat');if(d)d.remove();
 d=document.createElement('div');d.id='cat';if(LANG==='ar')d.dir='rtl';document.body.appendChild(d);catRender(typeof tab==='string'?tab:'IDECOR','');
 if(typeof ci==='number'){let a=document.getElementById('catS'+ci);if(a)setTimeout(()=>a.scrollIntoView(),30)}
}
function catClose(){let d=document.getElementById('cat');if(d)d.remove()}
function catRender(tab,q){
 CAT_TAB=tab;CAT_Q=q||'';
 let d=document.getElementById('cat');if(!d)return;
 let tabs=[['IDECOR','iDecor'],['JOTUN','JOTUN'],['RAL','RAL'],['CUSTOM',L3('لون خاص','Custom','Personnalisé')]];
 let h='<div class="hdc"><h2>'+L3('كتالوجات الألوان','Colour catalogues','Nuanciers')+'</h2><button class="x" onclick="ic16.close()">✕</button></div>';
 h+='<div class="tb">'+tabs.map(t=>'<button class="'+(t[0]===tab?'on':'')+'" onclick="ic16.render(\''+t[0]+'\',\'\')">'+t[1]+'</button>').join('')+'</div>';
 if(tab!=='CUSTOM')h+='<input class="q" id="catQ" type="search" placeholder="'+L3('بحث بالاسم أو الرقم...','Search name or code...','Rechercher nom ou code...')+'" value="'+catEsc(CAT_Q)+'">';
 h+='<div id="catB"></div>';
 d.innerHTML=h;
 let qi=document.getElementById('catQ');if(qi)qi.oninput=e=>{CAT_Q=e.target.value;catBody()};
 catBody();
}
function catBody(){
 let b=document.getElementById('catB');if(!b)return;
 if(CAT_TAB==='CUSTOM'){cusBody(b);return}
 let q=CAT_Q.trim().toLowerCase();
 if(CAT_TAB==='IDECOR'){
  let h='<div class="inf">'+L3('اضغط على اللون لتطبيقه على الجدار','Tap a colour to apply it to the wall','Touchez une couleur pour l\'appliquer au mur')+'</div>',n=0;
  COLLECTIONS.forEach((c,ci)=>{
   let L=c.c.map((x,xi)=>[x,xi]).filter(p=>!q||p[0][0].toLowerCase().includes(q)||p[0][2].some(t=>String(t).toLowerCase().includes(q)));
   if(!L.length)return;n+=L.length;
   h+='<h3 class="cs" id="catS'+ci+'">'+catEsc(c.n[LI[LANG]]||c.n[1])+' <small>'+c.c.length+'</small></h3><div class="g">'+L.map(p=>'<div class="jsw" onclick="ic16.pickOP('+ci+','+p[1]+')"><i style="background:'+p[0][1]+'"></i><u class="fh'+(window.FV&&FV.has(p[0][0])?' on':'')+'" onclick="event.stopPropagation();ic16.favOP('+ci+','+p[1]+',this)">♥</u><b>'+p[0][0]+'</b><span>'+catEsc(p[0][2][LI[LANG]]||p[0][2][1])+'</span></div>').join('')+'</div>';
  });
  if(!n)h+='<div class="em">'+L3('لا توجد نتائج','No results','Aucun résultat')+'</div>';
  b.innerHTML=h;return;
 }
 let L=PALS[CAT_TAB].filter(c=>!q||c.code.toLowerCase().includes(q)||c.en.toLowerCase().includes(q)||c.ar.includes(q));
 let h='<div class="inf">'+L3('اضغط على اللون لتطبيقه على الجدار','Tap a colour to apply it to the wall','Touchez une couleur pour l\'appliquer au mur')+(CAT_TAB==='RAL'?' · '+L3('ألوان تقريبية على الشاشة','On-screen colours are approximate','Couleurs approximatives à l\'écran'):'')+'</div>';
 h+='<div class="g">'+L.map(c=>'<div class="jsw" onclick="ic16.pick(\''+CAT_TAB+'\',\''+c.code+'\')"><i style="background:'+c.hex+'"></i><u class="fh'+(window.FV&&FV.has((CAT_TAB==='JOTUN'?'JOTUN ':'')+c.code)?' on':'')+'" onclick="event.stopPropagation();ic16.favP(\''+CAT_TAB+'\',\''+c.code+'\',this)">♥</u><b>'+c.code.replace('RAL ','')+'</b><span>'+catEsc(catName(c))+'</span></div>').join('')+'</div>';
 if(!L.length)h+='<div class="em">'+L3('لا توجد نتائج','No results','Aucun résultat')+'</div>';
 b.innerHTML=h;
}
function cusBody(b){
 let h='<div class="cus"><label>'+L3('اكتب كود اللون (HEX)','Enter a colour code (HEX)','Entrez un code couleur (HEX)')+'</label>';
 h+='<div class="cr"><input class="q" id="cusHex" maxlength="7" value="'+CUS_HEX+'" autocomplete="off" spellcheck="false"><input type="color" id="cusCol" value="'+CUS_HEX.toLowerCase()+'"></div>';
 h+='<div class="cpv" id="cusPv"></div>';
 h+='<button class="ap" onclick="ic16.applyCus()">'+L3('تطبيق على الجدار','Apply to wall','Appliquer au mur')+'</button>';
 h+='<label style="margin-top:18px">'+L3('أو التقط اللون من صورة عيّنة','Or pick the colour from a sample photo','Ou prélevez la couleur sur une photo')+'</label>';
 h+='<button class="ap sec" onclick="document.getElementById(\'cusFile\').click()">'+L3('اختر صورة','Choose photo','Choisir une photo')+'</button>';
 h+='<input type="file" id="cusFile" accept="image/*" style="display:none">';
 h+='<canvas id="cusCv" style="display:none"></canvas><div class="inf" id="cusTip" style="display:none">'+L3('اضغط على الصورة لأخذ اللون','Tap the photo to sample the colour','Touchez la photo pour prélever la couleur')+'</div></div>';
 b.innerHTML=h;
 let hx=document.getElementById('cusHex'),cc=document.getElementById('cusCol');
 hx.oninput=()=>{let v=normHex(hx.value);if(v){CUS_HEX=v;cc.value=v.toLowerCase();cusPv()}};
 cc.oninput=()=>{CUS_HEX=cc.value.toUpperCase();hx.value=CUS_HEX;cusPv()};
 document.getElementById('cusFile').onchange=e=>{let f=e.target.files&&e.target.files[0];if(f)cusLoad(f)};
 cusPv();
}
function cusPv(){
 let p=document.getElementById('cusPv');if(!p)return;
 let j=nearest(CUS_HEX,JOTUN),r=nearest(CUS_HEX,RAL);
 p.innerHTML='<i style="background:'+CUS_HEX+'"></i><div><b>'+CUS_HEX+'</b><br><small>'+L3('الأقرب','Closest','Le plus proche')+':</small><br>'+
  '<span class="mt" onclick="ic16.pick(\'JOTUN\',\''+j.code+'\')"><s style="background:'+j.hex+'"></s>JOTUN '+j.code+' '+catEsc(catName(j))+'</span><br>'+
  '<span class="mt" onclick="ic16.pick(\'RAL\',\''+r.code+'\')"><s style="background:'+r.hex+'"></s>'+r.code+' '+catEsc(r.en)+'</span></div>';
}
function cusLoad(f){
 let img=new Image(),u=URL.createObjectURL(f);
 img.onload=()=>{
  let cv=document.getElementById('cusCv');if(!cv)return;
  let w=Math.min(1000,img.width),s=w/img.width;cv.width=w;cv.height=Math.round(img.height*s);
  let x=cv.getContext('2d');x.drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(u);
  cv.style.display='block';document.getElementById('cusTip').style.display='block';
  cv.onclick=e=>{
   let r=cv.getBoundingClientRect(),px=Math.round((e.clientX-r.left)*cv.width/r.width),py=Math.round((e.clientY-r.top)*cv.height/r.height);
   let R=5,x0=Math.max(0,px-R),y0=Math.max(0,py-R),d=x.getImageData(x0,y0,Math.min(cv.width-x0,2*R+1),Math.min(cv.height-y0,2*R+1)).data,t=[0,0,0],n=0;
   for(let i=0;i<d.length;i+=4){t[0]+=d[i];t[1]+=d[i+1];t[2]+=d[i+2];n++}
   if(!n)return;CUS_HEX=rgb2hx(t[0]/n,t[1]/n,t[2]/n);
   document.getElementById('cusHex').value=CUS_HEX;document.getElementById('cusCol').value=CUS_HEX.toLowerCase();cusPv();
  };
 };
 img.src=u;
}
function applyX(x){
 catClose();
 try{pickColor(x,typeof CUR==='number'?CUR:0)}catch(e){try{selCol=hx2rgb(x[1]);updCol();render()}catch(e2){}}
 try{toast(x[0]+'  '+(x[2][LI[LANG]]||x[2][1]))}catch(e){}
}
function palX(pal,code){
 let c=(PALS[pal]||[]).find(x=>x.code===code);if(!c)return null;
 return[(pal==='JOTUN'?'JOTUN ':'')+c.code,c.hex,pal==='JOTUN'?nm7(c.en,c.ar):[c.en,c.en,c.en,c.en,c.en,c.en,c.en]];
}
function favP(pal,code,el){let x=palX(pal,code);if(x&&window.FV){let on=FV.toggle(x);if(el)el.classList.toggle('on',on)}}
function favOP(ci,xi,el){let x=COLLECTIONS[ci].c[xi];if(x&&window.FV){let on=FV.toggle(x);if(el)el.classList.toggle('on',on)}}
function catPick(pal,code){
 let c=(PALS[pal]||[]).find(x=>x.code===code);if(!c)return;
 applyX([(pal==='JOTUN'?'JOTUN ':'')+c.code,c.hex,pal==='JOTUN'?nm7(c.en,c.ar):[c.en,c.en,c.en,c.en,c.en,c.en,c.en]]);
}
function pickOP(ci,xi){catClose();try{pickColor(COLLECTIONS[ci].c[xi],ci)}catch(e){}}
function applyCus(){applyX([CUS_HEX,CUS_HEX,[CUS_HEX,CUS_HEX,CUS_HEX,CUS_HEX,CUS_HEX,CUS_HEX,CUS_HEX]])}
window.PALS16=PALS;window.ic16={open:catOpen,render:catRender,close:catClose,pick:catPick,pickOP:pickOP,favP:favP,favOP:favOP,applyCus:applyCus,count:()=>JOTUN.length+RAL.length};

/* 4) entry points: home screen button + header icon */
if(typeof homeHtml==='function'){
 const _hh16=homeHtml;
 homeHtml=function(){return _hh16()+'<button class="hcat" onclick="ic16.open()">'+catIco('book',18)+'<span>'+L3('كتالوجات الألوان','Colour catalogues','Nuanciers')+'</span></button>'};
}
function mkCatBtn(){
 if(document.getElementById('catHB'))return;
 let g=document.querySelector('.hd button:last-child');if(!g)return;
 let b=document.createElement('button');b.id='catHB';b.className=g.className;b.innerHTML=catIco('book',20)||'📚';b.onclick=catOpen;
 g.parentNode.insertBefore(b,g);
}

/* 5) Android back button: close catalogue first */
function hookBack(){
 const _ob=window.onBackJS;
 window.onBackJS=function(){
  if(document.getElementById('cat')){catClose();return true}
  return typeof _ob==='function'?_ob():false;
 };
}

const _i16=window.onload;
window.onload=function(){
 if(typeof _i16==='function')try{_i16()}catch(e){(window.__iErr=window.__iErr||[]).push('_i16:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};
 rmGone();mkCatBtn();hookBack();
 setTimeout(rmGone,300);
};
})()}catch(e){
 window.addEventListener('load',function(){var d=document.createElement('div');d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:999;background:#b00;color:#fff;font-size:12px;padding:6px';d.textContent='b16 error: '+e;document.body.appendChild(d);setTimeout(function(){d.remove()},8000)});
}
