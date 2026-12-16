(function(){var N=AVMC_NB,st={p:1},SZ=30,fy={},dp={};
N.forEach(function(r){fy[r[0]]=1;dp[r[1]]=1});
$('ny').innerHTML+=Object.keys(fy).sort().reverse().map(function(x){return '<option>'+x+'</option>'}).join('');
$('nd').innerHTML+=Object.keys(dp).sort().map(function(x){return '<option>'+esc(x)+'</option>'}).join('');
function render(){var q=$('nq').value.trim().toLowerCase(),y=$('ny').value,d=$('nd').value;
var r=N.filter(function(x){return(!y||x[0]==y)&&(!d||x[1]==d)&&(!q||(x[2]+' '+x[4]).toLowerCase().indexOf(q)>-1)});
var s=(st.p-1)*SZ;$('nc').textContent=fmt(r.length)+' books';
$('nout').innerHTML=r.slice(s,s+SZ).map(function(x){var dt=new Date(x[3]+'T00:00:00');return '<tr><td>'+esc(x[2])+'</td><td>'+esc(x[1])+'</td><td>'+dt.toLocaleDateString('en-GB',{month:'short',year:'numeric'})+'</td><td>'+esc(x[4])+'</td></tr>'}).join('');
pager($('np'),r.length,st.p,SZ,function(p){st.p=p;render()})}
['nq','ny','nd'].forEach(function(i){$(i).addEventListener('input',function(){st.p=1;render()})});render()})();
