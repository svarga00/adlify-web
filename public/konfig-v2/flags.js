/* Prepínač jazykov: rozbaľovací zoznam s vlajkami (SVG, žiadne emoji). AdlLang(el, kódy, aktuálny, voľba, {href}) */
(function(){
var F={
sk:'<rect width="24" height="16" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0b4ea2"/><rect y="10.67" width="24" height="5.33" fill="#ee1c25"/><path d="M4.2 4h6v5.2c0 1.9-1.6 3-3 3.6-1.4-.6-3-1.7-3-3.6z" fill="#ee1c25" stroke="#fff" stroke-width=".7"/><path d="M7.200 5.300v6M5.800 6.700h2.800M5.500 8.300h3.400" stroke="#fff" stroke-width=".8"/>',
cs:'<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#d7141a"/><path d="M0 0l12 8L0 16z" fill="#11457e"/>',
en:'<rect width="24" height="16" fill="#012169"/><path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="3.2"/><path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" stroke-width="1.2"/><path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="5.2"/><path d="M12 0v16M0 8h24" stroke="#c8102e" stroke-width="3"/>',
de:'<rect width="24" height="5.34" fill="#000"/><rect y="5.33" width="24" height="5.34" fill="#dd0000"/><rect y="10.67" width="24" height="5.33" fill="#ffce00"/>',
hu:'<rect width="24" height="5.34" fill="#ce2939"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.67" width="24" height="5.33" fill="#477050"/>'};
var N={sk:"Slovenčina",cs:"Čeština",en:"English",de:"Deutsch",hu:"Magyar"};
function flag(l){return '<svg class="alf" viewBox="0 0 24 16" width="21" height="14" aria-hidden="true">'+(F[l]||'<rect width="24" height="16" fill="#ccc"/>')+'</svg>'}
if(!document.getElementById("alcss")){var st=document.createElement("style");st.id="alcss";st.textContent=
'.aldd{position:relative;flex:0 0 auto;font-family:inherit;background:none!important;border:0!important;padding:0!important;display:block!important}'+
'.aldd .alb{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 12px;border:1px solid rgba(0,0,0,.14);border-radius:999px;background:#fff;color:#16181b;font:600 13px/1 inherit;font-family:inherit;cursor:pointer}'+
'.aldd .alb:hover{border-color:rgba(0,0,0,.3)}.aldd .alf{border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.12);display:block;flex:none}'+
'.aldd .alc{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}.aldd.open .alc{transform:rotate(180deg)}'+
'.aldd .alm{position:absolute;right:0;top:calc(100% + 6px);min-width:176px;background:#fff;border:1px solid rgba(0,0,0,.1);border-radius:14px;box-shadow:0 18px 40px -18px rgba(0,0,0,.35);padding:6px;display:none;z-index:200}'+
'.aldd.open .alm{display:block}.aldd .alm a,.aldd .alm button{display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border:0;border-radius:9px;background:none;color:#16181b;font:500 14px/1.2 inherit;font-family:inherit;text-align:left;text-decoration:none;cursor:pointer}'+
'.aldd .alm a:hover,.aldd .alm button:hover{background:#f4f2ee}.aldd .alm [aria-current=true]{background:#f4f2ee;font-weight:650}.aldd .alm small{margin-left:auto;color:#8a8c90;font-size:11.5px;font-weight:600}'+
'@media print{.aldd{display:none!important}}';document.head.appendChild(st)}
window.AdlLang=function(el,codes,cur,pick,o){o=o||{};el.className=(el.className.replace(/\baldd\b|\bopen\b/g,"")+" aldd").trim();
  el.innerHTML='<button type="button" class="alb" aria-haspopup="listbox" aria-expanded="false" aria-label="'+(N[cur]||cur)+'">'+flag(cur)+'<span>'+cur.toUpperCase()+'</span><svg class="alc" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button><div class="alm" role="listbox">'+
    codes.map(function(l){var inner=flag(l)+'<span>'+(N[l]||l)+'</span><small>'+l.toUpperCase()+'</small>';return o.href?'<a role="option" href="'+o.href(l)+'" data-l="'+l+'" aria-current="'+(l===cur)+'">'+inner+'</a>':'<button type="button" role="option" data-l="'+l+'" aria-current="'+(l===cur)+'">'+inner+'</button>'}).join("")+'</div>';
  var b=el.querySelector(".alb"),set=function(v){el.classList.toggle("open",v);b.setAttribute("aria-expanded",String(v))};
  b.onclick=function(e){e.stopPropagation();set(!el.classList.contains("open"))};
  el.querySelectorAll("[data-l]").forEach(function(x){x.addEventListener("click",function(e){set(false);if(pick){e.preventDefault();pick(x.getAttribute("data-l"))}})});
  if(!el._al){el._al=1;document.addEventListener("click",function(e){if(!el.contains(e.target))set(false)});document.addEventListener("keydown",function(e){if(e.key==="Escape")set(false)})}};
window.AdlFlag=flag;
})();
