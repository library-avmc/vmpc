(function(){var T=AVMC_TB;
$('tc').innerHTML='<option value="all">All courses</option>'+T.map(function(c,i){return '<option value="'+i+'">'+esc(c[0])+'</option>'}).join('');
function render(){var v=$('tc').value,q=$('tq').value.trim().toLowerCase(),h='',n=0;
T.forEach(function(c,i){if(v!='all'&&v!=String(i))return;var inner='';
c[4].forEach(function(s){var rows=s[1].filter(function(b){return !q||(b[0]+' '+b[1]+' '+b[2]+' '+s[0]).toLowerCase().indexOf(q)>-1});
if(!rows.length)return;n+=rows.length;
inner+='<h3 class="sub">'+esc(s[0])+' <span class="tag">'+rows.length+'</span></h3><div class="tbl"><table><tbody>'+rows.map(function(b){return '<tr><td><b>'+esc(b[0])+'</b>'+(b[3]?' <span class="tag pc">Personal copy issued</span>':'')+'<br><span class="mut">'+esc(b[1])+' &middot; '+esc(b[2])+'</span></td></tr>'}).join('')+'</tbody></table></div>'});
if(inner)h+='<section class="course"><div class="chead"><h2>'+esc(c[0])+'</h2><p>'+esc(c[1])+'. '+esc(c[2])+' <a href="'+esc(c[3])+'" target="_blank" rel="noopener">Official PDF</a></p></div>'+inner+'</section>'});
$('tout').innerHTML=h||'<p>No titles match.</p>';$('tn').textContent=n+' titles shown'}
$('tc').addEventListener('change',render);$('tq').addEventListener('input',render);var _q=new URLSearchParams(location.search).get('q');if(_q)$('tq').value=_q;render()})();
