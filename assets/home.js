(function(){var S=window.AVMC_SITE;
var st=$('stats');
st.innerHTML=S.stats.map(function(s){return '<div class="stat reveal"><b data-v="'+esc(s.v)+'">'+esc(s.v)+'</b><span>'+esc(s.l)+'</span></div>'}).join('');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(!e.isIntersecting)return;io.disconnect();st.querySelectorAll('b').forEach(function(b){var v=b.getAttribute('data-v'),m=v.match(/^([\d,]+)(.*)$/);if(m)countUp(b,parseInt(m[1].replace(/,/g,''),10),m[2])})})},{threshold:.3});io.observe(st)}
st.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')});
$('notices').innerHTML=S.notices.map(function(n){var d=new Date(n.date+'T00:00:00');return '<li><time datetime="'+n.date+'">'+d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})+'</time>'+esc(n.text)+'</li>'}).join('');
$('lp').innerHTML='<p>Weekly library newsletter: regulatory desk, journal watch, new arrivals and faculty publications.</p><ul class="notices">'+(S.newsletter||[]).map(function(n){return '<li><time>'+esc(n.week)+'</time><b>'+esc(n.issue)+'</b><br><span class="mut">'+esc(n.covers)+'</span>'+(n.link?' <a href="'+esc(n.link)+'" target="_blank" rel="noopener">Read</a>':'')+'</li>'}).join('')+'</ul>';

/* search tabs */
var f=$('hform'),q=$('q'),h=$('shint'),OP=f.getAttribute('action');
var T={cat:{a:OP,t:'_blank',p:'Search books by title, author, subject or ISBN',h:'Opens the library Web OPAC (Koha). Press / anywhere on the site to search all pages.'},
jr:{a:'journals.html',t:'',p:'Search journals by title, ISSN, publisher or department',h:'Searches print journals and e-journals in the Journal Hub.'},
tb:{a:'textbooks.html',t:'',p:'Search recommended textbooks by title, author or subject',h:'Searches the course-wise textbook lists, I to Final MBBS.'},
st:{a:'policies.html',t:'',p:'Search policies, SOPs, forms, textbooks and pages',h:'Searches the manual documents, such as journals, stock or LIB/SOP/04.'}};
document.querySelectorAll('.stabs button').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('.stabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});
  var c=T[b.getAttribute('data-t')];f.setAttribute('action',c.a);if(c.t)f.setAttribute('target',c.t);else f.removeAttribute('target');q.placeholder=c.p;h.textContent=c.h;q.focus()})});

/* open now */
(function(){var d=new Date(),dow=d.getDay(),m=d.getHours()*60+d.getMinutes(),wk=dow>0&&dow<6,o=wk?[480,1200]:[540,1020],on=m>=o[0]&&m<o[1];
var s=$('openstat');s.classList.toggle('on',on);
$('opentxt').textContent=on?'Open now, until '+(wk?'8:00 PM':'5:00 PM'):'Closed now, opens '+(m<o[0]&&dow!==0&&dow!==6?'at 8:00 AM':'next working period')})();

/* roles */
var R=[['Student',[['Recommended textbooks','Course-wise lists','textbooks.html'],['Old question bank','Previous papers','question-bank.html'],['Search the catalogue','Books on the Web OPAC',OP],['Library handbook','Rules and services','handbook.html']]],
['Faculty',[['Journal Hub','Print and e-journals','journals.html'],['Research support','Scopus, WoS, SciVal','research.html'],['Recommend a book','Write to the librarian','contact.html'],['Department resources','Your department\'s library','departments.html']]],
['Intern or PG',[['E-resources','Databases and remote access','eresources.html'],['VMRF Digital Library','One sign-in for e-books','digital-library.html'],['Journal Hub','Find any journal','journals.html'],['New arrivals','Latest books','new-arrivals.html']]],
['Inspector or auditor',[['NMC corner','Space, seating, collection','nmc.html'],['Policies and SOPs','How the library works','policies.html'],['Usage','Gate-entry visits','usage.html'],['Library administration','Staff and committee','administration.html']]]];
var rb=$('roles'),rp=$('rpanel');
rb.innerHTML=R.map(function(r,i){return '<button type="button" role="tab" aria-selected="'+(i===0)+'" data-i="'+i+'">'+esc(r[0])+'</button>'}).join('');
function show(i){rp.innerHTML=R[i][1].map(function(x){var ext=/^http/.test(x[2]);return '<a href="'+esc(x[2])+'"'+(ext?' target="_blank" rel="noopener"':'')+'><span><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></span></a>'}).join('')}
rb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;rb.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-selected',x===b)});show(+b.getAttribute('data-i'))});
show(0);
})();
