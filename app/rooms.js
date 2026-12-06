/* 10 illustrated rooms (SVG) — replace with real photos: assets/inspo/1.jpg … 10.jpg */
const ROOMS=(function(){
const VP=[300,340];
function shell(o){
 let w=o.wall,f=o.floor||'#B08A64',c=o.ceil||'#F4F1EC',s='';
 s+='<defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+f+'" stop-opacity=".85"/><stop offset="1" stop-color="'+f+'"/></linearGradient>'+
   '<radialGradient id="lt" cx="'+(o.lx||.3)+'" cy=".35" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient>'+
   '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CC9EA"/><stop offset="1" stop-color="#DCEFF8"/></linearGradient></defs>';
 s+='<polygon points="0,0 600,0 510,150 90,150" fill="'+c+'"/>';
 s+='<rect x="90" y="150" width="420" height="410" fill="'+w+'"/>';
 s+='<polygon points="0,0 90,150 90,560 0,800" fill="'+w+'"/><polygon points="0,0 90,150 90,560 0,800" fill="#000" opacity=".13"/>';
 s+='<polygon points="600,0 510,150 510,560 600,800" fill="'+w+'"/><polygon points="600,0 510,150 510,560 600,800" fill="#000" opacity=".2"/>';
 s+='<polygon points="90,560 510,560 600,800 0,800" fill="url(#fl)"/>';
 if(o.tiles){for(let i=1;i<6;i++){let y=560+i*i*9.6;let t=(y-560)/240,x0=90-90*t,x1=510+90*t;s+='<line x1="'+x0+'" y1="'+y+'" x2="'+x1+'" y2="'+y+'" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>'}
  for(let i=0;i<=8;i++){let xb=90+i*52.5,xf=xb+(xb-300)*.75;s+='<line x1="'+xb+'" y1="560" x2="'+xf+'" y2="800" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>'}}
 else for(let i=0;i<=10;i++){let xb=90+i*42,xf=xb+(xb-300)*.75;s+='<line x1="'+xb+'" y1="560" x2="'+xf+'" y2="800" stroke="#000" stroke-opacity=".12" stroke-width="2"/>'}
 s+='<rect x="90" y="548" width="420" height="12" fill="#fff" opacity=".85"/>';
 s+='<polygon points="0,780 90,553 90,560 0,800" fill="#fff" opacity=".7"/><polygon points="600,780 510,553 510,560 600,800" fill="#fff" opacity=".6"/>';
 return s;
}
function finish(){return'<rect width="600" height="800" fill="url(#lt)"/>'}
function plant(x,y,s){s=s||1;return'<g transform="translate('+x+','+y+') scale('+s+')"><path d="M-22 0h44l-6 46h-32z" fill="#E7E1D6"/><g fill="#4F7A52"><ellipse cx="0" cy="-30" rx="12" ry="34"/><ellipse cx="-20" cy="-20" rx="10" ry="28" transform="rotate(-30)"/><ellipse cx="20" cy="-20" rx="10" ry="28" transform="rotate(30)"/><ellipse cx="-6" cy="-52" rx="8" ry="22" transform="rotate(-12)"/></g></g>'}
function frame(x,y,w,h,c){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#2B2B2B"/><rect x="'+(x+7)+'" y="'+(y+7)+'" width="'+(w-14)+'" height="'+(h-14)+'" fill="'+(c||'#EDE7DC')+'"/><circle cx="'+(x+w*.62)+'" cy="'+(y+h*.42)+'" r="'+(h*.16)+'" fill="#C8875F" opacity=".8"/><path d="M'+(x+7)+' '+(y+h-7)+'l'+(w*.35)+' '+(-h*.4)+'l'+(w*.3)+' '+(h*.4)+'z" fill="#6E8B74" opacity=".8"/>'}
function win(x,y,w,h){return'<rect x="'+(x-8)+'" y="'+(y-8)+'" width="'+(w+16)+'" height="'+(h+16)+'" fill="#F7F5F1"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#sky)"/><rect x="'+(x+w/2-3)+'" y="'+y+'" width="6" height="'+h+'" fill="#F7F5F1"/><rect x="'+x+'" y="'+(y+h*.45)+'" width="'+w+'" height="6" fill="#F7F5F1"/>'}
function lamp(x,y,c){return'<line x1="'+x+'" y1="0" x2="'+x+'" y2="'+y+'" stroke="#222" stroke-width="2"/><path d="M'+(x-26)+' '+(y+30)+'q26 -44 52 0z" fill="'+(c||'#1F1F1F')+'"/><ellipse cx="'+x+'" cy="'+(y+31)+'" rx="14" ry="4" fill="#FFE9A8"/>'}
const R=[
 {n:["غرفة جلوس","Living room","Salon","Sala de estar","Oturma odası","Wohnzimmer","Sala de estar"],wall:'#D8C3B0',d:o=>
  win(120,200,110,170)+frame(300,215,150,105)+'<ellipse cx="300" cy="700" rx="240" ry="55" fill="#CFC6B8"/>'+
  '<rect x="150" y="470" width="300" height="120" rx="18" fill="#3E4A5C"/><rect x="150" y="430" width="300" height="70" rx="20" fill="#465468"/><rect x="132" y="470" width="36" height="110" rx="14" fill="#38445A"/><rect x="432" y="470" width="36" height="110" rx="14" fill="#38445A"/>'+
  '<rect x="185" y="445" width="70" height="50" rx="10" fill="#E8C9A0"/><rect x="345" y="445" width="70" height="50" rx="10" fill="#C9A27A"/>'+
  '<rect x="210" y="640" width="180" height="16" rx="6" fill="#8A6A4E"/><rect x="225" y="656" width="10" height="40" fill="#5E4836"/><rect x="365" y="656" width="10" height="40" fill="#5E4836"/>'+plant(500,560,1.1)},
 {n:["غرفة نوم","Bedroom","Chambre","Dormitorio","Yatak odası","Schlafzimmer","Quarto"],wall:'#8FA394',d:o=>
  frame(235,200,130,95,'#F1ECE3')+'<rect x="180" y="370" width="240" height="140" rx="16" fill="#EDE6DA"/>'+
  '<polygon points="170,500 430,500 470,700 130,700" fill="#F6F2EA"/><polygon points="160,580 440,580 470,700 130,700" fill="#C9B79C"/>'+
  '<rect x="200" y="470" width="90" height="45" rx="14" fill="#fff"/><rect x="310" y="470" width="90" height="45" rx="14" fill="#fff"/>'+
  '<rect x="105" y="480" width="60" height="70" fill="#7A5C43"/><rect x="435" y="480" width="60" height="70" fill="#7A5C43"/>'+
  '<rect x="128" y="440" width="14" height="40" fill="#D9C7A8"/><path d="M115 410h40l-8 32h-24z" fill="#F5E6C8"/><rect x="458" y="440" width="14" height="40" fill="#D9C7A8"/><path d="M445 410h40l-8 32h-24z" fill="#F5E6C8"/>'},
 {n:["مكتب منزلي","Home office","Bureau","Despacho","Ev ofisi","Homeoffice","Escritório"],wall:'#5C768D',lx:.7,d:o=>
  '<rect x="120" y="230" width="150" height="10" fill="#E9E2D6"/><rect x="120" y="300" width="150" height="10" fill="#E9E2D6"/>'+
  '<rect x="130" y="196" width="18" height="34" fill="#C8875F"/><rect x="150" y="204" width="14" height="26" fill="#EDE7DC"/><rect x="166" y="200" width="16" height="30" fill="#3F5F52"/><circle cx="235" cy="285" r="15" fill="#E7E1D6"/>'+
  '<rect x="160" y="470" width="300" height="14" fill="#C9A77E"/><rect x="170" y="484" width="10" height="90" fill="#333"/><rect x="440" y="484" width="10" height="90" fill="#333"/>'+
  '<rect x="270" y="380" width="120" height="78" rx="6" fill="#1D1F24"/><rect x="276" y="386" width="108" height="64" fill="#5F87A8"/><rect x="322" y="458" width="16" height="12" fill="#1D1F24"/>'+
  '<rect x="250" y="520" width="110" height="80" rx="16" fill="#2E2E33"/><rect x="262" y="600" width="86" height="14" rx="6" fill="#2E2E33"/><rect x="300" y="614" width="10" height="60" fill="#222"/><ellipse cx="305" cy="690" rx="50" ry="10" fill="#222"/>'+plant(480,560)},
 {n:["مطبخ","Kitchen","Cuisine","Cocina","Mutfak","Küche","Cozinha"],wall:'#EAE0D0',d:o=>
  '<rect x="90" y="180" width="150" height="120" fill="#3F5F52"/><rect x="360" y="180" width="150" height="120" fill="#3F5F52"/><line x1="165" y1="180" x2="165" y2="300" stroke="#2F4A40" stroke-width="3"/><line x1="435" y1="180" x2="435" y2="300" stroke="#2F4A40" stroke-width="3"/>'+
  win(255,200,90,120)+'<rect x="90" y="430" width="420" height="16" fill="#E8E4DD"/><rect x="90" y="446" width="420" height="104" fill="#3F5F52"/>'+
  [0,1,2,3,4].map(i=>'<line x1="'+(90+i*84)+'" y1="446" x2="'+(90+i*84)+'" y2="550" stroke="#2F4A40" stroke-width="3"/><rect x="'+(120+i*84)+'" y="470" width="24" height="5" rx="2" fill="#C9A77E"/>').join('')+
  '<rect x="270" y="418" width="60" height="12" rx="4" fill="#B9BEC4"/><path d="M300 380q0 -20 18 -20" stroke="#B9BEC4" stroke-width="5" fill="none"/>'+plant(200,412,.6)},
 {n:["غرفة أطفال","Kids' room","Chambre d'enfant","Habitación infantil","Çocuk odası","Kinderzimmer","Quarto infantil"],wall:'#B8D3DA',d:o=>
  [[150,210],[200,260],[420,220],[460,290],[360,180]].map(p=>'<path transform="translate('+p[0]+','+p[1]+')" d="M0 -12l3.5 7.6 8.3 1-6.1 5.7 1.6 8.2L0 6.4l-7.3 4.1 1.6-8.2-6.1-5.7 8.3-1z" fill="#F7D774"/>').join('')+
  '<rect x="130" y="440" width="200" height="100" rx="14" fill="#F4F1EC"/><rect x="130" y="420" width="16" height="140" fill="#E8B4A0"/><rect x="314" y="420" width="16" height="140" fill="#E8B4A0"/><rect x="146" y="460" width="168" height="40" rx="10" fill="#F2B8A2"/>'+
  '<rect x="380" y="400" width="110" height="150" fill="#F7F5F1"/><rect x="380" y="448" width="110" height="6" fill="#DDD"/><rect x="380" y="498" width="110" height="6" fill="#DDD"/>'+
  '<circle cx="405" cy="430" r="12" fill="#E86F5A"/><rect x="430" y="420" width="22" height="24" fill="#5C9BD1"/><rect x="398" y="470" width="26" height="26" fill="#F2C14E"/><circle cx="460" cy="484" r="12" fill="#7BC47F"/>'+
  '<ellipse cx="300" cy="700" rx="170" ry="45" fill="#F2C14E" opacity=".8"/><ellipse cx="300" cy="700" rx="110" ry="28" fill="#E86F5A" opacity=".7"/>'},
 {n:["غرفة طعام","Dining room","Salle à manger","Comedor","Yemek odası","Esszimmer","Sala de jantar"],wall:'#B86B52',d:o=>
  lamp(250,250,'#1F1F1F')+lamp(350,250,'#1F1F1F')+frame(220,190,160,70,'#F3E9DA')+
  '<rect x="120" y="470" width="360" height="70" fill="#5B4232"/><rect x="120" y="470" width="360" height="8" fill="#6E5240"/>'+
  '<polygon points="170,560 430,560 470,610 130,610" fill="#7A5C43"/><rect x="150" y="610" width="12" height="80" fill="#5E4836"/><rect x="438" y="610" width="12" height="80" fill="#5E4836"/>'+
  [180,270,330,420].map(x=>'<rect x="'+(x-20)+'" y="510" width="40" height="70" rx="8" fill="#E9E2D6"/>').join('')+
  '<ellipse cx="300" cy="552" rx="34" ry="8" fill="#F4F1EC"/><circle cx="300" cy="540" r="10" fill="#C8875F"/>'},
 {n:["ركن القراءة","Reading nook","Coin lecture","Rincón de lectura","Okuma köşesi","Leseecke","Canto de leitura"],wall:'#3E5F7A',lx:.25,d:o=>
  '<rect x="350" y="200" width="150" height="350" fill="#E9E2D6"/>'+[0,1,2,3].map(i=>'<rect x="350" y="'+(270+i*70)+'" width="150" height="8" fill="#D4CBBE"/>'+[0,1,2,3,4,5].map(j=>'<rect x="'+(360+j*22)+'" y="'+(222+i*70+(j%2)*6)+'" width="16" height="'+(48-(j%2)*6)+'" fill="'+['#C8875F','#3F5F52','#E8C9A0','#8A6A4E','#5C768D','#B86B52'][(i+j)%6]+'"/>').join('')).join('')+
  '<rect x="140" y="430" width="160" height="150" rx="40" fill="#D4A72C"/><rect x="160" y="500" width="120" height="70" rx="16" fill="#E2B73E"/><rect x="128" y="470" width="40" height="110" rx="18" fill="#C79A25"/><rect x="272" y="470" width="40" height="110" rx="18" fill="#C79A25"/>'+
  '<line x1="110" y1="300" x2="110" y2="600" stroke="#222" stroke-width="5"/><path d="M85 300h50l-10 -50h-30z" fill="#F5E6C8"/><ellipse cx="110" cy="605" rx="26" ry="7" fill="#222"/>'},
 {n:["قاعة اجتماعات","Meeting room","Salle de réunion","Sala de reuniones","Toplantı odası","Besprechungsraum","Sala de reuniões"],wall:'#D9CFC1',lx:.5,d:o=>
  '<rect x="200" y="210" width="200" height="115" rx="6" fill="#1D1F24"/><rect x="208" y="218" width="184" height="99" fill="#2E4A63"/><rect x="230" y="245" width="60" height="8" fill="#D4AF37"/><rect x="230" y="262" width="120" height="6" fill="#9DB4C8"/><rect x="230" y="275" width="100" height="6" fill="#9DB4C8"/>'+
  '<polygon points="200,520 400,520 470,680 130,680" fill="#EDE7DC"/><polygon points="130,680 470,680 470,692 130,692" fill="#C9C1B3"/>'+
  [[175,540],[240,540],[360,540],[425,540]].map(p=>'<rect x="'+(p[0]-22)+'" y="'+(p[1]-60)+'" width="44" height="60" rx="10" fill="#2E2E33"/>').join('')+
  [[120,640],[480,640]].map(p=>'<rect x="'+(p[0]-26)+'" y="'+(p[1]-70)+'" width="52" height="70" rx="12" fill="#2E2E33"/>').join('')+plant(520,560,.9)},
 {n:["حمّام","Bathroom","Salle de bain","Baño","Banyo","Badezimmer","Banheiro"],wall:'#DCE8EA',floor:'#C9CED2',tiles:1,lx:.5,d:o=>
  '<ellipse cx="300" cy="300" rx="85" ry="95" fill="#C9A77E"/><ellipse cx="300" cy="300" rx="76" ry="86" fill="#EAF2F5"/><path d="M250 260q30 -40 70 -20" stroke="#fff" stroke-width="8" fill="none" opacity=".7"/>'+
  '<rect x="190" y="430" width="220" height="16" fill="#F4F1EC"/><rect x="200" y="446" width="200" height="90" fill="#8A6A4E"/><line x1="300" y1="446" x2="300" y2="536" stroke="#6E5240" stroke-width="3"/><ellipse cx="300" cy="432" rx="50" ry="8" fill="#fff"/>'+
  '<path d="M300 420v-18h16" stroke="#B9BEC4" stroke-width="5" fill="none"/>'+
  '<rect x="440" y="300" width="12" height="160" fill="#B9BEC4"/><rect x="452" y="320" width="40" height="120" rx="6" fill="#F2F2F2"/>'+plant(150,480,.7)},
 {n:["مدخل","Entrance hall","Entrée","Recibidor","Giriş holü","Eingangsbereich","Hall de entrada"],wall:'#C4B7A6',d:o=>
  '<polygon points="520,215 580,170 580,700 520,590" fill="#7A5C43"/><circle cx="532" cy="400" r="5" fill="#D4AF37"/>'+
  '<circle cx="290" cy="300" r="72" fill="#C9A77E"/><circle cx="290" cy="300" r="62" fill="#E3ECEE"/>'+
  '<rect x="180" y="430" width="220" height="14" fill="#5B4232"/><rect x="190" y="444" width="8" height="100" fill="#5B4232"/><rect x="382" y="444" width="8" height="100" fill="#5B4232"/>'+
  '<path d="M220 430q-8 -50 8 -70h20q16 20 8 70z" fill="#E7E1D6"/><path d="M236 360q-20 -60 -6 -80M240 360q10 -60 30 -70" stroke="#6E8B74" stroke-width="4" fill="none"/>'+
  '<rect x="330" y="400" width="40" height="30" fill="#2B2B2B"/><rect x="335" y="392" width="30" height="8" fill="#D4AF37"/>'+
  '<rect x="120" y="600" width="200" height="40" rx="8" fill="#E9E2D6"/><rect x="130" y="640" width="10" height="50" fill="#5B4232"/><rect x="300" y="640" width="10" height="50" fill="#5B4232"/>'}
];
function svg(i){let o=R[i];return'<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 600 800">'+shell(o)+o.d(o)+finish()+'</svg>'}
return R.map((o,i)=>({n:o.n,src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(i))}));
})();
