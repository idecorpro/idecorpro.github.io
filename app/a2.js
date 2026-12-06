const v=$('v'),canvas=$('arCanvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
const LG=new Image();LG.src=LOGO;
let CUR=0,selC=COLLECTIONS[0].c[0],selDec='flat',mode='ar',isLive=false,baseData=null,showBefore=false,lightCol='transparent';
let mask=new Uint8Array(W*H),regions=[null],last=null,pick={r:216,g:195,b:176,hex:'#D8C3B0'},nearC=selC,_rt=null,_dc=0;
function hex2rgb(h){let n=parseInt(h.replace('#',''),16);return{r:(n>>16)&255,g:(n>>8)&255,b:n&255}}
function rgb2hex(r,g,b){return'#'+[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase()}
let selCol=hex2rgb(selC[1]);
function toast(m){let t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>t.style.display='none',2600)}
function updCol(){$('colName').textContent=COLLECTIONS[CUR].n[LI[LANG]]+' ▾  ·  '+selC[0]+'  '+selC[2][LI[LANG]]}
function showNear(){$('pkName').textContent=T('near')+nearC[2][LI[LANG]]+' ('+nearC[0]+')'}
function applyLang(){
 document.documentElement.lang=LANG;document.documentElement.dir=LANG=='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-k]').forEach(e=>e.textContent=(e.dataset.i?e.dataset.i+' ':'')+T(e.dataset.k));
 $('b_lg').textContent=LANG.toUpperCase();showNear();updCol();setMode(mode);calc();
}
function setLang(l){LANG=l;try{localStorage.setItem("lang",l)}catch(e){}applyLang()}
function nextLang(){setLang({ar:"fr",fr:"en",en:"ar"}[LANG])}
function buildSw(){let c=$('swRow');c.innerHTML='';COLLECTIONS[CUR].c.forEach(x=>{let d=document.createElement('div');d.className='sw'+(x===selC?' act':'');d.style.background=x[1];d.innerHTML='<span>'+x[0]+'</span>';d.onclick=()=>pickColor(x,CUR);c.appendChild(d)})}
function pickColor(x,ci){CUR=ci;selC=x;selCol=hex2rgb(x[1]);buildSw();updCol()}
function setMode(m){
 mode=m;['ar','pk','cl'].forEach(k=>{$('b_'+k).classList.toggle('act',k==m);$('p_'+k).classList.toggle('act',k==m)});
 $('ret').style.display='none';$('hint').textContent=T((isLive&&m!=='cl')?'hLive':m=='ar'?'hAr':m=='pk'?'hPk':'hCl');
}
function setDec(d,b){selDec=d;$('decRow').querySelectorAll('.btn').forEach(x=>x.classList.remove('act'));b.classList.add('act')}
function setLight(c,b){lightCol=c;$('lOv').style.background=c;document.querySelectorAll('.lt').forEach(x=>x.classList.toggle('act',x===b))}
function setBright(x){$('bsV').textContent=x+'%';canvas.style.filter='brightness('+x/100+')'}
function toggleBefore(){showBefore=!showBefore;$('ba').classList.toggle('act',showBefore);render()}
function setSrc(id){['b_rm','b_cm','b_fz'].forEach(k=>$(k).classList.toggle('act',k==id))}
