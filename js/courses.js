// Shared course data and card markup (courses page + course details page)
// Course data (from the Figma "Our courses" page)
const COURSES=[
  {name:"Bachelor of Early Childhood Education (3 Years)",area:"Education Services",level:"Bachelor",aqf:7,open:true,duration:"3 years FT · 6 years PT",campus:["Melbourne","Adelaide"],placement:"85 days",url:"course-details.html",img:"area-education.png",alt:"Teacher leading a classroom of young children"},
  {name:"Bachelor of Early Childhood Education (4 Years)",area:"Education Services",level:"Bachelor",aqf:7,open:false,duration:"4 years FT · 8 years PT",campus:["Melbourne","Adelaide"],placement:"85 days",img:"gallery-5.png",alt:"Educator playing with a young child"},
  {name:"Graduate Diploma in Early Childhood Education",area:"Education Services",level:"Graduate Diploma",aqf:8,open:true,duration:"1 year FT · 2 years PT",campus:["Melbourne"],placement:"60 days",img:"course-graddip.png",alt:"Early childhood educator with children"},
  {name:"Master of Teaching (Early Childhood and Primary)",area:"Education Services",level:"Master",aqf:9,open:true,duration:"2 years full time",campus:["Melbourne"],placement:"95 days",img:"course-mteach.png",alt:"Primary teacher in a classroom"},
  {name:"Bachelor of Human and Community Services",area:"Human Welfare Services",level:"Bachelor",aqf:7,open:true,duration:"3 years FT · 6 years PT",campus:["Melbourne","Adelaide"],placement:"400 hours",img:"area-welfare.png",alt:"Smiling student holding books and folders"},
  {name:"Master of Social Work (Qualifying)",area:"Human Welfare Services",level:"Master",aqf:9,open:true,duration:"2 years FT · 4 years PT",campus:["Melbourne","Adelaide"],placement:"1000 hours",img:"course-msw.png",alt:"Social work student in a discussion"}
];
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
function card(c){
  const camp=c.campus.length>1?c.campus.join(" &amp; "):c.campus[0];
  return `<article class="ccard"><div class="ph"><img src="assets/${c.img}" alt="${esc(c.alt)}"></div><div class="body">
    <div class="cpills"><span class="cpill aqf">AQF Level ${c.aqf}</span>${c.open?'<span class="cpill fund">FEE-HELP available</span>':'<span class="cpill fund closed">Closed to new applications</span>'}</div>
    <h3>${esc(c.name)}</h3>
    <dl class="cfacts"><div><dt>Duration</dt><dd>${c.duration}</dd></div><div><dt>Campus</dt><dd>${camp}</dd></div><div><dt>Placement</dt><dd>${c.placement}</dd></div></dl>
    <a class="btn btn-teal" href="${c.url||"#"}">View course</a></div></article>`;
}
