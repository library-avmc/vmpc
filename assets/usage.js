(function(){
var Y=[[2022,'TagTrack',2747,509,242],[2023,'TagTrack',3443,563,254],[2024,'TagTrack',9599,1258,268],[2025,'RFID e-gate',10602,1326,312],[2026,'RFID e-gate',14013,1554,279]];
document.querySelector('#yt tbody').innerHTML=Y.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td class="num">'+fmt(r[2])+'</td><td class="num">'+fmt(r[3])+'</td><td class="num">'+r[4]+'</td><td class="num">'+(r[2]/r[4]).toFixed(1)+'</td></tr>'}).join('');
function bars(el,cats,series,colors,names){var W=640,H=300,m=48,max=0;cats.forEach(function(c,i){var t=0;series.forEach(function(s){t+=s[i]});if(t>max)max=t});
var bw=(W-m-10)/cats.length,s='<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true">';
for(var g=0;g<=4;g++){var v=max*g/4,y=H-30-(H-50)*g/4;s+='<line x1="'+m+'" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="currentColor" opacity=".12"/><text x="'+(m-6)+'" y="'+(y+4)+'" text-anchor="end" font-size="11" fill="currentColor" opacity=".7">'+fmt(Math.round(v))+'</text>'}
cats.forEach(function(c,i){var y0=H-30,x=m+i*bw+bw*.18;series.forEach(function(sr,k){var h=sr[i]/max*(H-50);y0-=h;s+='<rect x="'+x+'" y="'+y0+'" width="'+bw*.64+'" height="'+h+'" fill="'+colors[k]+'"><title>'+c+', '+names[k]+': '+fmt(sr[i])+'</title></rect>'});
s+='<text x="'+(x+bw*.32)+'" y="'+(H-12)+'" text-anchor="middle" font-size="12" fill="currentColor">'+c+'</text>'});
if(names.length>1){names.forEach(function(n,k){s+='<rect x="'+(m+k*150)+'" y="4" width="10" height="10" fill="'+colors[k]+'"/><text x="'+(m+k*150+15)+'" y="13" font-size="11" fill="currentColor">'+n+'</text>'})}
el.innerHTML=s+'</svg>'}
bars($('c1'),Y.map(function(r){return r[0]}),[Y.map(function(r){return r[2]})],['#0e6b5e'],['Visits']);
var G={'UG students':[2411,2743,7817,8685,11843],'PG / PhD / M.Phil':[237,345,975,1097,1275],'Faculty & staff':[87,194,383,400,586],'Residents & interns':[12,161,424,420,309]};
var nm=Object.keys(G);bars($('c2'),Y.map(function(r){return r[0]}),nm.map(function(k){return G[k]}),['#0e6b5e','#b4532a','#6a7fb5','#c9a227'],nm);
})();
