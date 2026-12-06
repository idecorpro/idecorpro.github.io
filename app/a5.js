function calc(){
 let L=+$('cL').value,Wd=+$('cW').value,Ht=+$('cH').value,O=+$('cO').value,C=+$('cC').value,V=+$('cV').value||10;
 let a=Math.max(0,2*(L+Wd)*Ht-O),q=a*C/V;
 $('cRes').innerHTML=T('area')+a.toFixed(1)+' '+T('m2')+'<br>'+T('qty')+q.toFixed(1)+' '+T('lit')+' (~'+Math.ceil(q*1.1)+' '+T('lit')+' '+T('margin')+')';
}
function usedRegions(){let s=new Set();for(let i=0;i<mask.length;i++)if(mask[i])s.add(mask[i]);return[...s].map(id=>regions[id])}
function compose(){
 const k=2,cw=W*k,ch=H*k,bar=170,c=document.createElement('canvas');c.width=cw;c.height=ch+bar;
 const g=c.getContext('2d');g.imageSmoothingQuality='high';
 g.filter=canvas.style.filter||'none';g.drawImage(canvas,0,0,cw,ch);g.filter='none';
 if(lightCol!=='transparent'){g.fillStyle=lightCol;g.fillRect(0,0,cw,ch)}
 g.fillStyle='#0B0B0F';g.fillRect(0,ch,cw,bar);g.fillStyle='#D4AF37';g.fillRect(0,ch,cw,5);
 try{let lh=72,lw=LG.width?lh*LG.width/LG.height:300;g.drawImage(LG,24,ch+26,lw,lh)}catch(e){}
 g.textAlign='left';g.fillStyle='#94A3B8';g.font='22px system-ui,sans-serif';
 g.font='21px system-ui,sans-serif';g.fillText('iDecor PRO',24,ch+118);g.fillText(new Date().toLocaleDateString(),24,ch+148);
 let u=usedRegions().slice(0,3);if(!u.length)u=[{code:selC[0],hex:selC[1],dec:selDec,nm:selC[2]}];
 u.forEach((r,i)=>{let y=ch+24+i*46,x=cw*0.42;
  g.fillStyle=r.hex;g.fillRect(x,y,36,36);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x,y,36,36);
  g.fillStyle='#F8FAFC';g.font='bold 22px system-ui,sans-serif';
  g.fillText(r.code+'  '+r.nm[LI[LANG]]+'  '+r.hex+(r.dec!='flat'?'  ['+r.dec+']':''),x+48,y+27,cw-x-60)});
 return c;
}
function thumb(c){let t=document.createElement('canvas');t.width=180;t.height=Math.round(c.height*180/c.width);t.getContext('2d').drawImage(c,0,0,t.width,t.height);return t.toDataURL('image/jpeg',.7)}
function saveImg(){
 let c=compose(),d=c.toDataURL('image/jpeg',0.92),n='iDecor_'+new Date().toISOString().replace(/[-:T]/g,'').slice(0,14)+'.jpg';
 try{if(window.AndroidBridge&&AndroidBridge.saveImage){let r=''+AndroidBridge.saveImage(d.split(',')[1],n);toast(r.indexOf('ok')==0?T('saved'):T('saveErr')+r);return}}catch(e){toast(T('saveErr')+e);return}
 try{let g=JSON.parse(localStorage.getItem('gal')||'[]');g.unshift({name:n,thumb:thumb(c)});localStorage.setItem('gal',JSON.stringify(g.slice(0,40)));toast(T('savedLocal'))}catch(e){toast(T('saveErr')+e)}
}
