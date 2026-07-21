let all=[];
fetch('data/courses.json').then(r=>r.json()).then(d=>{all=d;render(d);});
function render(data){
 const stats=document.getElementById('stats');
 const cats={};
 data.forEach(c=>cats[c.category]=(cats[c.category]||0)+1);
 stats.innerHTML=`<div class="stat"><b>Total Courses</b><br>${data.length}</div>
 <div class="stat"><b>Categories</b><br>${Object.keys(cats).length}</div>`;
 document.getElementById('cats').innerHTML=Object.entries(cats).sort().map(([k,v])=>`<div class='cat'>${k}<br><small>${v} courses</small></div>`).join('');
 document.getElementById('courses').innerHTML=data.map(c=>`<div class='card'><h3>${c.title}</h3><p>${(c.instructors||[]).join(', ')}</p><p>${c.category}</p><p>⭐ ${c.rating??'-'}</p><a target='_blank' href='${c.url}'>Open Course</a></div>`).join('');
}
document.addEventListener('input',e=>{
 if(e.target.id!=='search')return;
 const q=e.target.value.toLowerCase();
 render(all.filter(c=>(c.title||'').toLowerCase().includes(q)||(c.category||'').toLowerCase().includes(q)||((c.instructors||[]).join(' ').toLowerCase().includes(q))));
});