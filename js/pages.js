// Shared helpers for the inner pages
const ic=(n,s)=>`<svg class="i" width="${s}" height="${s}" aria-hidden="true"><use href="assets/icons.svg#${n}"/></svg>`;
const maps=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
(function(){
  // Pill toggles: <div class="pt" data-group="student"><button data-val="domestic">
  // show and hide anything marked data-when="student:domestic". ?student=… opens the page on that option.
  const q=new URLSearchParams(location.search);
  document.querySelectorAll(".pt[data-group]").forEach(t=>{
    const g=t.dataset.group,btns=[...t.querySelectorAll("button")];
    const set=(v,push)=>{
      btns.forEach(b=>b.setAttribute("aria-pressed",b.dataset.val===v));
      document.querySelectorAll(`[data-when^="${g}:"]`).forEach(e=>e.hidden=e.dataset.when!==`${g}:${v}`);
      if(push){const u=new URL(location.href);u.searchParams.set(g,v);history.replaceState(null,"",u)}
    };
    btns.forEach(b=>b.addEventListener("click",()=>set(b.dataset.val,true)));
    set(btns.some(b=>b.dataset.val===q.get(g))?q.get(g):btns[0].dataset.val);
  });
  // "On this page" links: mark the section being read
  document.querySelectorAll(".onpage").forEach(nav=>{
    const links=[...nav.querySelectorAll('a[href^="#"]')];
    const mark=()=>{
      let cur=links[0];
      links.forEach(a=>{const s=document.querySelector(a.getAttribute("href"));if(s&&!s.hidden&&s.getBoundingClientRect().top<200)cur=a});
      links.forEach(a=>a.classList.toggle("on",a===cur));
    };
    addEventListener("scroll",mark,{passive:true});mark();
  });
  // Links with no page or file yet stay put instead of jumping to the top
  document.addEventListener("click",e=>{if(e.target.closest('main a[href="#"]'))e.preventDefault()});
})();
