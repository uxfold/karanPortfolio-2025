/* Desktop-only hover preview (iframe) — v1.0 */
document.addEventListener('DOMContentLoaded', () => {

  /* Bail on devices without real hover */
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const LAYER = document.body.appendChild(document.createElement('div'));
  const HIDE_DELAY = 5000;      // 5 s grace
  let z = 1000;                 // stacking context

  /* Build / reuse window for a card */
  function getWin(card){
    if (card._previewWin) return card._previewWin;
    const win = document.createElement('div');
    win.className = 'preview-window';
    win.innerHTML = '<iframe loading="lazy"></iframe>';
    card._previewWin = win;
    LAYER.appendChild(win);
    return win;
  }

  function show(card){
    clearTimeout(card._hideTimer);

    const href = card.getAttribute('href');
    if (!href) return;

    const win = getWin(card);
    const iframe = win.firstElementChild;
    if (iframe.src !== href) iframe.src = href;

    /* position beside the card */
    const r = card.getBoundingClientRect();
    const top  = scrollY + r.top + 8;
    let left   = scrollX + r.right - 160;
    if (left + 400 > scrollX + innerWidth)
      left = scrollX + r.left - 416;

    Object.assign(win.style,{top:`${top}px`,left:`${left}px`,zIndex:++z});
    win.classList.add('show');

    const stay = () => clearTimeout(card._hideTimer);
    const hide = () => card._hideTimer = setTimeout(
      () => win.classList.remove('show'), HIDE_DELAY
    );

    [card,win].forEach(el=>{
      el.onmouseenter = stay;
      el.onmouseleave = hide;
    });
  }

  /* attach once to every work card that needs a preview */
  document.querySelectorAll('.project-card[data-preview="iframe"]')
    .forEach(card => card.addEventListener('mouseenter',() => show(card)));
});
