/* motion.js — load after Bootstrap’s bundle */
window.addEventListener('load', () => {
  /* 1 ) HERO: run immediately */
  document
    .querySelectorAll('.animate-on-load')
    .forEach(el => el.classList.add('run'));

  /* 2 ) EVERYTHING ELSE: run on scroll-in */
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(ent => {
        if (ent.isIntersecting) {
          ent.target.classList.add('run');
          io.unobserve(ent.target);          // play once
        }
      });
    },
    { threshold: 0.15 }
  );

  document
    .querySelectorAll('.animate-on-scroll')
    .forEach(el => io.observe(el));
});
