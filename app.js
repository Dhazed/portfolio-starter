'use strict';
const copy = window.PORTFOLIO_COPY;
const projects = copy.projects;
const roles = copy.roles;
const disciplines = copy.disciplines;
const studies = window.PORTFOLIO_STUDIES;
const profile = window.PORTFOLIO_PROFILE || {};
const STORAGE_KEY = 'portfolio-lang';
const shapes = {
 identity:'<rect x="26" y="18" width="132" height="84" rx="8"/><rect x="38" y="31" width="35" height="34" rx="4"/><circle cx="55" cy="42" r="6"/><path d="M45 60q10-15 20 0M85 35h57M85 47h45M85 59h52M38 81h105"/><rect x="148" y="61" width="45" height="34" rx="5" fill="#171717"/><path d="m159 78 7 7 16-17" stroke="#D64B24"/>',
 industry:'<rect x="18" y="16" width="175" height="90" rx="7"/><path d="M30 33h151M79 40v53M30 93h151M38 77l12-15 10 5 10-18"/><rect x="92" y="45" width="36" height="19" rx="3"/><rect x="144" y="70" width="31" height="19" rx="3"/><path d="M128 55h31v15M110 64v14h34" stroke="#D64B24"/>',
 mobile:'<rect x="40" y="8" width="58" height="104" rx="10"/><rect x="116" y="8" width="58" height="104" rx="10"/><path d="M54 19h30M130 19h30M52 48h34M52 73h34M128 45h34M128 68h34M128 87h23"/><path d="M54 55v11m5-11v11m6-11v11m4-11v11m8-11v11m5-11v11" stroke="#D64B24"/>',
 health:'<rect x="16" y="18" width="120" height="83" rx="7"/><path d="M28 34h96M45 44v45M58 48h55M58 60h55M58 72h35"/><rect x="121" y="31" width="63" height="80" rx="8" fill="#171717"/><path d="M136 45h33M151 52v19m-9-9h18M135 82h35M135 92h25" stroke="#D64B24"/>',
 video:'<rect x="18" y="19" width="175" height="67" rx="6"/><path d="M34 32h42v40H34zM84 32h42v40H84zM134 32h42v40h-42zM18 98h175"/><path d="m50 44 14 8-14 8zM106 87v23M154 87v23" stroke="#D64B24"/>',
 ai:'<rect x="22" y="40" width="45" height="38" rx="5"/><rect x="88" y="29" width="45" height="58" rx="5"/><rect x="154" y="40" width="45" height="38" rx="5"/><path d="M67 59h21M133 59h21M110 29V15h67v25M110 87v17H44V78"/><path d="m98 58 8-9 7 17 10-9M33 53h23M33 62h18M166 51h20M166 63h20" stroke="#D64B24"/>'
};
const el = (tag, cls, content) => {const node = document.createElement(tag); if (cls) node.className = cls; if (content !== undefined) node.textContent = content; return node;};
const tagsFor = (tags) => {const node = el('div', 'tags'); tags.forEach(t => node.append(el('span', '', t))); return node;};
const makeLink = (label, href, cls = 'text-link', external = true) => {const a = el('a', cls, label); a.href = href; if (external) {a.target = '_blank'; a.rel = 'noopener noreferrer';} return a;};
const fill = (template, tokens) => Object.entries(tokens).reduce((s, [k, v]) => s.split('{' + k + '}').join(v), template);
function initialLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'it' || q === 'en') return q;
  try {return localStorage.getItem(STORAGE_KEY) === 'it' ? 'it' : 'en';}
  catch (e) {return 'en';}
}
let lang = initialLang();
let opener = null;
let openId = null;
function t(key) {return (copy.ui[lang] && copy.ui[lang][key]) || copy.ui.en[key] || key;}
function rememberLang() {try {localStorage.setItem(STORAGE_KEY, lang);} catch (e) {}}
const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('#case-dialog');
const timeline = document.querySelector('#timeline');
const contact = document.querySelector('#contact-links');
function renderProjects() {
  const filter = document.querySelector('.filter.active')?.dataset.filter || 'all';
  grid.replaceChildren();
  projects.forEach((p, i) => {
    const text = p[lang];
    const card = el('article', 'project');
    card.dataset.id = p.id;
    card.dataset.categories = p.category.join(' ');
    const visual = el('div', 'project-visual');
    visual.setAttribute('aria-hidden', 'true');
    visual.append(el('span', 'visual-code', fill(t('project.code'), {n: String(i + 1).padStart(2, '0')})));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 220 120');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', '#171717');
    svg.setAttribute('stroke-width', '1.6');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.innerHTML = shapes[p.visual];
    visual.append(svg);
    const body = el('div', 'project-body');
    const button = el('button', 'project-button', t('project.view'));
    button.type = 'button';
    button.setAttribute('aria-label', fill(t('project.viewLabel'), {title: text.title}));
    button.addEventListener('click', () => openCase(p, button));
    body.append(el('span', 'index', text.label), el('h3', '', text.title), el('p', '', text.summary), tagsFor(p.tags), button);
    card.append(visual, body);
    card.hidden = filter !== 'all' && !p.category.includes(filter);
    grid.append(card);
  });
  if (openId) opener = grid.querySelector(`[data-id="${openId}"] .project-button`);
}
function renderCase(p) {
  const text = p[lang];
  const content = document.querySelector('#case-content');
  content.replaceChildren();
  const title = el('h2', '', text.title);
  title.id = 'case-title';
  content.append(el('p', 'eyebrow', text.label), title, el('p', '', text.role), tagsFor(p.tags));
  content.append(el('h3', '', t('dialog.challenge')), el('p', '', text.challenge), el('h3', '', t('dialog.contribution')));
  const list = el('ul');
  text.contribution.forEach(s => list.append(el('li', '', s)));
  content.append(list, el('h3', '', t('dialog.architecture')), el('p', '', text.architecture));
  if (p.url) content.append(makeLink(t('dialog.reference'), p.url));
  content.append(el('p', 'case-note', t('dialog.note')));
}
function openCase(p, button) {
  opener = button;
  openId = p.id;
  renderCase(p);
  dialog.showModal();
  document.body.classList.add('no-scroll');
  document.querySelector('#close-dialog').focus();
}
function renderRoles() {
  timeline.replaceChildren();
  roles.forEach(role => {
    const text = role[lang];
    const row = el('article', 'role');
    const details = el('div');
    details.append(el('h3', '', text.title), el('p', 'org', text.org), el('p', '', text.description));
    row.append(el('time', '', text.date), details);
    timeline.append(row);
  });
  timeline.append(el('p', 'muted', t('experience.note')));
}
function renderContact() {
  contact.replaceChildren();
  if (profile.email) contact.append(makeLink(t('contact.email'), `mailto:${profile.email}`, 'button primary', false));
  if (profile.linkedin) contact.append(makeLink(t('contact.linkedin'), profile.linkedin, 'button secondary', true));
  if (profile.github) contact.append(makeLink(t('contact.github'), profile.github, 'button secondary', true));
  if (profile.cv) {
    const link = makeLink(t('contact.cv'), profile.cv, 'button secondary', false);
    link.setAttribute('download', '');
    contact.append(link);
  }
  document.querySelector('#contact-empty').hidden = contact.children.length > 0;
}
function renderName() {
  const name = profile.name && profile.name !== 'YOUR NAME' ? profile.name : t('profile.placeholder');
  document.querySelectorAll('[data-name]').forEach(n => {n.textContent = name;});
}
function applyStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(node => {node.textContent = t(node.getAttribute('data-i18n'));});
  document.querySelectorAll('[data-i18n-aria]').forEach(node => {node.setAttribute('aria-label', t(node.getAttribute('data-i18n-aria')));});
  document.querySelectorAll('[data-set-lang]').forEach(button => {button.setAttribute('aria-pressed', String(button.getAttribute('data-set-lang') === lang));});
  const named = profile.name && profile.name !== 'YOUR NAME';
  document.title = named ? fill(t('meta.titleNamed'), {name: profile.name}) : t('meta.title');
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', t('meta.description'));
}
let activeDiscipline = 'frontend';
const disciplineBoard = document.querySelector('#discipline-board');
const disciplineQuery = window.matchMedia('(max-width: 860px)');
function fillStage(stage) {
  const discipline = disciplines.find(item => item.id === activeDiscipline);
  const text = discipline[lang];
  const button = document.getElementById('discipline-tab-' + discipline.id);
  stage.setAttribute('role', 'region');
  if (button) stage.setAttribute('aria-labelledby', button.id);
  stage.classList.remove('is-entering');
  stage.replaceChildren(el('p', 'discipline-copy', text.text));
  stage.append(el('p', 'discipline-kicker', text.meta));
  const tech = el('p', 'discipline-tech');
  text.technologies.forEach((name, index) => {
    if (index) {
      tech.append(el('span', 'discipline-sep', '·'));
    }
    tech.append(el('span', 'discipline-token', name));
  });
  const related = el('div', 'discipline-related');
  related.append(el('p', 'discipline-kicker', text.related));
  const list = el('ul', 'discipline-links');
  discipline.links.forEach(link => {
    const item = el('li');
    if (link.type === 'project') {
      const project = projects.find(entry => entry.id === link.id);
      if (!project) return;
      const open = el('button', 'text-link', project[lang].title);
      open.type = 'button';
      open.setAttribute('aria-label', fill(t('project.viewLabel'), {title: project[lang].title}));
      open.addEventListener('click', () => openCase(project, open));
      item.append(open);
    } else item.append(makeLink(link[lang], link.href));
    list.append(item);
  });
  related.append(list);
  const figure = el('figure', 'discipline-figure');
  const draw = studies && studies[discipline.visual];
  if (draw) figure.append(draw());
  figure.append(el('figcaption', '', text.figure));
  stage.append(tech, related, figure);
  void stage.offsetWidth;
  stage.classList.add('is-entering');
}
function placeStage(stage) {
  if (disciplineQuery.matches) {
    const item = disciplineBoard.querySelector(`.discipline-item[data-id="${activeDiscipline}"]`);
    item.append(stage);
    disciplineBoard.classList.add('is-accordion');
  } else {
    disciplineBoard.append(stage);
    disciplineBoard.classList.remove('is-accordion');
  }
}
function renderDisciplines() {
  const activeEl = document.activeElement;
  const restore = activeEl && disciplineBoard.contains(activeEl) ? activeEl.dataset.discipline : '';
  disciplineBoard.replaceChildren();
  const index = el('div', 'discipline-index');
  disciplines.forEach((discipline, position) => {
    const text = discipline[lang];
    const item = el('article', 'discipline-item');
    item.dataset.id = discipline.id;
    if (discipline.id === activeDiscipline) item.classList.add('is-active');
    const heading = el('h3', 'discipline-heading');
    const button = el('button', 'discipline-button');
    button.type = 'button';
    button.id = 'discipline-tab-' + discipline.id;
    button.dataset.discipline = discipline.id;
    button.setAttribute('aria-expanded', String(discipline.id === activeDiscipline));
    button.setAttribute('aria-controls', 'discipline-stage');
    const mark = el('span', 'discipline-mark', discipline.id === activeDiscipline ? '–' : '+');
    mark.setAttribute('aria-hidden', 'true');
    button.append(el('span', 'discipline-num', String(position + 1).padStart(2, '0')), el('span', 'discipline-name', text.title), mark);
    heading.append(button);
    item.append(heading);
    index.append(item);
  });
  const stage = el('div', 'discipline-stage');
  stage.id = 'discipline-stage';
  disciplineBoard.append(index);
  placeStage(stage);
  fillStage(stage);
  if (restore) document.getElementById('discipline-tab-' + restore)?.focus();
}
function selectDiscipline(id, shouldFocus) {
  if (!disciplines.some(item => item.id === id) || id === activeDiscipline) {
    if (shouldFocus) document.getElementById('discipline-tab-' + id)?.focus();
    return;
  }
  activeDiscipline = id;
  disciplineBoard.querySelectorAll('.discipline-item').forEach(item => {
    const on = item.dataset.id === id;
    item.classList.toggle('is-active', on);
    const button = item.querySelector('.discipline-button');
    button.setAttribute('aria-expanded', String(on));
    const mark = button.querySelector('.discipline-mark');
    if (mark) mark.textContent = on ? '–' : '+';
  });
  const stage = document.getElementById('discipline-stage');
  placeStage(stage);
  fillStage(stage);
  if (shouldFocus) document.getElementById('discipline-tab-' + id)?.focus();
}
function applyAll() {
  applyStatic();
  renderName();
  renderProjects();
  renderRoles();
  renderContact();
  renderDisciplines();
  if (openId && dialog.open) {
    const project = projects.find(p => p.id === openId);
    if (project) renderCase(project);
  }
}
function setLanguage(next) {
  const value = next === 'it' ? 'it' : 'en';
  if (value === lang) return;
  lang = value;
  rememberLang();
  const url = new URL(location.href);
  if (lang === 'en') url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  applyAll();
}
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => {b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button));});
  document.querySelectorAll('.project').forEach(card => {card.hidden = button.dataset.filter !== 'all' && !card.dataset.categories.split(' ').includes(button.dataset.filter);});
}));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {if (e.target === dialog) dialog.close();});
dialog.addEventListener('close', () => {
  document.body.classList.remove('no-scroll');
  const target = opener && opener.isConnected && !opener.closest('[hidden]') ? opener : document.querySelector('.filter.active');
  openId = null;
  opener = null;
  target?.focus();
});
document.querySelectorAll('[data-set-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.getAttribute('data-set-lang'))));
disciplineBoard.addEventListener('click', event => {
  const button = event.target.closest('.discipline-button');
  if (!button || !disciplineBoard.contains(button)) return;
  selectDiscipline(button.dataset.discipline, false);
});
disciplineBoard.addEventListener('keydown', event => {
  const button = event.target.closest?.('.discipline-button');
  if (!button || !disciplineBoard.contains(button)) return;
  const buttons = [...disciplineBoard.querySelectorAll('.discipline-button')];
  const index = buttons.indexOf(button);
  if (index < 0) return;
  let next = null;
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = buttons[(index + 1) % buttons.length];
  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = buttons[(index - 1 + buttons.length) % buttons.length];
  else if (event.key === 'Home') next = buttons[0];
  else if (event.key === 'End') next = buttons[buttons.length - 1];
  if (!next) return;
  event.preventDefault();
  selectDiscipline(next.dataset.discipline, true);
});
disciplineQuery.addEventListener('change', () => {
  const stage = document.getElementById('discipline-stage');
  if (stage) placeStage(stage);
});
document.querySelector('#year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');
const closeMenu = () => {nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');};
toggle.addEventListener('click', () => {const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open));});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => {if (e.key === 'Escape' && nav.classList.contains('open')) {closeMenu(); toggle.focus();}});
rememberLang();
applyAll();
