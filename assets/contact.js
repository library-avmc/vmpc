$('ask').addEventListener('submit',function(e){e.preventDefault();var f=e.target;
var body='Name: '+f.n.value+'\nDepartment/course: '+f.d.value+'\n\n'+f.m.value;
location.href='mailto:chieflibrarian@avmc.edu.in?subject='+encodeURIComponent('Library enquiry from '+f.n.value)+'&body='+encodeURIComponent(body)});
