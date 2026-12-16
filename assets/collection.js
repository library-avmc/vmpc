(function(){var rows=Object.keys(AVMC_C).map(function(k){return{n:k,t:AVMC_C[k][0],v:AVMC_C[k][1]}});
var max=Math.max.apply(null,rows.map(function(r){return r.t}));
function draw(){var q=$('cf').value.toLowerCase(),s=$('cs').value;
var r=rows.filter(function(x){return x.n.toLowerCase().indexOf(q)>-1});
r.sort(function(a,b){return s=='t'?b.t-a.t:s=='v'?b.v-a.v:a.n.localeCompare(b.n)});
document.querySelector('#ctab tbody').innerHTML=r.map(function(x){return '<tr><td>'+esc(x.n)+'</td><td class="num">'+fmt(x.t)+'</td><td class="num">'+fmt(x.v)+'</td><td style="width:26%"><span class="bar-s" style="width:'+(x.t/max*100)+'%"></span></td></tr>'}).join('');
var T=r.reduce(function(a,x){return a+x.t},0),V=r.reduce(function(a,x){return a+x.v},0);
document.querySelector('#ctab tfoot').innerHTML='<tr><td>Total'+(q?' (filtered)':'')+'</td><td class="num">'+fmt(T)+'</td><td class="num">'+fmt(V)+'</td><td></td></tr>'}
$('cf').addEventListener('input',draw);$('cs').addEventListener('change',draw);draw()})();
