// SlideLeft.js
window.addEventListener('DOMContentLoaded', () => {
  document
    .querySelectorAll('.animate-on-load-left')
    .forEach(el => el.classList.add('run'));
});


document.querySelectorAll('.animate-on-load-left').forEach(el=>console.log(el));


// OnScrollAnimation.js
window.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.animate-on-scroll-left');
  const io = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('run');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }  // fire when 20% of the card is visible
  );
  cards.forEach(card => io.observe(card));
});
