const header = document.querySelector('.site-header');
const links = [...document.querySelectorAll('.section-nav a')];
const sections = links.map(link => document.querySelector(link.getAttribute('href')));
let pending = false;

function update() {
  pending = false;
  const boundary = header.getBoundingClientRect().bottom + 32;
  let active = -1;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= boundary) active = index;
  });
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    active = sections.length - 1;
  }
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function schedule() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(update);
  }
}

new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
  schedule();
}).observe(header);
// Section heights can change when a brief slides open or fonts finish loading.
const observer = new ResizeObserver(schedule);
sections.forEach(section => observer.observe(section));
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
window.addEventListener('hashchange', schedule);
update();
