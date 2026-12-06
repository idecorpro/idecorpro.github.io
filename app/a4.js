function paintAt(sx,sy,id){
 if(!id){let ex=mask[sy*W+sx];
  if(ex&&regions[ex]){Object.assign(regions[ex],{r:selCol.r,g:selCol.g,b:selCol.b,dec:selDec,code:selC[0],hex:selC[1],nm:selC[2]});last={x:sx,y:sy,id:ex};render();return}}
 let f=flood(sx,sy,+$('tol').value);
 if(!id){if(regions.length>=255){regions=[null];mask.fill(0)}
  regions.push({r:selCol.r,g:selCol.g,b:selCol.b,dec:selDec,sl:Math.max(f.lum,30),code:selC[0],hex:selC[1],nm:selC[2]});id=regions.length-1}
 for(let k=0;k<f.px.length;k++)mask[f.px[k]]=id;
 last={x:sx,y:sy,id:id};render();
}
function retol(){
 $('tolV').textContent=$('tol').value;if(!last)return;clearTimeout(_rt);
 _rt=setTimeout(()=>{let L=last;if(!L)return;for(let i=0;i<mask.length;i++)if(mask[i]===L.id)mask[i]=0;paintAt(L.x,L.y,L.id)},50);
}
function undoLast(){if(!last)return;for(let i=0;i<mask.length;i++)if(mask[i]===last.id)mask[i]=0;last=null;render()}
function clearAll(){mask.fill(0);regions=[null];last=null;render()}
function hsh(x,y){let n=Math.sin(x*12.9898+y*78.233)*43758.5453;return n-Math.floor(n)}
function decor(x,y,d){switch(d){
 case 'sable':return 1+(hsh(x>>1,y>>1)-.5)*.2;
 case 'sylvia':return 1+.06*Math.sin(x*.35)-((x%24)<2?.06:0);
 case 'mawj':return 1+.09*Math.sin(x*.05+Math.sin(y*.04)*3);
 case 'astral':{let h=hsh(x,y);return h>.994?1.4:1+(hsh(x>>2,y>>2)-.5)*.1}
 default:return 1}}
function render(){
 if(!baseData)return;
 if(showBefore){ctx.putImageData(baseData,0,0);return}
 let out=ctx.createImageData(W,H),s=baseData.data,t=out.data;
 for(let i=0;i<W*H;i++){let p=i*4,m=mask[i];
  if(m){let g=regions[m],l=0.299*s[p]+0.587*s[p+1]+0.114*s[p+2],f=Math.min(1.3,Math.max(.55,l/g.sl)),k=f*(g.dec==='flat'?1:decor(i%W,(i/W)|0,g.dec));
   t[p]=Math.min(255,g.r*k);t[p+1]=Math.min(255,g.g*k);t[p+2]=Math.min(255,g.b*k)}
  else{t[p]=s[p];t[p+1]=s[p+1];t[p+2]=s[p+2]}
  t[p+3]=255}
 ctx.putImageData(out,0,0);
}
function onTap(e){
 if(!baseData||mode==='cl')return;if(isLive)freezeCam();
 let r=canvas.getBoundingClientRect();
 let x=Math.min(W-1,Math.max(0,Math.floor((e.clientX-r.left)/r.width*W))),y=Math.min(H-1,Math.max(0,Math.floor((e.clientY-r.top)/r.height*H)));
 if(mode==='ar')paintAt(x,y,0);
 else{let i=(y*W+x)*4,d=baseData.data;pick={r:d[i],g:d[i+1],b:d[i+2]};pick.hex=rgb2hex(pick.r,pick.g,pick.b);
  let bd=1e9;COLLECTIONS.forEach(c=>c.c.forEach(z=>{let q=hex2rgb(z[1]),dd=(q.r-pick.r)**2+(q.g-pick.g)**2+(q.b-pick.b)**2;if(dd<bd){bd=dd;nearC=z}}));
  $('pkBox').style.background=pick.hex;$('pkHex').textContent=pick.hex;showNear();
  let ret=$('ret');ret.style.display='flex';ret.style.left=e.clientX+'px';ret.style.top=e.clientY+'px'}
}
function applyPick(){selC=['PICK',pick.hex,['لون ملتقط','Picked colour','Couleur captée']];selCol={r:pick.r,g:pick.g,b:pick.b};buildSw();updCol();setMode('ar')}
