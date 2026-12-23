// Recent papers on the home page: arrows and dots for a native scroll-snap track.
// Without this script the track can still be scrolled by touch, wheel, or keyboard.
for (const slides of document.querySelectorAll('.paper-slides')) {
  const track = slides.querySelector('.slides-track');
  const figures = [...track.children];
  if (figures.length < 2) continue;
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const show = index => track.scrollTo({left: ((index + figures.length) % figures.length) * track.clientWidth});
  const button = (className, label, text, action) => {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = className;
    element.setAttribute('aria-label', label);
    element.textContent = text;
    element.addEventListener('click', action);
    return element;
  };
  const controls = document.createElement('div');
  controls.className = 'slides-controls';
  const dots = figures.map((figure, index) => button('slides-dot', `Paper ${index + 1}`, '', () => show(index)));
  controls.append(button('slides-arrow', 'Previous paper', '‹', () => show(current() - 1)), ...dots,
    button('slides-arrow', 'Next paper', '›', () => show(current() + 1)));
  slides.append(controls);
  const update = () => dots.forEach((dot, index) => dot.toggleAttribute('aria-current', index === current()));
  track.addEventListener('scroll', update, {passive: true});
  update();
}
