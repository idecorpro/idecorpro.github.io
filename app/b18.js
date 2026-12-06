/* b18: home links, language list, new finishes, calculator units */
try{(function(){

/* ---------- 1) home screen links ---------- */
// Live Paint tile = Scan button ; Color Library = catalogue
homeTile=function(k){
 if(k==='lib'){ic16.open('IDECOR');return}
 if(k==='live'){homeGo('scan');return}
 homeGo(k);
};
// Popular colours + Featured collections -> catalogue
homePick=function(code){ic16.open('IDECOR')};
homeCol=function(i){ic16.open('IDECOR',i)};
// every openSheet('cat') (Explore, See All, ☰, colour name) -> catalogue
const _os18=openSheet;
openSheet=function(k){
 if(k==='cat'){ic16.open('IDECOR');return}
 _os18(k);
 if(k==='set')setLangRow();
};

/* ---------- 2) language list ---------- */
function langClose(){let d=document.getElementById('langL');if(d)d.remove()}
function langOpen(){
 langClose();
 let d=document.createElement('div');d.id='langL';d.onclick=e=>{if(e.target===d)langClose()};
 let h='<div class="lbx"><div class="lhd"><b>'+T('chLang')+'</b><button onclick="langClose()">✕</button></div>';
 h+=LANGS.map(l=>'<button class="lit'+(l[0]===LANG?' on':'')+'" onclick="langSet(\''+l[0]+'\')"><span>'+l[1]+'</span><small>'+l[0].toUpperCase()+'</small></button>').join('');
 d.innerHTML=h+'</div>';document.body.appendChild(d);
}
function langSet(l){langClose();if(l!==LANG)setLang(l);if(document.getElementById('cat'))ic16.open()}
function setLangRow(){
 let sb=document.querySelector('#sheet .sb');if(!sb)return;
 let g=sb.querySelector('.g');if(!g)return;
 g.style.flexWrap='wrap';
 g.innerHTML=LANGS.map(l=>'<button class="btn'+(l[0]===LANG?' act':'')+'" style="flex:1 0 30%" onclick="setLang(\''+l[0]+'\');openSheet(\'set\')">'+l[1]+'</button>').join('');
}
window.langOpen=langOpen;window.langClose=langClose;window.langSet=langSet;
nextLang=langOpen;

/* ---------- 3) new finishes ---------- */
function vn(x,y){let xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
 let a=hr(xi,yi),b=hr(xi+1,yi),c=hr(xi,yi+1),d=hr(xi+1,yi+1);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy}
function fbm(x,y){return vn(x,y)*.55+vn(x*2.1,y*2.1)*.3+vn(x*4.3,y*4.3)*.15}
const FIN={
 satin:{c:1.06,sp:.10,tex:(x,y)=>1+(hr(x|0,y|0)-.5)*.015},
 gloss:{c:1.16,sp:.28,tex:()=>1},
 metal:{c:1.22,sp:.22,met:1,tex:(x,y)=>(hr(x|0,y|0)>.985?1.28:1)*(1+.045*Math.sin(y*.9+vn(x*.05,y*.3)*3))},
 velvet:{c:.72,sp:0,tex:(x,y)=>1+(hr(x|0,y|0)-.5)*.05+(vn(x*.15,y*.15)-.5)*.05},
 beton:{c:.95,sp:.03,tex:(x,y)=>1+(fbm(x/38,y/38)-.5)*.24+(hr(x|0,y|0)-.5)*.03},
 marble:{c:1.05,sp:.12,tex:(x,y)=>{let t=Math.abs(Math.sin((x*.6+y)*.035+fbm(x/45,y/45)*6));return .9+.1*Math.pow(t,.35)}}
};
sh=function(g,R,G,B,x,y,k,Yb){
 let Y=.2126*S2L[R]+.7152*S2L[G]+.0722*S2L[B],s;
 if(typeof SM!=='undefined'&&SM>0&&Yb>0)s=Math.pow(Math.max(Y,.002)*g.ri,1-SM)*Math.pow(Math.max(Yb,.002)*g.ri,SM);
 else s=Y*g.ri;
 s=s<.12?.12:(s>3?3:s);
 let F=FIN[g.dec],hl=0;
 if(F){let kk=k||1;s=Math.pow(s,F.c);hl=F.sp*Math.max(0,s-1);s*=F.tex(x/kk,y/kk)}
 else if(g.dec!=='flat')s*=dec2(x,y,g.dec,k);
 let u=g.pl[0]*s,v=g.pl[1]*s,w=g.pl[2]*s;
 if(hl){if(F.met){u+=hl*(g.pl[0]+.15);v+=hl*(g.pl[1]+.15);w+=hl*(g.pl[2]+.15)}else{u+=hl;v+=hl;w+=hl}}
 if(u>.8)u=.8+.2*(1-Math.exp((.8-u)*5));
 if(v>.8)v=.8+.2*(1-Math.exp((.8-v)*5));
 if(w>.8)w=.8+.2*(1-Math.exp((.8-w)*5));
 NR=L2S[(u*4095)|0];NG=L2S[(v*4095)|0];NB=L2S[(w*4095)|0];
};
function mkFinishes(){
 let row=document.getElementById('decRow');if(!row||row.querySelector('[data-fin]'))return;
 let ref=row.querySelector('[data-k="undo"]');
 [['satin','finSat'],['gloss','finGls'],['metal','finMet'],['velvet','finVel'],['beton','finCon'],['marble','finMar']].forEach(f=>{
  let b=document.createElement('button');b.className='btn';b.dataset.k=f[1];b.dataset.fin=f[0];
  b.onclick=function(){setDec(f[0],this)};
  row.insertBefore(b,ref||null);
 });
}

/* ---------- 4) calculator units ---------- */
let UNIT='m';try{UNIT=localStorage.getItem('unit')||'m'}catch(e){}
const LBL={len:'lenF',wid:'widF',hei:'heiF',opn:'opnF',cov:'covF'};
const CONV={cL:3.28084,cW:3.28084,cH:3.28084,cO:10.7639,cV:40.7458};
function setUnit(u,conv){
 if(conv&&u!==UNIT)Object.keys(CONV).forEach(id=>{let e=document.getElementById(id);if(!e||e.value==='')return;let f=u==='ft'?CONV[id]:1/CONV[id];e.value=+(+e.value*f).toFixed(id==='cV'?0:2)});
 UNIT=u;try{localStorage.setItem('unit',u)}catch(e){}
 document.querySelectorAll('#p_cl label[data-k]').forEach(l=>{
  let base=l.dataset.base||l.dataset.k;l.dataset.base=base;
  if(LBL[base])l.dataset.k=u==='ft'?LBL[base]:base;
 });
 let m=document.getElementById('uM'),f=document.getElementById('uF');
 if(m)m.classList.toggle('act',u!=='ft');if(f)f.classList.toggle('act',u==='ft');
 applyLang();
}
window.setUnit=setUnit;
const _calc18=calc;
calc=function(){
 if(UNIT!=='ft'){_calc18();return}
 let L=+$('cL').value,Wd=+$('cW').value,Ht=+$('cH').value,O=+$('cO').value,C=+$('cC').value,V=+$('cV').value||400;
 let a=Math.max(0,2*(L+Wd)*Ht-O),q=a*C/V;
 $('cRes').innerHTML=T('area')+a.toFixed(0)+' '+T('ft2')+'<br>'+T('qty')+q.toFixed(2)+' '+T('galU')+' (~'+(Math.ceil(q*1.1*4)/4)+' '+T('galU')+' '+T('margin')+')';
};
function mkUnits(){
 let p=document.getElementById('p_cl');if(!p||document.getElementById('uM'))return;
 let d=document.createElement('div');d.className='urow';
 d.innerHTML='<span data-k="units"></span><button class="btn" id="uM" onclick="setUnit(\'m\',1)">m² · L</button><button class="btn" id="uF" onclick="setUnit(\'ft\',1)">ft² · gal</button>';
 p.insertBefore(d,p.firstChild);
}

/* ---------- styles, back button, start ---------- */
let st=document.createElement('style');
st.textContent="#langL{position:fixed;inset:0;z-index:600;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center}"+
 "#langL .lbx{width:100%;max-width:520px;background:#111116;border-top:2px solid #D4AF37;border-radius:22px 22px 0 0;padding:14px 14px calc(18px + env(safe-area-inset-bottom,0px))}"+
 "#langL .lhd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;color:#FFD700;font-size:16px}"+
 "#langL .lhd button{background:#1a1a20;border:1px solid #333;color:#eee;border-radius:50%;width:36px;height:36px;font-size:15px}"+
 "#langL .lit{display:flex;width:100%;justify-content:space-between;align-items:center;padding:14px 12px;margin-top:6px;border-radius:12px;border:1px solid #26262d;background:#16161b;color:#F8FAFC;font-size:16px}"+
 "#langL .lit small{opacity:.5;font-size:12px}#langL .lit.on{border-color:#FFD700;background:rgba(255,215,0,.12);color:#FFD700}"+
 ".urow{display:flex;align-items:center;gap:6px;padding-inline-end:40px;margin-bottom:8px;font-size:11px;color:#94A3B8}.urow span{flex:1}.urow .btn{flex:0 0 auto;padding:6px 12px}";
document.head.appendChild(st);

const _ob18=window.onBackJS;
window.onBackJS=function(){
 if(document.getElementById('langL')){langClose();return true}
 return typeof _ob18==='function'?_ob18():false;
};
const _i18=window.onload;
window.onload=function(){
 if(typeof _i18==='function')try{_i18()}catch(e){(window.__iErr=window.__iErr||[]).push('_i18:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};
 mkFinishes();mkUnits();setUnit(UNIT,0);
 const _ob=window.onBackJS;
 window.onBackJS=function(){if(document.getElementById('langL')){langClose();return true}return typeof _ob==='function'?_ob():false};
};
})()}catch(e){window.addEventListener('load',function(){var d=document.createElement('div');d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:999;background:#b00;color:#fff;font-size:12px;padding:6px';d.textContent='b18 error: '+e;document.body.appendChild(d)})}
