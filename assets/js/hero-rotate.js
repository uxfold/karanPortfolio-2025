/* simple fade-swap rotator */
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('hero-rotate');
  if (!el) return;

  const lines = [
  'Pixel-perfect where it counts',
    'Cut onboarding drop-offs by 40%',
'Human-in-the-loop by design',
'Reduced document errors with AI validation',
'Hands-on Product Designer'
  ];

  let i = 0;
  const DELAY = 5000;          // total time each line stays on screen
  const FADE  = 250;           // must match .5 s in CSS (ms)

  function swap(){
    /* fade current line out */
    el.classList.remove('animate-in');
    el.classList.add('animate-out');

    /* after fade-out ends, change text & fade in */
    setTimeout(() => {
      i = (i + 1) % lines.length;
      el.textContent = lines[i];
      el.classList.remove('animate-out');
      el.classList.add('animate-in');
    }, FADE);
  }

  /* first line already visible – add fade-in class */
  el.classList.add('animate-in');

  /* start loop */
  setInterval(swap, DELAY);
});
