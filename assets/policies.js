(function(){
  var D=AVMC_SITE.docs,t={};D.forEach(function(d){t[d.type]=1});
  $('pt').innerHTML+=Object.keys(t).map(function(x){return '<option>'+esc(x)+'</option>'}).join('');
  function r(){var v=$('pt').value;$('pout').innerHTML=D.filter(function(d){return !v||d.type==v}).map(function(d){return '<article class="j"><h3>'+esc(d.title)+'</h3><p><span class="b S">'+esc(d.type)+'</span>'+esc(d.desc)+'</p><p><a href="'+esc(d.link)+'" target="_blank" rel="noopener">Open document</a></p></article>'}).join('')}
  $('pt').addEventListener('change',r);r();

  var M=AVMC_MAN;
  var L={gov:[['A'],'Section A. Governance and organisational structure','The VMRF library system has one Libraries Board, a Central Resource Team and libraries on four campuses. Each campus central library mentors the departmental libraries.'],
    pol:[['B'],'Section B. Policies and standards','Policies state what every VMRF library commits to.'],
    sop:[['C'],'Section C. Standard operating procedures','Each SOP describes who does what, in what order, with which records.'],
    wki:[['D'],'Section D. Staff guides and work instructions','Short guides for repeated tasks at the desk and in the stacks.'],
    frm:[['E'],'Section E. Forms, formats and standard letters','The forms used with the SOPs. Ranges are shown together.']};
  function sec(l){return M.filter(function(s){return s[0]===l})[0]}
  function docs(s){return '<div class="docs">'+s[3].map(function(d){return '<div><code>'+esc(d[0])+'</code><b>'+esc(d[1])+'</b><span>'+esc(d[2])+'</span></div>'}).join('')+'</div>'}
  var dia=$('dia');
  dia.addEventListener('click',function(e){var b=e.target.closest('.layer');if(!b)return;var k=b.getAttribute('data-k'),d=$('d-'+k),on=!d.classList.contains('show');
    dia.querySelectorAll('.detail').forEach(function(x){x.classList.remove('show')});dia.querySelectorAll('.layer').forEach(function(x){x.setAttribute('aria-expanded','false')});
    if(on){var c=L[k],s=sec(c[0][0]);d.innerHTML='<h3>'+esc(c[1])+'</h3><p>'+esc(c[2])+'</p>'+docs(s);d.classList.add('show');b.setAttribute('aria-expanded','true')}});

  var ms=$('ms');ms.innerHTML+=M.map(function(s){return '<option value="'+s[0]+'">'+s[0]+'. '+esc(s[1])+'</option>'}).join('');
  var qs=new URLSearchParams(location.search).get('q');if(qs)$('mq').value=qs;
  function rm(){var q=$('mq').value.trim().toLowerCase(),sv=ms.value,n=0,h='';
    M.forEach(function(s,i){if(sv&&s[0]!==sv)return;
      var rows=s[3].filter(function(d){return !q||(d[0]+' '+d[1]+' '+d[2]).toLowerCase().indexOf(q)>-1});if(!rows.length)return;n+=rows.length;
      h+='<div class="acc'+((q||sv)?' open':'')+'"><button type="button" aria-expanded="'+((q||sv)?'true':'false')+'"><span class="sl">'+s[0]+'</span><span><b>'+esc(s[1])+'</b><br><span class="mut">'+esc(s[2])+'</span></span><span class="tag">'+rows.length+'</span><svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button><div class="body">'+docs([0,0,0,rows])+'</div></div>'});
    $('mout').innerHTML=h||'<p>No document matches.</p>';$('mn').textContent=n+' documents shown'}
  $('mq').addEventListener('input',rm);ms.addEventListener('change',rm);
  $('mout').addEventListener('click',function(e){var b=e.target.closest('.acc>button');if(!b)return;var a=b.parentNode,o=a.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  rm();
})();
