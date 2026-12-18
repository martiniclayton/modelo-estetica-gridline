/* Reveal on scroll with stagger. Excludes before/after sliders and form controls. */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var selector='section > *, .card, [class*="card"], h1, h2, h3';
  var els=[].slice.call(document.querySelectorAll(selector)).filter(function(el){
    return !el.closest('input, [class*="before-after"], [class*="antes-depois"], [class*="slider"], [data-ba]');
  });
  els.forEach(function(el,i){
    el.classList.add('premium-reveal');
    el.style.setProperty('--stagger', String(i % 6));
  });
  if(!('IntersectionObserver' in window)){
    els.forEach(function(el){el.classList.add('is-visible')});
    return;
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },{threshold:0.12,rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){io.observe(el)});
})();
