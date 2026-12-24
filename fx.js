(function(){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".bt,.card,.st,.sh,.panel,details,.stat,.band .c").forEach(function(el){el.classList.add("rv");io.observe(el)})})();
