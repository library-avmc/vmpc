(function(){var C=AVMC_C,T=0,V=0;Object.keys(C).forEach(function(k){T+=C[k][0];V+=C[k][1]});
function row(a,b){return '<tr><th scope="row">'+a+'</th><td>'+b+'</td></tr>'}
document.querySelector('#nmct tbody').innerHTML=row('Book titles',fmt(T))+row('Volumes',fmt(V))+row('Subjects',Object.keys(C).length)+row('Classification','DDC');
var pi=AVMC_J.filter(function(j){return j[3]=='PI'}).length,pf=AVMC_J.filter(function(j){return j[3]=='PF'}).length,s=AVMC_J.filter(function(j){return j[3]=='S'}).length,q=AVMC_J.filter(function(j){return j[3]=='Q'}).length;
document.querySelector('#nmcj tbody').innerHTML=row('Indian print journals',pi)+row('International print journals',pf)+row('E-journals, SAGE',fmt(s))+row('E-journals, ProQuest',fmt(q))+row('Print total',pi+pf);})();
