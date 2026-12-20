(function(){var r=document.getElementById("vol");if(!r||typeof JS_==="undefined")return;
var F=[.12,.25,.5,.75,1],f=document.getElementById("fill"),p=document.getElementById("vp"),l=document.getElementById("vl");
function u(){var i=+r.value,s=JS_[i];f.style.transform="scaleX("+F[i]+")";p.textContent=s[1].toLocaleString("fr-CA")+" $";l.textContent=s[0];r.setAttribute("aria-valuetext",s[0]+", "+s[1]+" $")}
r.addEventListener("input",u);u()})();
