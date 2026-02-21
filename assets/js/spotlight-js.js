document.addEventListener('DOMContentLoaded', ()=>{
  const bar=document.querySelector('.cred-spotlight');
  if(!bar) return;

  const setXY=e=>{
    const r=bar.getBoundingClientRect();
    bar.style.setProperty('--x',`${e.clientX-r.left}px`);
    bar.style.setProperty('--y',`${e.clientY-r.top}px`);
  };

  bar.addEventListener('mouseenter',e=>{
    setXY(e);
    requestAnimationFrame(()=>bar.classList.add('reveal'));
  });
  bar.addEventListener('mousemove',setXY);
  bar.addEventListener('mouseleave',()=>bar.classList.remove('reveal'));
});
