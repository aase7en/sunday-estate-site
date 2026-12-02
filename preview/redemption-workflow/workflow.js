const steps = [...document.querySelectorAll('.steps a')];
const position = document.querySelector('#position');
const sections = steps.map(link => document.getElementById(link.hash.slice(1)));

function showStep() {
  const matched = steps.findIndex(link => link.hash === location.hash);
  const active = Math.max(0, matched);
  sections.forEach((section, index) => {
    section.hidden = index !== active;
    if (index === active) steps[index].setAttribute('aria-current', 'step');
    else steps[index].removeAttribute('aria-current');
  });
  position.textContent = 'ขั้นตอน ' + (active + 1) + ' จาก ' + steps.length;
}

document.querySelector('main').addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const next = steps.findIndex(step => step.hash === link.hash);
  if (next < 0) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  showStep();
  steps[next].focus({ preventScroll: true });
  steps[next].scrollIntoView({ block: 'nearest' });
});
window.addEventListener('hashchange', showStep);
window.addEventListener('popstate', showStep);
showStep();

const toggle = document.querySelector('#theme');
const scheme = window.matchMedia('(prefers-color-scheme: dark)');
let themeOverride;
function updateThemeButton() {
  const dark = themeOverride ? themeOverride === 'dark' : scheme.matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  toggle.textContent = dark ? 'ธีมสว่าง' : 'ธีมมืด';
  toggle.setAttribute('aria-label', dark ? 'เปลี่ยนเป็นธีมสว่าง' : 'เปลี่ยนเป็นธีมมืด');
}
toggle.addEventListener('click', () => {
  themeOverride = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  updateThemeButton();
});
scheme.addEventListener('change', updateThemeButton);
updateThemeButton();
toggle.hidden = false;
