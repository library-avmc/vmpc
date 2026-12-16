(function(){var C=AVMC_C,D=AVMC_D,J=AVMC_J,N=AVMC_NB;var names={};Object.keys(C).forEach(function(k){names[k]=1});Object.keys(D).forEach(function(k){names[k]=1});
var list=Object.keys(names).sort();$('dsel').innerHTML=list.map(function(d){return '<option>'+esc(d)+'</option>'}).join('');
function show(){var d=$('dsel').value,c=C[d]||[0,0],p=D[d]||[0,0,0];
var pj=J.filter(function(j){return j[3].charAt(0)=='P'&&j[4].indexOf(d)>-1});
var nb=N.filter(function(x){return x[1]==d});
var h='<div class="dgrid"><div class="stat"><b>'+fmt(c[0])+'</b><span>Book titles</span></div><div class="stat"><b>'+fmt(c[1])+'</b><span>Volumes</span></div><div class="stat"><b>'+p[0]+'</b><span>Print journals</span></div><div class="stat"><b>'+fmt(p[1]+p[2])+'</b><span>E-journals (SAGE and ProQuest)</span></div><div class="stat"><b>'+nb.length+'</b><span>Books added, 2023 to 2026</span></div></div>';
h+='<h2>Print journals</h2>'+(pj.length?'<div class="jlist">'+pj.map(function(j){return '<article class="j"><h3>'+esc(j[0])+'</h3><p>'+esc(j[2])+(j[1]?' · ISSN '+esc(j[1]):'')+'</p></article>'}).join('')+'</div>':'<p>No department-specific print journals are listed.</p>');
h+='<p><a class="btn" href="journals.html">Search all journals</a></p><h2 style="margin-top:28px">Recent additions</h2>'+(nb.length?'<div class="tbl"><table><thead><tr><th>Title</th><th>Added</th><th>Accession</th></tr></thead><tbody>'+nb.slice(0,15).map(function(x){var dt=new Date(x[3]+'T00:00:00');return '<tr><td>'+esc(x[2])+'</td><td>'+dt.toLocaleDateString('en-GB',{month:'short',year:'numeric'})+'</td><td>'+esc(x[4])+'</td></tr>'}).join('')+'</tbody></table></div>':'<p>No new books recorded for this department.</p>');
$('dout').innerHTML=h}
$('dsel').addEventListener('change',show);show()})();
