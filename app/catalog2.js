COLLECTIONS.push(
{n:["زرقاء وخضراء","Blues & Greens","Bleus & Verts"],c:[
["OP-601","#DCE8EA",["ضباب جليدي","Ice Mist","Brume Glacée"]],
["OP-602","#B8D3DA",["سماوي","Sky","Ciel"]],
["OP-603","#7FA6B8",["أزرق المحيط","Ocean Blue","Bleu Océan"]],
["OP-604","#3E5F7A",["كحلي ناعم","Soft Navy","Marine Doux"]],
["OP-605","#D4E2D1",["نعناعي","Mint","Menthe"]],
["OP-606","#A9C4A5",["زيتوني فاتح","Light Olive","Olive Clair"]],
["OP-607","#6F8F72",["أخضر الغابة","Forest","Forêt"]],
["OP-608","#3F5F52",["زمردي داكن","Deep Emerald","Émeraude Foncé"]]]},
{n:["باستيل","Pastels","Pastels"],c:[
["OP-701","#F6DDE0",["وردي بودرة","Powder Pink","Rose Poudré"]],
["OP-702","#F3E3C3",["فانيلا","Vanilla","Vanille"]],
["OP-703","#E6EBC8",["ليموني كريمي","Lime Cream","Citron Crème"]],
["OP-704","#D3E6F2",["أزرق طفولي","Baby Blue","Bleu Bébé"]],
["OP-705","#E3D7F0",["لافندر","Lavender","Lavande"]],
["OP-706","#F7E0C8",["خوخي","Peach","Pêche"]]]},
{n:["عصرية داكنة","Modern Dark","Modernes Foncés"],c:[
["OP-801","#4B4F58",["أنثراسيت","Anthracite","Anthracite"]],
["OP-802","#2F3640",["أزرق ليلي","Midnight","Minuit"]],
["OP-803","#5A3E36",["شوكولاتة","Chocolate","Chocolat"]],
["OP-804","#7A2E3A",["عنابي","Burgundy","Bordeaux"]],
["OP-805","#C9A227",["ذهبي خردلي","Mustard Gold","Or Moutarde"]],
["OP-806","#1F1F1F",["أسود مطفي","Matte Black","Noir Mat"]]]}
);

/*c141: 7.4 new colours (whites, neutrals, golds, greens, warm browns)*/
(function(){try{
const G=en=>COLLECTIONS.find(g=>g&&g.n&&g.n[1]===en);
const A=(en,list)=>{let g=G(en);if(!g)return;list.forEach(c=>{if(!g.c.some(x=>x[0]===c[0]))g.c.push(c)})};
const N=(n,list)=>{if(!COLLECTIONS.some(g=>g.n&&g.n[1]===n[1]))COLLECTIONS.push({n:n,c:list})};
A("Neutrals",[
["OP-409","#7D8491",["غيمة ممطرة","Rain Cloud","Nuage de Pluie"]],
["OP-410","#D4C5B0",["قماش فرنسي","French Canvas","Toile Française"]],
["OP-411","#7B6B63",["رمادي الهمس","Rumors","Murmure"]],
["OP-412","#A08B7D",["توب دافئ","Warm Taupe","Taupe Chaud"]],
["OP-413","#D4D8D3",["ضباب الصباح","Morning Fog","Brume Matinale"]],
["OP-414","#B89B8C",["وردي ترابي","Redend Point","Rose Terre"]],
["OP-415","#DDC8B9",["بيج وردي فاتح","Edgecomb Gray","Beige Rosé"]],
["OP-416","#CBC6B5",["قصديري","Revere Pewter","Étain"]],
["OP-417","#9E9186",["غبار النجوم","Stardew","Poussière d'Étoile"]],
["OP-418","#B8C2C8",["رمادي البومة","Gray Owl","Chouette Grise"]],
["OP-419","#6A6A6A",["رمادي عميق","Killer Gray","Gris Profond"]],
["OP-420","#9EA3A8",["رمادي فضي","Pavilion Gray","Gris Pavillon"]],
["OP-421","#C2B280",["حجر رملي","Sandstone","Grès"]],
["OP-422","#D8D0C0",["حجر جيري","Limestone","Calcaire"]],
["OP-423","#8A8A8A",["رمادي حجري","Stone Gray","Gris Pierre"]],
["OP-424","#36454F",["فحمي مزرق","Charcoal","Charbon"]],
["OP-425","#DCAE96",["وردي مغبر","Dusty Rose","Rose Poudreux"]],
["OP-426","#8B8589",["توب رمادي","Taupe","Taupe"]],
["OP-427","#A08B80",["فطري","Mushroom","Champignon"]],
["OP-428","#DCCEB8",["شوفاني","Oatmeal","Flocons d'Avoine"]],
["OP-429","#BEB8A8",["رمادي بيجي","Greige","Greige"]],
["OP-430","#C3B091",["كاكي","Khaki","Kaki"]]]);
A("Warm & Earth",[
["OP-509","#9A6E4A",["موكا","Mocha Mousse","Mousse Moka"]],
["OP-510","#8B7355",["بني ترابي","Grounded","Terre Brune"]],
["OP-511","#6B5B4F",["قرنفلي","Clove","Clou de Girofle"]],
["OP-512","#B5A08C",["بني ناعم","Soft Brown","Brun Doux"]],
["OP-513","#C4A989",["شاي بالحليب","Dirty Chai","Chai"]],
["OP-514","#7B5544",["كستنائي","Chestnut","Châtaigne"]],
["OP-515","#A67B5B",["كراميل","Caramel","Caramel"]],
["OP-516","#6F4E37",["كابتشينو","Cappuccino","Cappuccino"]],
["OP-517","#3C280D",["إسبريسو","Espresso","Espresso"]],
["OP-518","#A08B72",["خشب البحر","Driftwood","Bois Flotté"]],
["OP-519","#9E7E6B",["بندقي","Hazelnut","Noisette"]],
["OP-520","#5D432C",["جوزي","Walnut","Noyer"]]]);
A("Blues & Greens",[
["OP-609","#8CB83D",["أخضر ليموني","Chartreuse","Chartreuse"]],
["OP-610","#6B7B6B",["أخضر رمادي","De Nimes","Vert de Gris"]],
["OP-611","#9CAF88",["مريمية فاتحة","Sage Green","Vert Sauge"]],
["OP-612","#7A8B6E",["غصن الزيتون","Olive Branch","Branche d'Olivier"]],
["OP-613","#5D6B4E",["سرخس الغابة","Forest Fern","Fougère"]],
["OP-614","#4A5D3F",["أخضر طحلبي","Moss Green","Vert Mousse"]],
["OP-615","#50C878",["أخضر زمردي","Emerald Green","Vert Émeraude"]]]);
N(["أبيض وعاجي","Whites & Ivory","Blancs & Ivoire"],[
["OP-901","#EDE8D6",["أبيض مشمس","Sunbleached","Blanc Soleil"]],
["OP-902","#F5F5F5",["أبيض ثلجي","White Snow","Blanc Neige"]],
["OP-903","#F5E6D3",["كريمي طبيعي","Natural Cream","Crème Naturelle"]],
["OP-904","#F2F0E6",["أبيض مرمري","Alabaster White","Blanc Albâtre"]],
["OP-905","#FFFDD0",["أبيض كريمي","Cream White","Blanc Crème"]],
["OP-906","#FAEBD7",["أبيض عتيق","Antique White","Blanc Antique"]],
["OP-907","#F5F5DC",["أبيض لؤلؤي","Pearl White","Blanc Perle"]],
["OP-908","#FFF5EE",["صدفي","Seashell","Coquillage"]],
["OP-909","#FFFACD",["كريمة الليمون","Cream Puff","Crème Citron"]],
["OP-910","#FAF0E6",["كتّاني","Linen","Lin"]],
["OP-911","#FFFFF0",["عاجي","Ivory","Ivoire"]]]);
N(["أصفر وذهبي","Yellows & Golds","Jaunes & Ors"],[
["OP-921","#C4A35A",["إجاصي ذهبي","Bosc Pear","Poire Dorée"]],
["OP-922","#C4A574",["سنبلة الذرة","Cornstalk","Tige de Maïs"]],
["OP-923","#D4A84B",["بذرة الخردل","Mustard Seed","Graine de Moutarde"]],
["OP-924","#DAA520",["ذهبي عسلي","Honey Gold","Or Miel"]],
["OP-925","#B5A642",["نحاسي أصفر","Brass","Laiton"]]]);
}catch(e){(window.__iErr=window.__iErr||[]).push('c141:'+e)}})();
