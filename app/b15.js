const ICO={
paint:'<rect width="16" height="6" x="2" y="2" rx="2"/><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect width="4" height="6" x="8" y="16" rx="1"/>',
picker:'<path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"/>',
calc:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8"/><path d="M16 14v4"/><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>',
room:'<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/><path d="M4 18v2"/><path d="M20 18v2"/>',
camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
freeze:'<path d="M2 12h20"/><path d="M12 2v20"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/>',
gallery:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"/>',
trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
sparkle:'<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
video:'<path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98"/><path d="M15.41 6.51l-6.82 3.98"/>'};
const sv=(n,s)=>'<svg viewBox="0 0 24 24" width="'+(s||18)+'" height="'+(s||18)+'" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+ICO[n]+'</svg>';
applyLang=function(){
 document.documentElement.lang=LANG;document.documentElement.dir=LANG=='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-k]').forEach(e=>{
  let l=T(e.dataset.k);
  if(e.dataset.ic){e.innerHTML=sv(e.dataset.ic,16)+'<span>'+l+'</span>';e.classList.add('ib2')}
  else e.textContent=(e.dataset.i?e.dataset.i+' ':'')+l;
 });
 let g=$('b_lg');if(g){g.classList.add('ib2');g.innerHTML=sv('globe',15)+'<span>'+LANG.toUpperCase()+'</span>'}
 showNear();updCol();setMode(mode);calc();
 if(typeof tabsRefresh==='function')tabsRefresh();
 if(typeof homeOn==='function'&&homeOn())homeShow();
 let t=$('tut');if(t&&t.style.display==='block')tutRender();
};
const _hh15=homeHtml;
homeHtml=function(){
 let h=_hh15(),b='<button class="hib hl" onclick="nextLang()">'+sv('globe',17)+'<b>'+LANG.toUpperCase()+'</b></button><button class="hib" onclick="openSheet(\'set\')">'+sv('gear',20)+'</button>';
 return h.replace(/<button class="hib" onclick="openSheet\('set'\)">[^<]*<\/button>/,'<div class="hbt">'+b+'</div>');
};
const _tr15=tutRender;
tutRender=function(){
 _tr15();
 if(TI===0){let t=$('tut');if(t)t.insertAdjacentHTML('beforeend','<button class="tskip tlang ib2" onclick="nextLang()">'+sv('globe',15)+'<span>'+LANG.toUpperCase()+'</span></button>')}
};
function fixBtns(){
 const M={127891:'help',128465:'trash',128228:'share'};
 document.querySelectorAll('#sheet button').forEach(b=>{
  let t=b.textContent.trim(),cp=t?t.codePointAt(0):0;
  if(M[cp]&&!b.querySelector('svg')){
   let l=t.slice(String.fromCodePoint(cp).length).replace(/^\uFE0F/,'').trim();
   b.classList.add('ib2');b.innerHTML=sv(M[cp],16)+(l?'<span>'+l+'</span>':'');
  }
 });
}
const _os15=openSheet;
openSheet=function(k){_os15(k);fixBtns()};
const _vi15=viewImg;
viewImg=function(n){_vi15(n);fixBtns()};
window.onBackJS=function(){
 let t=$('tut');if(t&&t.style.display==='block'){tutEnd();return true}
 let s=$('sheet');if(s&&s.style.display==='block'){closeSheet();return true}
 if(typeof LV!=='undefined'&&LV.on){lvStop();return true}
 if(typeof homeOn==='function'&&!homeOn()){homeShow();return true}
 return false;
};
function bootOff(){let b=$('boot');if(b)b.remove()}
const _i15=window.onload;
window.onload=function(){
 try{_i15()}catch(e){(window.__iErr=window.__iErr||[]).push('_i15:'+(e&&e.stack?String(e.stack).split('\n').slice(0,4).join('\n'):e))};
 let s=document.createElement('style');
 s.textContent=`.btn.ib2{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding-left:4px;padding-right:4px}
.btn.ib2 svg,.tskip.ib2 svg{flex:none}
.hbt{display:flex;gap:8px;align-items:center}
.hib.hl{width:auto;padding:0 13px;border-radius:21px;display:flex;align-items:center;gap:6px;font-size:12px;color:#FFD700}
.hib svg{display:block;margin:auto}
.tlang{right:auto;left:16px;display:flex;align-items:center;gap:6px}
html[dir=rtl] .tlang{left:auto;right:16px}
.bsi{color:#FFD700;display:flex;justify-content:center}
#ba svg{color:#FFD700}
.ib svg{display:block;margin:auto}`;
 document.head.appendChild(s);
 [['#b_ar','paint'],['#b_pk','picker'],['#b_cl','calc'],['[data-k="save"]','save'],['#b_rm','room'],['#b_cm','camera'],['#b_fz','freeze'],['#b_gl','gallery'],['[data-k="undo"]','undo'],['[data-k="clear"]','trash'],['#b_an','sparkle'],['#b_lv','video']].forEach(m=>{let e=document.querySelector(m[0]);if(e){e.dataset.ic=m[1];e.dataset.i=''}});
 let hg=document.querySelector('.hd button:last-child');if(hg)hg.innerHTML=sv('gear',20);
 let bs=$('bs');if(bs&&bs.firstChild&&bs.firstChild.nodeType===3){bs.removeChild(bs.firstChild);bs.insertAdjacentHTML('afterbegin','<div class="bsi">'+sv('sun',20)+'</div>')}
 let ba=$('ba');if(ba)ba.innerHTML=sv('eye',22)+'<br><span data-k="before"></span>';
 applyLang();bootOff();
};
