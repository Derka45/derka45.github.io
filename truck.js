(function(){var r=document.getElementById("vol");if(!r||typeof MS==="undefined"||typeof CFG==="undefined")return;
var F=[.15,.3,.5,.65,.8,1],f=document.getElementById("fill"),p=document.getElementById("vp"),l=document.getElementById("vl");
function m(n){return n.toLocaleString("fr-CA")}
function u(){var i=+r.value,s=MS[i],h=Math.max(CFG.minHours.mres,s[1]),b=h*CFG.rate+CFG.truck+CFG.dist[0],
lo=Math.round(b*(1-CFG.range)/10)*10,hi=Math.round(b*(1+CFG.range)/10)*10;
f.style.transform="scaleX("+F[i]+")";p.textContent=m(lo)+" $ – "+m(hi)+" $";l.textContent=s[0];r.setAttribute("aria-valuetext",s[0]+", "+p.textContent)}
r.addEventListener("input",u);u()})();
