
// Keyboard helper: allow users to press `s` to jump to main content
document.addEventListener('keydown', (e)=>{
  if(e.key.toLowerCase()==='s' && (e.target===document.body)){
    const main = document.querySelector('main'); if(main){ main.setAttribute('tabindex','-1'); main.focus(); }
  }
});
// Respect reduced motion preference for any optional effects
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(prefersReduced){ document.documentElement.classList.add('reduced-motion'); }
