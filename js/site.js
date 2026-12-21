// Shared site behaviour: brand stripe ticker + header mega menus
// Brand stripe ticker (content duplicated for a seamless loop)
const words=["Practice-based higher education","TEQSA-registered","Melbourne · Adelaide","Placements built in"];
const unit=words.map(w=>`<span>${w}</span><img src="assets/icon-spark.svg" alt="">`).join("");
document.querySelectorAll(".ticker").forEach(t=>t.innerHTML=unit.repeat(4));

// Mega menus: hover or click a nav item to open; Esc, click outside or leaving the header closes
(function(){
  const bar=document.querySelector(".mainbar"),scrim=document.getElementById("scrim");
  const triggers=[...document.querySelectorAll('.menu>button[aria-controls]')];
  let current=null,openT,closeT;
  function open(btn){
    clearTimeout(closeT);
    if(current===btn)return;
    if(current)setState(current,false);
    setState(btn,true);current=btn;scrim.classList.add("show");
  }
  function close(focus){
    clearTimeout(openT);
    if(!current)return;
    const btn=current;setState(btn,false);current=null;scrim.classList.remove("show");
    if(focus)btn.focus();
  }
  function setState(btn,on){
    btn.setAttribute("aria-expanded",on);
    document.getElementById(btn.getAttribute("aria-controls")).classList.toggle("open",on);
  }
  triggers.forEach(btn=>{
    btn.addEventListener("click",()=>current===btn?close():open(btn));
    btn.addEventListener("mouseenter",()=>{clearTimeout(openT);openT=setTimeout(()=>open(btn),current?0:140)});
    btn.addEventListener("mouseleave",()=>clearTimeout(openT));
  });
  // Hovering a plain link (Contact) or the actions area closes an open menu
  bar.querySelectorAll('.menu>a,.actions,.logo').forEach(el=>el.addEventListener("mouseenter",()=>{if(current)closeT=setTimeout(close,150)}));
  bar.addEventListener("mouseleave",()=>{clearTimeout(openT);if(current)closeT=setTimeout(close,250)});
  bar.addEventListener("mouseenter",()=>clearTimeout(closeT));
  scrim.addEventListener("click",()=>close());
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&current)close(true)});
  // Close when a link inside a menu is followed, or focus leaves the header
  document.querySelectorAll(".mega a").forEach(a=>a.addEventListener("click",()=>close()));
  bar.addEventListener("focusout",e=>{if(current&&!bar.contains(e.relatedTarget))close()});
})();
