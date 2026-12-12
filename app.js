'use strict';
const copy = window.PORTFOLIO_COPY;
const projects = copy.projects;
const roles = copy.roles;
const disciplines = copy.disciplines;
const studies = window.PORTFOLIO_STUDIES;
const profile = window.PORTFOLIO_PROFILE || {};
const STORAGE_KEY = 'portfolio-lang';
const el = (tag, cls, content) => {const node = document.createElement(tag); if (cls) node.className = cls; if (content !== undefined) node.textContent = content; return node;};
const makeLink = (label, href, cls = 'text-link', external = true) => {const a = el('a', cls, label); a.href = href; if (external) {a.target = '_blank'; a.rel = 'noopener noreferrer';} return a;};
const fill = (template, tokens) => Object.entries(tokens).reduce((s, [k, v]) => s.split('{' + k + '}').join(v), template);
const isProject = document.body.dataset.page === 'project';
function initialLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'it' || q === 'en') return q;
  try {return localStorage.getItem(STORAGE_KEY) === 'it' ? 'it' : 'en';}
  catch (e) {return 'en';}
}
let lang = initialLang();
function t(key) {return (copy.ui[lang] && copy.ui[lang][key]) || copy.ui.en[key] || key;}
function rememberLang() {try {localStorage.setItem(STORAGE_KEY, lang);} catch (e) {}}
function pageHref(file, hash) {
  const params = new URLSearchParams();
  if (lang === 'it') params.set('lang', 'it');
  const query = params.toString();
  return file + (query ? '?' + query : '') + (hash || '');
}
function projectHref(id, hash = '') {
  const params = new URLSearchParams({id});
  if (lang === 'it') params.set('lang', 'it');
  return 'project.html?' + params + hash;
}
function refreshHomeLinks() {
  document.querySelectorAll('[data-home]').forEach((anchor) => {
    anchor.href = pageHref('index.html', anchor.getAttribute('data-home') || '');
  });
}
const grid = document.querySelector('#project-grid');
const archiveToggle = document.querySelector('#archive-toggle');
const archiveLimit = 6;
let archiveExpanded = false;
// Start with work that hasn't already appeared in the five selected studies.
const archiveProjects = [
  ...projects.filter(p => !p.category.includes('featured')),
  ...projects.filter(p => p.category.includes('featured'))
];
const timeline = document.querySelector('#timeline');
const contact = document.querySelector('#contact-links');
function renderProjects() {
  const filter=document.querySelector('.filter.active')?.dataset.filter||'all';
  const query=(document.querySelector('#project-search')?.value||'').trim().toLowerCase();
  const browsing = filter === 'all' && !query;
  grid.classList.toggle('is-filtered', !browsing);
  if (archiveToggle) {
    archiveToggle.hidden = !browsing || projects.length <= archiveLimit;
    archiveToggle.setAttribute('aria-expanded', String(archiveExpanded));
    archiveToggle.textContent = archiveExpanded ? t('archive.collapse') : fill(t('archive.expand'), {total: projects.length});
  }
  grid.replaceChildren();
  let visible=0;
  archiveProjects.forEach((p,i)=>{
    const text=p[lang],card=el('article','project archive-row');
    card.dataset.id=p.id;card.dataset.categories=p.category.join(' ');
    const searchText=[text.title,text.summary,text.role,text.label,...p.tags].join(' ').toLowerCase();
    card.hidden = browsing
      ? !archiveExpanded && i >= archiveLimit
      : (filter !== 'all' && !p.category.includes(filter)) || !searchText.includes(query);
    if(!card.hidden) visible++;
    const link=el('a','project-button',text.title);link.href=projectHref(p.id);link.setAttribute('aria-label',fill(t('project.viewLabel'),{title:text.title}));
    const body=el('div','archive-name');
    const category=el('span','project-label archive-category');if(studies?.projectIcon)category.append(studies.projectIcon(p.id));category.append(document.createTextNode(text.label));body.append(category,link,el('p','archive-summary',text.summary));
    const role=el('div','archive-role');role.append(el('p','project-meta',text.role),el('p','archive-tech',p.tags.slice(0,4).join(' · ')));
    const arrow = el('span', 'archive-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    card.append(el('span','index',String(i+1).padStart(2,'0')),body,role,arrow);grid.append(card);
  });
  const count=document.querySelector('#archive-count');if(count)count.textContent=String(visible).padStart(2,'0')+' / '+projects.length;
  const empty=document.querySelector('#archive-empty');if(empty)empty.hidden=visible!==0;
  const search=document.querySelector('#project-search');if(search)search.setAttribute('placeholder',t('archive.search'));
}
function renderFeatured(){
  const target=document.querySelector('#featured-work');if(!target)return;
  target.replaceChildren();
  projects.filter(p=>p.category.includes('featured')).forEach((p,i)=>{
    const text=p[lang],card=el('article','feature-case feature-'+p.id),figure=el('figure','feature-visual'),caption=el('figcaption','index',t('project.conceptual'));
    if(studies?.project)figure.append(studies.project(p.visual,p.id));figure.append(caption);
    const content=el('div','feature-copy');
    const lead=el('p','feature-label');lead.append(el('span','feature-no','0'+(i+1)));if(studies?.projectIcon)lead.append(studies.projectIcon(p.id));lead.append(el('span','index',text.label));
    const link=el('a','feature-link',t('project.view'));link.href=projectHref(p.id);
    content.append(lead,el('h3','',text.title),el('p','feature-summary',text.summary),el('p','feature-tech',p.tags.slice(0,6).join(' / ')));
    const actions = el('div', 'feature-actions');
    actions.append(link);
    if (typeof window.PORTFOLIO_DEMOS?.[p.id] === 'function') {
      actions.append(makeLink(t('case.preview'), projectHref(p.id, '#project-demo'), 'feature-link', false));
    }
    content.append(actions);
    card.append(figure,content);target.append(card);
  });
}
function refreshStudio(){
  document.querySelectorAll('[data-theme-icon]').forEach(node=>{if(studies?.icon)node.replaceChildren(studies.icon(node.getAttribute('data-theme-icon')));});
  document.querySelectorAll('[data-project-link]').forEach(a=>{a.href = projectHref(a.getAttribute('data-project-link'), '#project-demo');});

}
function caseBlock(label, body) {
  const section = el('section', 'case-block');
  const heading=el('h2','',label);section.append(heading,body);
  return section;
}
function listOf(items) {
  const list = el('ul');
  items.forEach((item) => list.append(el('li', '', item)));
  return list;
}
function stackLine(tags) {
  const stack = el('p', 'case-stack');
  tags.forEach((name, index) => {
    if (index) {
      stack.append(document.createTextNode(' '));
      stack.append(el('span', 'discipline-sep', '·'));
      stack.append(document.createTextNode(' '));
    }
    stack.append(el('span', 'discipline-token', name));
  });
  return stack;
}
function currentProject() {
  const fromQuery = new URLSearchParams(location.search).get('id');
  const fromHash = decodeURIComponent(location.hash.replace(/^#/, ''));
  const id = fromQuery || fromHash;
  return projects.find((project) => project.id === id) || null;
}
function relatedProjects(project) {
  const shared = projects.filter((item) => item.id !== project.id && item.category.some((cat) => cat !== 'featured' && project.category.includes(cat)));
  if (shared.length) return shared.slice(0, 3);
  const index = projects.findIndex((item) => item.id === project.id);
  return [projects[(index - 1 + projects.length) % projects.length], projects[(index + 1) % projects.length]];
}
function pagerLink(project, cls, label) {
  const link = el('a', cls);
  link.href = projectHref(project.id);
  link.append(el('span', 'index', label), el('span', 'case-pager-title', project[lang].title));
  return link;
}
function renderDemo(project, parent) {
  const demos = window.PORTFOLIO_DEMOS || {};
  const mount = demos[project.id];
  if (typeof mount !== 'function') return;
  const section = el('section', 'demo');
  section.id = 'project-demo';
  section.tabIndex = -1;
  section.setAttribute('aria-label', t('case.demo'));
  const inner = el('div', 'shell');
  const stage = el('div', 'demo-stage');
  inner.append(el('h2', '', t('case.demo')), stage);
  section.append(inner);
  parent.append(section);
  mount(stage, {lang: lang, project: project});
}
function renderProjectPage() {
  const main = document.querySelector('#main');
  const project = currentProject();
  const expanded = main.querySelector('.case-technical')?.open;
  main.replaceChildren();
  const meta = document.querySelector('meta[name="description"]');
  if (!project) {
    const missing = el('div', 'shell case-missing');
    const back = el('a', 'case-back');
    const mark = el('span', 'case-back-mark', '←');
    mark.setAttribute('aria-hidden', 'true');
    back.href = pageHref('index.html', '#work');
    back.append(mark, document.createTextNode(t('case.back')));
    missing.append(back, el('h1', '', t('case.missing')));
    main.append(missing);
    document.title = t('case.missing');
    return;
  }
  const text = project[lang];
  const index = projects.findIndex((item) => item.id === project.id);
  const dark = index % 2 === 0;
  const article = el('article', 'case ' + (dark ? 'tone-dark' : 'tone-light'));
  const intro = el('header', 'shell case-intro');
  const back = el('a', 'case-back');
  const mark = el('span', 'case-back-mark', '←');
  mark.setAttribute('aria-hidden', 'true');
  back.href = pageHref('index.html', '#work');
  back.append(mark, document.createTextNode(t('case.back')));
  const kicker = el('p', 'eyebrow');
  const rule = el('span', 'rule');
  rule.setAttribute('aria-hidden', 'true');
  kicker.append(rule);if(studies?.projectIcon)kicker.append(studies.projectIcon(project.id));kicker.append(document.createTextNode(text.label));
  intro.append(back, kicker, el('h1', '', text.title), el('p', 'case-lead', text.summary), el('p', 'case-role', text.role), el('p', 'case-kicker', t('case.stack')), stackLine(project.tags));
  if (typeof window.PORTFOLIO_DEMOS?.[project.id] === 'function') {
    // Older links use the fragment for the project ID. Keep it when jumping to a demo.
    const demoHref = new URLSearchParams(location.search).has('id') ? '#project-demo' : projectHref(project.id, '#project-demo');
    intro.append(makeLink(t('case.try'), demoHref, 'case-demo-link', false));
  }
  const figure = el('figure', 'case-visual' + (dark ? ' on-dark' : '') + (project.visual === 'mobile' ? ' is-portrait' : ''));
  const frame = el('div', 'shell case-visual-frame');
  if (studies && typeof studies.project === 'function') frame.append(studies.project(project.visual,project.id));
  frame.append(el('figcaption', '', t('project.conceptual')));
  figure.append(frame);
  const story = el('div', 'shell case-story');
  const detail=text.detail;
  const narrative=el('div','case-narrative');
  if(detail){
    const overview=el('section','case-context');
    const contextLabel=el('p','index',t('case.context'));overview.append(contextLabel,el('p','case-context-text',detail.context));
    const reading=el('aside','diagram-reading');
    reading.append(el('p','index',t('case.diagram')),el('p','',detail.diagram));
    narrative.append(overview,reading);
  }
  story.append(
    caseBlock(t('case.challenge'), el('p', '', text.challenge)),
    caseBlock(t('case.contribution'), listOf(text.contribution))
  );
  const technical = el('details', 'case-technical');
  technical.open = Boolean(expanded);
  const technicalBody = el('div', 'case-technical-body');
  technical.append(el('summary', '', t('case.technical')), technicalBody);
  story.append(technical);
  technicalBody.append(
    caseBlock(t('case.architecture'), el('p', '', text.architecture)),
    caseBlock(t('case.decisions'), listOf(text.decisions))
  );
  if(detail){
    const walkthrough=el('section','case-walkthrough');
    walkthrough.append(el('p','index',t('case.workflow')));
    detail.steps.forEach((step,i)=>{
      const row=el('article','walkthrough-step');
      const mark=el('span','walkthrough-number',String(i+1).padStart(2,'0'));
      const body=el('div','walkthrough-body');body.append(el('h3','',step.title),el('p','',step.text));
      row.append(mark,body);walkthrough.append(row);
    });
    const conclusion=el('section','case-perspective');
    conclusion.append(el('p','index',t('case.value')),el('p','perspective-text',detail.value));
    const boundary=el('aside','case-boundary');boundary.append(el('p','index',t('case.scope')),el('p','',detail.scope));
    technicalBody.append(walkthrough);
    story.append(conclusion, boundary);
  }
  story.append(el('p', 'case-note', t('case.note')));
  if (project.url) story.append(makeLink(t('case.reference'), project.url));
  const demoHost = el('div', 'case-demo-host');
  renderDemo(project, demoHost);
  const close = el('div', 'case-close');
  const closeInner = el('div', 'shell');
  const relatedSection = el('section', 'case-related');
  const relatedList = el('ul');
  relatedProjects(project).forEach((item) => {
    const li = el('li');
    const related = el('a', 'text-link', item[lang].title);
    related.href = projectHref(item.id);
    li.append(related);
    relatedList.append(li);
  });
  relatedSection.append(el('h2', '', t('case.related')), relatedList);
  const pager = el('nav', 'case-pager');
  pager.setAttribute('aria-label', t('case.pager'));
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  pager.append(pagerLink(prev, 'case-prev', t('case.previous')), pagerLink(next, 'case-next', t('case.next')));
  closeInner.append(relatedSection, pager);
  close.append(closeInner);
  const spread=el('div','case-spread');spread.append(intro,figure);
  const shell=el('div','shell case-narrative-shell');shell.append(narrative);
  article.append(spread, demoHost, shell, story, close);
  main.append(article);
  const named = profile.name && profile.name !== 'YOUR NAME' ? profile.name : '';
  document.title = named ? fill(t('case.metaTitle'), {title: text.title, name: named}) : fill(t('case.metaTitleAnon'), {title: text.title});
  if (meta) meta.setAttribute('content', text.summary);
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
  const first = contact.children[0];
  if (first) first.className = 'button primary';
  document.querySelector('#contact-empty').hidden = Boolean(first);
}
function renderName() {
  const publicName = profile.name && profile.name !== 'YOUR NAME' ? profile.name : '';
  const name = publicName || t('profile.placeholder');
  const identity = document.querySelector('#hero-identity');
  if (identity) {
    const handle = profile.github?.match(/^https:\/\/github\.com\/([\w-]+)\/?$/i)?.[1];
    identity.hidden = !publicName && !handle;
    identity.textContent = publicName;
    if (!publicName && handle) identity.append(makeLink('@' + handle, profile.github));
  }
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
  if (window.LIVING_GEOMETRY && typeof window.LIVING_GEOMETRY.syncLabels === 'function') window.LIVING_GEOMETRY.syncLabels();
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
      const open = el('a', 'text-link', project[lang].title);
      open.href = projectHref(project.id);
      open.setAttribute('aria-label', fill(t('project.viewLabel'), {title: project[lang].title}));
      item.append(open);
    } else item.append(makeLink(link[lang], link.href));
    list.append(item);
  });
  related.append(list);
  stage.append(tech, related);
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
  refreshHomeLinks();
  if (isProject) {
    renderProjectPage();
    return;
  }
  renderProjects();
  renderFeatured();
  refreshStudio();
  renderRoles();
  renderContact();
  renderDisciplines();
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
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  renderProjects();
}));
document.querySelector('#project-search')?.addEventListener('input',renderProjects);
archiveToggle?.addEventListener('click', () => {
  archiveExpanded = !archiveExpanded;
  renderProjects();
  if (archiveExpanded) grid.querySelectorAll('.project-button')[archiveLimit]?.focus();
  else archiveToggle.scrollIntoView({block: 'nearest'});
});
document.querySelectorAll('[data-set-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.getAttribute('data-set-lang'))));
if (disciplineBoard) {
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
}
disciplineQuery.addEventListener('change', () => {
  const stage = document.getElementById('discipline-stage');
  if (stage) placeStage(stage);
});
function mountHeroPlate() {
  const hero = document.querySelector('.hero');
  const slot = hero && hero.querySelector('.hero-plate');
  if (!slot) return;
  const geometry = window.LIVING_GEOMETRY;
  if (geometry && typeof geometry.mount === 'function') {
    try {
      geometry.mount(slot);
      return;
    } catch (error) {
      console.error(error);
    }
  }
  if (!studies || typeof studies.hero !== 'function') return;
  slot.replaceChildren(studies.hero());
}
document.querySelector('#year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');
const closeMenu = () => {nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');};
toggle.addEventListener('click', () => {const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open));});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => {if (e.key === 'Escape' && nav.classList.contains('open')) {closeMenu(); toggle.focus();}});
window.addEventListener('hashchange', () => {
  if (isProject && !new URLSearchParams(location.search).has('id')) applyAll();
});
rememberLang();
applyAll();
mountHeroPlate();
