(function(){var J=AVMC_J,st={p:1},SZ=25;
var L={PI:'Print, Indian',PF:'Print, international',S:'E-journal, SAGE',Q:'E-journal, ProQuest'};
var depts={};J.forEach(function(j){j[4].forEach(function(d){depts[d]=1})});
$('jd').innerHTML+=Object.keys(depts).sort().map(function(d){return '<option>'+esc(d)+'</option>'}).join('');
var letters={};J.forEach(function(j){var c=j[0].charAt(0).toUpperCase();letters[/[A-Z]/.test(c)?c:'#']=1});
$('jl').innerHTML+=Object.keys(letters).sort().map(function(c){return '<option>'+c+'</option>'}).join('');
function match(j){var q=$('jq').value.trim().toLowerCase(),t=$('jt').value,d=$('jd').value,l=$('jl').value;
if(t=='P'&&j[3].charAt(0)!='P')return 0;if(t=='E'&&j[3].charAt(0)=='P')return 0;if((t=='S'||t=='Q')&&j[3]!=t)return 0;
if(d&&j[4].indexOf(d)<0)return 0;
if(l){var c=j[0].charAt(0).toUpperCase();if(!/[A-Z]/.test(c))c='#';if(c!=l)return 0}
if(q&&(j[0]+' '+j[1]+' '+j[2]).toLowerCase().indexOf(q)<0)return 0;return 1}
function render(){var r=J.filter(match);var pages=Math.max(1,Math.ceil(r.length/SZ));if(st.p>pages)st.p=1;
var s=(st.p-1)*SZ;$('jc').textContent=fmt(r.length)+' journal'+(r.length==1?'':'s')+' found';
$('jl-out').innerHTML=r.length?r.slice(s,s+SZ).map(function(j){
var link=j[5]?'<a href="'+esc(j[5])+'" target="_blank" rel="noopener">Journal page</a>':'';
return '<article class="j"><h3>'+esc(j[0])+'</h3><p><span class="b '+j[3]+'">'+L[j[3]]+'</span>'+esc(j[2])+(j[1]?' · ISSN '+esc(j[1]):'')+'</p>'+(j[4].length?'<p>'+esc(j[4].join(', '))+'</p>':'')+(link?'<p>'+link+'</p>':'')+'</article>'}).join(''):'<p>No journals match. Try fewer filters or a shorter word.</p>';
pager($('jp'),r.length,st.p,SZ,function(p){st.p=p;render();$('jc').scrollIntoView()})}
['jq','jt','jd','jl'].forEach(function(i){$(i).addEventListener('input',function(){st.p=1;render()})});
$('jx').addEventListener('click',function(){['jq','jt','jd','jl'].forEach(function(i){$(i).value=''});st.p=1;render()});
var _q=new URLSearchParams(location.search).get('q');if(_q)$('jq').value=_q;
render()})();
