'use strict';

// Highlight the current section, including when arriving through a fragment link.
const nav = Array.from(document.querySelectorAll('nav a'));
const sections = nav.map(a => document.querySelector(a.hash));
function updateNav() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const target = nav.findIndex(a => a.hash === location.hash);
  const firstVisible = sections.reduce((last, s, i) => s.getBoundingClientRect().top <= 128 ? i : last, 0);
  const visibleTarget = target >= 0 && sections[target].getBoundingClientRect().top > 0;
  const index = atEnd ? (visibleTarget ? target : nav.length - 1) : firstVisible;
  nav.forEach((a, i) => {
    if (i === index) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
window.addEventListener('hashchange', updateNav);
updateNav();

// The method diagram gives the first stopping point for each example track.
const step = document.querySelector('#step');
const examples = [
  'A and B pass. C fails its first test and stops.',
  'A and B both pass the second test. C stays stopped.',
  'A and B both pass the third test. Each can try a looser threshold.',
  'A fails and stops. B passes and continues on the same audit.',
  'B passes its fifth test. A and C have already stopped.',
  'B stops at the sixth threshold. All three tracks have stopped, so the remaining thresholds stay untested.'
];
const tracks = [...document.querySelectorAll('.track')];
function renderTracks() {
  const current = Number(step.value);
  document.querySelector('#step-label').value = current;
  document.querySelector('#step-note').textContent = examples[current - 1];
  step.setAttribute('aria-valuetext', 'Threshold ' + current + ' of 6');
  for (const track of tracks) {
    const passes = Number(track.dataset.passes);
    const cells = [];
    for (let n = 1; n <= 8; n++) {
      const cell = document.createElement('i');
      cell.setAttribute('aria-hidden', 'true');
      if (n <= current) cell.className = n <= passes ? 'pass' : n === passes + 1 ? 'fail' : '';
      cells.push(cell);
    }
    const summary = document.createElement('span');
    summary.className = 'sr';
    summary.textContent = ' has ' + Math.min(current, passes) + ' passes' + (current > passes ? ' and has stopped.' : ' so far.');
    track.replaceChildren(track.firstElementChild, summary, ...cells);
  }
}
step.addEventListener('input', renderTracks);
renderTracks();
document.querySelector('.legend').hidden = false;
document.querySelector('.controls').hidden = false;

const diagram = document.querySelector('#diagram');
if (typeof diagram.showModal === 'function') {
  document.querySelector('#diagram-link').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    diagram.showModal();
  });
  diagram.addEventListener('click', event => {
    if (event.target === diagram) diagram.close();
  });
}

// Keep release links and the citation editable in the repository, independently of the layout.
function publicUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}
async function getResource(path) {
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) throw new Error('Could not load ' + path);
  return response;
}
async function showResources() {
  const links = await (await getResource('links.json')).json();
  const arxiv = publicUrl(links.arxiv);
  if (arxiv && arxiv.hostname === 'arxiv.org' && arxiv.pathname.startsWith('/abs/')) {
    const entry = document.querySelector('#arxiv');
    entry.href = arxiv.href;
    entry.hidden = false;
  }
  const code = publicUrl(links.code);
  if (code) {
    const button = document.querySelector('#hero-code');
    button.href = code.href;
    button.target = '_blank';
    button.rel = 'noopener';
    button.classList.add('released');
    button.setAttribute('aria-label', 'View the code repository');
    button.querySelector('.soon').hidden = true;
    document.querySelector('#implementation .status').hidden = true;
    document.querySelector('#implementation p').hidden = true;
    const repository = document.querySelector('#repository');
    repository.href = code.href;
    repository.hidden = false;
  }
}
showResources().catch(error => console.warn(error.message));

const copy = document.querySelector('#copy');
async function showCitation() {
  const text = (await (await getResource('citation.bib')).text()).trim();
  if (!text.startsWith('@')) return;
  const bib = document.querySelector('#bibtex');
  bib.textContent = text;
  bib.parentElement.hidden = false;
  copy.hidden = false;
  updateNav();
}
showCitation().catch(error => console.warn(error.message));
let timer;
copy.addEventListener('click', async () => {
  const bib = document.querySelector('#bibtex');
  const label = copy.querySelector('span');
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(bib.textContent);
    label.textContent = 'Copied';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(bib);
    label.textContent = 'Text selected';
  }
  timer = setTimeout(() => { label.textContent = 'Copy BibTeX'; }, 2400);
});
