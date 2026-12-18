const EMAIL="aptiwari.1508@gmail.com";
const CERTS=[
 {file:"images/certificate-1.jpg",title:"Certificate 1",date:""},
 {file:"images/certificate-2.jpg",title:"Certificate 2",date:""},
 {file:"images/certificate-3.jpg",title:"Certificate 3",date:""},
 {file:"images/certificate-4.jpg",title:"Certificate 4",date:""}
];
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,themeBtn=$("#themeBtn");
function setTheme(t){root.setAttribute("data-theme",t);themeBtn.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");try{localStorage.setItem("theme",t)}catch(e){}}let saved=null;try{saved=localStorage.getItem("theme")}catch(e){ }setTheme(saved||"light");
themeBtn.addEventListener("click",()=>setTheme(root.dataset.theme==="dark"?"light":"dark"));
const menu=$("#menu"),menuBtn=$("#menuBtn");menuBtn.addEventListener("click",()=>{const open=menu.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(open))});const links=$$("#menu a");links.forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");menuBtn.setAttribute("aria-expanded","false")}));const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});$$("main section[id]").forEach(s=>spy.observe(s));
const grid=$("#certs");
CERTS.forEach((c,i)=>{
  const b=document.createElement("button");b.type="button";b.className="cert";b.setAttribute("aria-label","View "+c.title);
  b.innerHTML='<div class="cert-img"><div class="ph">Certificate image goes here</div></div><div class="cert-info"><h3></h3><small></small></div>';
  $("h3",b).textContent=c.title;$("small",b).textContent=c.date||"Certificate";
  grid.appendChild(b);
  b.addEventListener("click",()=>openLb(i));
  const img=new Image();
  img.onload=()=>{const ph=$(".ph",b);ph.replaceWith(img);img.alt=c.title};
  img.src=c.file;
});
const lb=$("#lb"),lbImg=$("#lbImg"),lbCap=$("#lbCap");let cur=0,lastFocus=null;
function show(i){cur=(i+CERTS.length)%CERTS.length;lbImg.src=CERTS[cur].file;lbImg.alt="Certificate: "+CERTS[cur].title;lbCap.textContent=CERTS[cur].title+(CERTS[cur].date?" ("+CERTS[cur].date+")":"")}
function openLb(i){lastFocus=document.activeElement;show(i);lb.hidden=false;document.body.style.overflow="hidden";$("#lbClose").focus()}function closeLb(){lb.hidden=true;document.body.style.overflow="";if(lastFocus)lastFocus.focus()}$("#lbClose").addEventListener("click",closeLb);$("#lbPrev").addEventListener("click",()=>show(cur-1));$("#lbNext").addEventListener("click",()=>show(cur+1));lb.addEventListener("click",e=>{if(e.target===lb)closeLb()});addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")closeLb();if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
$("#copyBtn").addEventListener("click",async()=>{const s=$("#status");try{await navigator.clipboard.writeText(EMAIL);s.textContent="Email address copied."}catch(e){s.textContent="Copy failed. Please copy it from above: "+EMAIL}setTimeout(()=>{s.textContent=""},3000)});$("#year").textContent=new Date().getFullYear();
let deferredPrompt;const installBtn=$("#installBtn");window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false});installBtn.addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true});window.addEventListener("appinstalled",()=>{installBtn.hidden=true});
if("serviceWorker"in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
