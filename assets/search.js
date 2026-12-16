/* Site search palette: press / or click the magnifier */
(function(){
  var pal=document.getElementById('pal'),inp=document.getElementById('pin'),res=document.getElementById('pres'),btn=document.getElementById('sbtn');
  if(!pal)return;
  var P=[["Home","index.html","Catalogue search, hours, notices"],["About the library","about.html","Profile, facilities, timings"],["Library administration","administration.html","Staff, committee, acquisition"],["Policies and SOPs","policies.html","How the library works, manual, SOPs, forms"],["Library handbook","handbook.html","Know Your Library"],["Contact","contact.html","Ask a librarian, WhatsApp, email"],["Books by subject","collection.html","Collection by subject"],["Recommended textbooks","textbooks.html","Course-wise textbook lists"],["Departments","departments.html","Department-wise resources"],["New arrivals","new-arrivals.html","Recently added books"],["Old question bank","question-bank.html","Previous question papers"],["Journal Hub","journals.html","Print journals and e-journals"],["E-resources","eresources.html","Databases, ProQuest, SAGE, remote access"],["VMRF Digital Library","digital-library.html","University digital library"],["Research support","research.html","Scopus, Web of Science, SciVal"],["Usage","usage.html","Gate-entry visits"],["NMC corner","nmc.html","Library data for NMC"]];
  var idx=P.map(function(p){return{t:p[0],u:p[1],d:p[2],k:'Page'}});
  (window.AVMC_TB||[]).forEach(function(c){(c[4]||[]).forEach(function(s){s[1].forEach(function(b){idx.push({t:b[0],u:'textbooks.html?q='+encodeURIComponent(b[0]),d:c[0]+' · '+s[0]+' · '+b[1],k:'Textbook'})})})});
  (window.AVMC_MAN||[]).forEach(function(sec){sec[3].forEach(function(d){idx.push({t:d[0]+'  '+d[1],u:'policies.html?q='+encodeURIComponent(d[0]),d:'Manual section '+sec[0],k:'Manual'})})});
  var sel=0,cur=[];
  function draw(){
    var q=inp.value.trim().toLowerCase(),out;
    if(!q)out=idx.filter(function(x){return x.k==='Page'}).slice(0,8);
    else{var w=q.split(/\s+/);out=idx.filter(function(x){var s=(x.t+' '+x.d).toLowerCase();return w.every(function(z){return s.indexOf(z)>-1})}).slice(0,12)}
    cur=out;sel=0;
    var jr=q?'<a href="journals.html?q='+encodeURIComponent(inp.value.trim())+'"><span>Search journals for <b>'+esc(inp.value.trim())+'</b></span><small>Journal Hub</small></a>':'';
    res.innerHTML=(out.map(function(x,i){return '<a href="'+esc(x.u)+'"'+(i===0?' class="sel"':'')+'><span><b>'+esc(x.t)+'</b><br><small>'+esc(x.d)+'</small></span><small>'+x.k+'</small></a>'}).join('')||'<p style="padding:14px">No match on this site.</p>')+jr;
  }
  function open(){pal.classList.add('show');inp.value='';draw();setTimeout(function(){inp.focus()},20)}
  function close(){pal.classList.remove('show')}
  function mv(d){var a=res.querySelectorAll('a');if(!a.length)return;a[sel]&&a[sel].classList.remove('sel');sel=(sel+d+a.length)%a.length;a[sel].classList.add('sel');a[sel].scrollIntoView({block:'nearest'})}
  if(btn)btn.addEventListener('click',open);
  inp.addEventListener('input',draw);
  pal.addEventListener('click',function(e){if(e.target===pal)close()});
  document.addEventListener('keydown',function(e){
    var tg=(e.target.tagName||'').toLowerCase();
    if(e.key==='/'&&tg!=='input'&&tg!=='textarea'&&tg!=='select'&&!pal.classList.contains('show')){e.preventDefault();open();return}
    if(!pal.classList.contains('show'))return;
    if(e.key==='Escape')close();
    else if(e.key==='ArrowDown'){e.preventDefault();mv(1)}
    else if(e.key==='ArrowUp'){e.preventDefault();mv(-1)}
    else if(e.key==='Enter'){var a=res.querySelectorAll('a')[sel];if(a){e.preventDefault();location.href=a.getAttribute('href')}}
  });
})();
