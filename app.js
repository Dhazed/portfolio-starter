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
const isArchive = document.body.dataset.page === 'archive';
const isGeometry = document.body.dataset.page === 'geometry';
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
  const params = new URLSearchParams();
  if (lang === 'it') params.set('lang', 'it');
  const query = params.toString();
  const extra = String(hash || '').replace(/^#/, '');
  return 'case-' + encodeURIComponent(id) + '.html' + (query ? '?' + query : '') + (extra ? '#' + extra : '');
}
function refreshHomeLinks() {
  document.querySelectorAll('[data-page-link]').forEach(a => {a.href = pageHref(a.getAttribute('data-page-link'), '');});
  document.querySelectorAll('[data-contact-nav]').forEach(a => {a.hidden = !(profile.email || profile.linkedin || profile.cv);});
  document.querySelectorAll('[data-home]').forEach((anchor) => {
    anchor.href = pageHref('index.html', anchor.getAttribute('data-home') || '');
  });
}
const grid = document.querySelector('#project-grid');
const archiveToggle = document.querySelector('#archive-toggle');
const archiveLimit = 6;
let archiveExpanded = isArchive;
// Keep the first six archive rows distinct from both selections above them.
function sectionFor(project) {
  if (project.category.includes('featured')) return 'work';
  if (project.category.includes('research')) return 'research';
  return 'archive';
}
const archiveProjects = [
  ...projects.filter(p => sectionFor(p) === 'archive'),
  ...projects.filter(p => sectionFor(p) !== 'archive')
];
const timeline = document.querySelector('#timeline');
const contact = document.querySelector('#contact-links');
function normalizeSearch(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-_/’']/g, ' ');
}
function searchableText(value) {
  if (typeof value === 'string') return value;
  return Object.values(value || {}).map(searchableText).join(' ');
}
const searchIndex = new Map(projects.map(p => {
  const role = roles.find(r => r.project === p.id);
  const fields = [p.en, p.it, p.tags, role?.en, role?.it];
  return [p.id, {
    content: normalizeSearch(searchableText(fields)),
    topics: normalizeSearch(searchableText(copy.topics[p.id]))
  }];
}));
function renderProjects() {
  hideTechTip();
  const filter=document.querySelector('.filter.active')?.dataset.filter||'all';
  const query = normalizeSearch(document.querySelector('#project-search')?.value || '').trim();
  const terms = query.split(/\s+/);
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
    const tags = text.tags || p.tags;
    const index = searchIndex.get(p.id);
    const related = terms.filter(word => !index.content.includes(word));
    card.hidden = browsing
      ? !archiveExpanded && i >= archiveLimit
      : (filter !== 'all' && !p.category.includes(filter)) || related.some(word => !index.topics.includes(word));
    if(!card.hidden) visible++;
    const link=el('a','project-button',text.title);link.href=projectHref(p.id);link.setAttribute('aria-label',fill(t('project.viewLabel'),{title:text.title}));
    const body=el('div','archive-name');
    const category=el('span','project-label archive-category');if(studies?.projectIcon)category.append(studies.projectIcon(p.id));category.append(document.createTextNode(text.label));body.append(category,link,el('p','archive-summary',text.summary));
    if (related.length && !card.hidden) {
      body.append(el('p','topic-match', t('archive.topic') + ' · ' + related.join(' ')));
    }
    const role=el('div','archive-role');role.append(el('p','project-meta',text.role),techLine(tags.slice(0,4),'·','archive-tech'));
    const arrow = el('span', 'archive-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    card.append(el('span','index',String(i+1).padStart(2,'0')),body,role,arrow);grid.append(card);
  });
  const count=document.querySelector('#archive-count');if(count)count.textContent=String(visible).padStart(2,'0')+' / '+projects.length;
  const empty=document.querySelector('#archive-empty');if(empty)empty.hidden=visible!==0;
  const search=document.querySelector('#project-search');if(search)search.setAttribute('placeholder',t('archive.search'));
}
function storeLinks(project) {
  const group = el('div', 'store-links');
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', t('project.stores') + ' · ' + project[lang].title);
  for (const [platform, label] of [['ios', 'App Store · iOS'], ['android', 'Google Play · Android']]) {
    const url = project.stores[platform];
    if (!url) continue;
    const link = makeLink(label, url, 'store-link');
    link.setAttribute('aria-label', label + ' · ' + project[lang].title);
    link.append(el('span', 'store-arrow', '↗'));
    group.append(link);
  }
  return group;
}

function projectActions(project) {
  const actions = el('div', 'feature-actions');
  const link = makeLink(t('project.view'), projectHref(project.id), 'feature-link', false);
  link.setAttribute('aria-label', fill(t('project.viewLabel'), {title: project[lang].title}));
  actions.append(link);
  if (typeof window.PORTFOLIO_DEMOS?.[project.id] === 'function') {
    const demo = makeLink(t('case.preview'), projectHref(project.id, 'project-demo'), 'feature-link', false);
    demo.setAttribute('aria-label', t('case.preview') + ' ' + project[lang].title);
    actions.append(demo);
  }
  if (project.id === 'fpga' && project.url) {
    actions.append(makeLink(t('about.pub.link') + ' ↗', project.url, 'feature-link'));
  }
  return actions;
}

function projectDrawing(project) {
  const svg = studies.project(project.visual, project.id, lang);
  const text = project[lang];
  svg.removeAttribute('aria-hidden');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', text.detail?.diagram || text.title);
  return svg;
}

function renderSelection(target, section, selection = projects.filter(p => sectionFor(p) === section)) {
  target.replaceChildren();
  const research = section === 'research';
  selection.forEach(project => {
    const text = project[lang];
    const card = el('article', (research ? 'research-case' : 'feature-case') + ' feature-' + project.id);
    const figure = el('figure', 'feature-visual');
    if (studies?.project) figure.append(projectDrawing(project));
    const content = el('div', 'feature-copy');
    const lead = el('p', 'feature-label');
    if (studies?.projectIcon) lead.append(studies.projectIcon(project.id));
    lead.append(el('span', 'index', text.label));
    const title = el('h3');
    if (research) title.textContent = text.title;
    else title.append(makeLink(text.title, projectHref(project.id), 'feature-title', false));
    const summary = research ? text.summary : text.spot || text.summary;
    content.append(lead, title, el('p', 'feature-summary', summary));
    if (research) {
      const key = 'research.' + project.id;
      const note = el('div', 'research-note');
      note.append(el('p', 'index', t(key)), el('p', '', t(key + '.note')));
      content.append(note);
    } else {
      content.append(techLine((text.tags || project.tags).slice(0, 4), '·', 'feature-tech'));
    }
    const actions = projectActions(project);
    if (project.stores) actions.append(storeLinks(project));
    content.append(actions);
    card.append(figure, content);
    target.append(card);
  });
}
// Featured themes share one clock for the active underline and automatic rotation.
const featuredGroups = copy.featuredGroups;
const featuredGrid = document.querySelector('#featured-work');
const FEATURED_INTERVAL = 15000;
let featuredIndex = 0;
const featuredMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let featuredVisible = false;
let featuredHover = false;
let featuredFrame = null;
let featuredStartedAt = null;
let featuredElapsed = 0;
let featuredBar = null;
let featuredChanging = false;
let featuredVersion = 0;
let featuredAnimations = [];
function paintFeaturedProgress(elapsed) {
  if (featuredBar) featuredBar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, elapsed / FEATURED_INTERVAL)) + ')';
}
function stopFeaturedClock() {
  if (featuredFrame !== null) cancelAnimationFrame(featuredFrame);
  featuredFrame = null;
  if (featuredStartedAt !== null) featuredElapsed = Math.min(FEATURED_INTERVAL, featuredElapsed + performance.now() - featuredStartedAt);
  featuredStartedAt = null;
  paintFeaturedProgress(featuredElapsed);
}
function scheduleFeatured() {
  if (!featuredGrid) return;
  stopFeaturedClock();
  if (featuredMotion.matches || featuredChanging || !featuredVisible || document.hidden || featuredHover || featuredGrid.contains(document.activeElement) || (document.querySelector('#featured-controls').contains(document.activeElement) && document.querySelector('#featured-controls').dataset.pointer !== 'true')) return;
  featuredStartedAt = performance.now();
  const tick = now => {
    const elapsed = featuredElapsed + now - featuredStartedAt;
    paintFeaturedProgress(elapsed);
    if (elapsed >= FEATURED_INTERVAL) {
      featuredFrame = null;
      featuredStartedAt = null;
      featuredElapsed = FEATURED_INTERVAL;
      showFeatured(featuredIndex + 1, false);
    } else {
      featuredFrame = requestAnimationFrame(tick);
    }
  };
  featuredFrame = requestAnimationFrame(tick);
}
function updateFeaturedControls() {
  const steps = document.querySelector('#featured-steps');
  if (!steps.children.length) {
    featuredGroups.forEach((group, index) => {
      const button = el('button', 'featured-step');
      button.type = 'button';
      button.setAttribute('aria-controls', 'featured-work');
      const progress = el('span', 'featured-progress');
      progress.setAttribute('aria-hidden', 'true');
      button.append(el('span', 'featured-step-label'), progress);
      button.addEventListener('click', () => showFeatured(index, true));
      steps.append(button);
    });
  }
  [...steps.children].forEach((button, index) => {
    const title = featuredGroups[index][lang].slice(0, 2).join(' ').replace(/\.$/, '');
    button.querySelector('.featured-step-label').textContent = title;
    const label = fill(t('work.carousel.status'), {current:index + 1,total:featuredGroups.length,title});
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', String(index === featuredIndex));
    const bar = button.querySelector('.featured-progress');
    bar.style.transform = 'scaleX(0)';
    if (index === featuredIndex) featuredBar = bar;
  });
  paintFeaturedProgress(featuredElapsed);
}
function renderFeatured(announce = false) {
  if (!featuredGrid) return;
  const group = featuredGroups[featuredIndex];
  const [line1, line2, intro] = group[lang];
  document.querySelector('#featured-line1').textContent = line1;
  document.querySelector('#featured-line2').textContent = line2;
  document.querySelector('#featured-intro').textContent = intro;
  renderSelection(featuredGrid, 'work', group.projects.map(id => projects.find(project => project.id === id)));
  updateFeaturedControls();
  if (announce) document.querySelector('#featured-status').textContent = fill(t('work.carousel.status'), {
    current: featuredIndex + 1, total: featuredGroups.length, title: line1 + ' ' + line2
  });
}
function clearFeaturedAnimations() {
  featuredAnimations.forEach(animation => animation.cancel());
  featuredAnimations = [];
}
function refreshFeatured() {
  if (!featuredGrid) return;
  featuredVersion++;
  clearFeaturedAnimations();
  stopFeaturedClock();
  featuredChanging = false;
  featuredElapsed = 0;
  renderFeatured();
  scheduleFeatured();
}
function featuredTargets() {
  return [document.querySelector('#featured-title'), document.querySelector('#featured-intro'), ...featuredGrid.children];
}
function animateFeatured(entering, direction) {
  const neutral = {opacity:1,transform:'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)'};
  featuredAnimations = featuredTargets().map((node, index) => {
    const angle = entering ? direction : -direction;
    const turned = {opacity:0,transform:index < 2
      ? 'perspective(1000px) rotateX(' + (angle * 8) + 'deg) translateY(' + (angle * 5) + 'px)'
      : 'perspective(1000px) rotateY(' + (angle * 5) + 'deg) translateY(' + (entering ? 6 : -4) + 'px)'};
    return node.animate(entering ? [turned, neutral] : [neutral, turned], {
      duration: entering ? 360 : 160,
      delay: entering && index >= 2 ? (index - 2) * 45 : 0,
      easing: entering ? 'cubic-bezier(.22,1,.36,1)' : 'ease-in',
      fill:'both'
    });
  });
  return Promise.allSettled(featuredAnimations.map(animation => animation.finished));
}
async function showFeatured(index, announce) {
  if (!featuredGrid) return;
  const next = (index + featuredGroups.length) % featuredGroups.length;
  const direction = index < featuredIndex ? -1 : 1;
  const version = ++featuredVersion;
  const wasChanging = featuredChanging;
  clearFeaturedAnimations();
  stopFeaturedClock();
  featuredChanging = true;
  hideTechTip();
  if (next === featuredIndex || featuredMotion.matches || typeof featuredGrid.animate !== 'function') {
    featuredIndex = next;
    featuredElapsed = 0;
    featuredChanging = false;
    renderFeatured(announce);
    scheduleFeatured();
    return;
  }
  if (!wasChanging) {
    await animateFeatured(false, direction);
    if (version !== featuredVersion) return;
    clearFeaturedAnimations();
  }
  featuredIndex = next;
  featuredElapsed = 0;
  renderFeatured(announce);
  await animateFeatured(true, direction);
  if (version !== featuredVersion) return;
  clearFeaturedAnimations();
  featuredChanging = false;
  scheduleFeatured();
}
function mountFeatured() {
  if (!featuredGrid) return;
  const controls = document.querySelector('#featured-controls');
  controls.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    const buttons = [...document.querySelector('#featured-steps').children];
    const focused = buttons.indexOf(document.activeElement);
    const current = focused < 0 ? featuredIndex : focused;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
      : (current + (event.key === 'ArrowLeft' ? -1 : 1) + buttons.length) % buttons.length;
    buttons[next].focus();
    showFeatured(next, true);
  });
  featuredGrid.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    featuredHover = true;
    scheduleFeatured();
  });
  featuredGrid.addEventListener('pointerleave', () => { featuredHover = false; scheduleFeatured(); });
  for (const area of [featuredGrid, controls]) {
    area.addEventListener('focusin', scheduleFeatured);
    area.addEventListener('focusout', () => setTimeout(scheduleFeatured, 0));
  }
  // Pointer selection should restart autoplay even when the clicked button retains focus.
  controls.addEventListener('pointerdown', () => {
    controls.dataset.pointer = 'true';
  });
  controls.addEventListener('keydown', () => { delete controls.dataset.pointer; });
  controls.addEventListener('focusout', () => { delete controls.dataset.pointer; });
  document.addEventListener('visibilitychange', scheduleFeatured);
  featuredMotion.addEventListener('change', () => {
    if (featuredMotion.matches) refreshFeatured();
    else scheduleFeatured();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      featuredVisible = entries[0].isIntersecting;
      scheduleFeatured();
    });
    observer.observe(controls);
  } else { featuredVisible = true; scheduleFeatured(); }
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
function techCopy(name) {
  const book = window.PORTFOLIO_TECH;
  if (!book) return '';
  const key = book.alias[name] || name;
  const entry = book.entries[key];
  return entry ? (entry[lang] || entry.en || '') : '';
}
let techTipNode = null;
let techTipOwner = null;
let techTipScrollY = 0;
function techTipEl() {
  if (techTipNode) return techTipNode;
  techTipNode = el('p', 'tech-tip');
  techTipNode.id = 'tech-tip';
  techTipNode.setAttribute('role', 'tooltip');
  techTipNode.hidden = true;
  document.body.append(techTipNode);
  return techTipNode;
}
function tokenFrom(node, line) {
  let current = node;
  while (current && current !== line) {
    if (current.classList && current.classList.contains('tech-token')) return current;
    current = current.parentElement || null;
  }
  return null;
}
function placeTechTip(token) {
  const tip = techTipEl();
  tip.textContent = token.getAttribute('data-tip') || '';
  tip.hidden = false;
  tip.classList.remove('is-open');
  if (typeof token.getBoundingClientRect !== 'function' || typeof window.innerWidth !== 'number') {
    tip.classList.add('is-open');
    return;
  }
  const width = Math.min(256, window.innerWidth - 16);
  tip.style.maxWidth = width + 'px';
  const rect = token.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();
  let left = rect.left;
  left = Math.max(8, Math.min(left, window.innerWidth - tipRect.width - 8));
  const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) || 0;
  let top = rect.bottom + 8;
  if (top + tipRect.height > window.innerHeight - 8) top = Math.max(bar + 8, rect.top - tipRect.height - 8);
  tip.style.left = left + 'px';
  tip.style.top = top + 'px';
  tip.classList.add('is-open');
}
function showTechTip(token) {
  if (!token || !token.getAttribute('data-tip')) return;
  if (techTipOwner && techTipOwner !== token) {
    techTipOwner.classList.remove('is-hot');
    techTipOwner.removeAttribute('aria-describedby');
  }
  token.classList.add('is-hot');
  token.setAttribute('aria-describedby', 'tech-tip');
  const line = token.parentElement;
  if (line && line.classList.contains('tech-line')) line.setAttribute('aria-describedby', 'tech-tip');
  techTipOwner = token;
  techTipScrollY = window.scrollY || 0;
  placeTechTip(token);
}
function hideTechTip() {
  if (techTipOwner) {
    techTipOwner.classList.remove('is-hot');
    techTipOwner.removeAttribute('aria-describedby');
    const line = techTipOwner.parentElement;
    if (line && line.classList.contains('tech-line')) line.removeAttribute('aria-describedby');
  }
  techTipOwner = null;
  if (techTipNode) {
    techTipNode.hidden = true;
    techTipNode.classList.remove('is-open');
  }
}
function techToken(name) {
  const token = el('span', 'tech-token', name);
  const copy = techCopy(name);
  if (copy) token.setAttribute('data-tip', copy);
  return token;
}
function techLine(tags, separator, extraClass) {
  const line = el('p', 'tech-line');
  if (extraClass) line.classList.add(extraClass);
  tags.forEach((name, index) => {
    if (index) line.append(el('span', 'tech-sep', separator));
    line.append(techToken(name));
  });
  if (tags.some((name) => techCopy(name))) line.setAttribute('tabindex', '0');
  line.addEventListener('mouseover', (event) => {
    const token = tokenFrom(event.target, line);
    if (token) showTechTip(token);
  });
  line.addEventListener('mouseout', (event) => {
    const token = tokenFrom(event.target, line);
    if (!token) return;
    const next = event.relatedTarget ? tokenFrom(event.relatedTarget, line) : null;
    if (next) return;
    hideTechTip();
  });
  line.addEventListener('focus', () => {
    const first = [...line.querySelectorAll('.tech-token')].find((token) => token.getAttribute('data-tip'));
    if (first) showTechTip(first);
  });
  line.addEventListener('blur', () => hideTechTip());
  line.addEventListener('keydown', (event) => {
    const tokens = [...line.querySelectorAll('.tech-token')].filter((token) => token.getAttribute('data-tip'));
    if (!tokens.length) return;
    const index = Math.max(0, tokens.indexOf(techTipOwner));
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = tokens[(index + 1) % tokens.length];
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = tokens[(index - 1 + tokens.length) % tokens.length];
    else if (event.key === 'Escape') {hideTechTip(); return;}
    else return;
    event.preventDefault();
    showTechTip(next);
  });
  line.addEventListener('pointerup', (event) => {
    if (!window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const token = tokenFrom(event.target, line);
    if (!token) return;
    if (techTipOwner === token) hideTechTip();
    else showTechTip(token);
  });
  return line;
}
function stackLine(tags) {
  return techLine(tags, '·', 'case-stack');
}
function currentProject() {
  const fixed = document.body.dataset.project;
  if (fixed) return projects.find(project => project.id === fixed) || null;
  const fromQuery = new URLSearchParams(location.search).get('id');
  const raw = decodeURIComponent(location.hash.replace(/^#/, ''));
  const hashId = raw.split('/')[0];
  const id = fromQuery || (hashId && hashId !== 'project-demo' ? hashId : '');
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
  const heading = el('div', 'demo-heading');
  heading.append(el('h2', '', t('case.demo')));
  inner.append(heading, stage);
  if (['energy','industry'].includes(project.id)) {
    section.classList.add('demo-console');
    const open = el('button', 'demo-expand', lang === 'it' ? 'Schermo intero' : 'Full screen');
    const dialog = el('dialog', 'demo-screen');
    const bar = el('div', 'demo-heading');
    const close = el('button', 'demo-expand', lang === 'it' ? 'Chiudi' : 'Close');
    open.type = close.type = 'button';
    open.setAttribute('aria-haspopup','dialog');
    dialog.setAttribute('aria-label', project[lang].title);
    bar.append(el('strong','',project[lang].title),close);
    dialog.append(bar);
    heading.append(open);
    inner.append(dialog);

    // Keep the original controls and running simulation when changing views.
    function fit(){
      if (!dialog.open) return;
      const width = Math.min(1440,bar.clientWidth);
      stage.style.width = width+'px';
      const available = dialog.clientHeight-bar.offsetHeight-16;
      const scale = width < 800 ? 1 : Math.max(.8,Math.min(1,available/stage.offsetHeight));
      stage.style.zoom = String(scale);
    }
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(fit) : null;
    open.addEventListener('click',()=>{
      dialog.append(stage);
      dialog.showModal();
      dialog.scrollTop=0;
      fit();
      observer?.observe(stage);
      window.addEventListener('resize',fit);
    });
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{
      observer?.disconnect();
      window.removeEventListener('resize',fit);
      stage.style.width = stage.style.zoom = '';
      inner.append(stage);
      open.focus({preventScroll:true});
    });
  }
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
  const section = sectionFor(project);
  back.href = section === 'archive' ? pageHref('archive.html', '') : pageHref('index.html', '#' + section);
  back.append(mark, document.createTextNode(t(section === 'work' ? 'case.back' : section + '.back')));
  const kicker = el('p', 'eyebrow');
  const rule = el('span', 'rule');
  rule.setAttribute('aria-hidden', 'true');
  kicker.append(rule);if(studies?.projectIcon)kicker.append(studies.projectIcon(project.id));kicker.append(document.createTextNode(text.label));
  const tags = text.tags || project.tags || [];
  intro.append(back, kicker, el('h1', '', text.title), el('p', 'case-lead', text.summary), el('p', 'case-role', text.role));
  if (tags.length) intro.append(el('p', 'case-kicker', t(text.teams ? 'case.areas' : 'case.stack')), stackLine(tags));
  if (project.stores) {
    intro.append(storeLinks(project));
    if (text.storeNote) intro.append(el('p', 'store-note', text.storeNote));
  }
  if (typeof window.PORTFOLIO_DEMOS?.[project.id] === 'function') {
    // Query ids can jump with #project-demo. Fragment ids must keep the slug or the redirect loses the case.
    const demoHref = document.body.dataset.project || new URLSearchParams(location.search).has('id') ? '#project-demo' : '#'+encodeURIComponent(project.id)+'/project-demo';
    intro.append(makeLink(t('case.try'), demoHref, 'case-demo-link', false));
  }
  const figure = el('figure', 'case-visual' + (dark ? ' on-dark' : '') + (project.visual === 'mobile' ? ' is-portrait' : ''));
  const frame = el('div', 'shell case-visual-frame');
  if (studies && typeof studies.project === 'function') frame.append(projectDrawing(project));
  const zoom = el('button', 'diagram-zoom', t('case.zoom'));
  zoom.type = 'button';
  frame.id = 'project-drawing';
  zoom.setAttribute('aria-controls', frame.id);
  zoom.setAttribute('aria-pressed', 'false');
  function setZoom(on) {
    figure.classList.toggle('is-zoomed', on);
    if (on) {
      frame.setAttribute('tabindex','0');
      frame.focus({preventScroll:true});
    } else {
      frame.scrollLeft = 0;
      frame.removeAttribute('tabindex');
      zoom.focus({preventScroll:true});
    }
    zoom.setAttribute('aria-pressed', String(on));
    zoom.textContent = t(on ? 'case.zoomReset' : 'case.zoom');
  }
  zoom.addEventListener('click', () => setZoom(!figure.classList.contains('is-zoomed')));
  figure.addEventListener('keydown', event => {
    if (event.key === 'Escape' && figure.classList.contains('is-zoomed')) setZoom(false);
  });
  figure.append(zoom, frame);
  const story = el('div', 'shell case-story');
  const detail=text.detail;
  const narrative=el('div','case-narrative');
  if(detail){
    const overview=el('section','case-context');
    overview.append(el('p','case-context-text',detail.context));
    const reading=el('aside','diagram-reading');
    reading.append(el('p','index',t('case.diagram')),el('p','',detail.diagram));
    narrative.append(overview,reading);
  }
  if (text.teams) {
    for (const team of text.teams) {
      story.append(caseBlock(team.title, listOf(team.work)));
    }
  } else {
    story.append(
      text.brief ? caseBlock(t('case.context'), el('p', '', text.brief))
                 : caseBlock(t('case.challenge'), el('p', '', text.challenge)),
      caseBlock(t('case.contribution'), listOf(text.contribution))
    );
  }
  if (detail) {
    const technical = el('details', 'case-technical');
    technical.open = Boolean(expanded);
    const technicalBody = el('div', 'case-technical-body');
    technical.append(el('summary', '', t(text.teams ? 'case.maintenance' : 'case.technical')), technicalBody);
    story.append(technical);
    technicalBody.append(
      caseBlock(t('case.architecture'), el('p', '', text.architecture)),
      caseBlock(t('case.decisions'), listOf(text.decisions))
    );
    const walkthrough=el('section','case-walkthrough');
    walkthrough.append(el('p','index',t(text.teams ? 'case.maintenanceSteps' : 'case.workflow')));
    detail.steps.forEach((step,i)=>{
      const row=el('article','walkthrough-step');
      const mark=el('span','walkthrough-number',String(i+1).padStart(2,'0'));
      const body=el('div','walkthrough-body');body.append(el('h3','',step.title),el('p','',step.text));
      row.append(mark,body);walkthrough.append(row);
    });
    const conclusion=el('section','case-perspective');
    const perspective = project.id === 'myca' ? 'case.rethink' : project.id === 'fpga' ? 'case.results' : 'case.value';
    conclusion.append(el('p','index',t(perspective)),el('p','perspective-text',detail.value));
    technicalBody.append(walkthrough);
    if (detail.scope) {
      const boundary = el('aside', 'case-boundary');
      boundary.append(el('p', 'index', t('case.scope')), el('p', '', detail.scope));
      technicalBody.append(boundary);
    }
    story.append(conclusion);
  }
  if (project.url) {
    const label = project.id === 'fpga' ? t('about.pub.link') + ' ↗' : t('case.reference');
    story.append(makeLink(label, project.url));
  }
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
  article.append(spread);
  if (detail) article.append(shell);
  article.append(demoHost, story, close);
  main.append(article);
  const rawHash = decodeURIComponent(location.hash.replace(/^#/, ''));
  if ((rawHash === 'project-demo' || rawHash.endsWith('/project-demo')) && demoHost.querySelector('#project-demo')?.focus) {
    demoHost.querySelector('#project-demo').focus();
  }
  const named = profile.name && profile.name !== 'YOUR NAME' ? profile.name : '';
  document.title = named ? fill(t('case.metaTitle'), {title: text.title, name: named}) : fill(t('case.metaTitleAnon'), {title: text.title});
  if (meta) meta.setAttribute('content', text.summary);
}
function renderRoles() {
  const previous = el('details', 'earlier-roles');
  previous.open = Boolean(timeline.querySelector('.earlier-roles')?.open);
  const visible = [
    ...roles.filter(role => role.current),
    ...roles.filter(role => role.project === 'identity'),
    ...roles.filter(role => role.teaching)
  ];
  const earlier = roles.filter(role => !visible.includes(role) && !role.engagement);
  previous.append(el('summary', '', fill(t('experience.earlier'), {count: earlier.length})));

  function roleEntry(role) {
    const text = role[lang];
    const row = el('article', 'role');
    const heading = el('div', 'role-heading');
    const details = el('div', 'role-details');
    if (role.teaching) {
      row.id = 'teaching';
      row.classList.add('teaching');
      heading.append(el('p', 'index teaching-label', t('teaching.label')));
    }
    heading.append(el('h3', '', text.title), el('p', 'org', text.org));
    details.append(el('p', '', text.description));
    if (text.workshop) {
      details.append(el('h4', 'index', t('teaching.course')), el('p', '', text.workshop));
    }
    if (text.assignments) {
      const assignments = listOf(text.assignments);
      assignments.setAttribute('aria-label', t('assignments'));
      details.append(assignments);
    }
    if (role.project) {
      const project = projects.find(p => p.id === role.project);
      const link = makeLink(t('case.openWork') + ' ↗', projectHref(role.project), 'text-link', false);
      link.setAttribute('aria-label', t('case.openWork') + ' · ' + project[lang].title);
      details.append(link);
    }
    row.append(heading, details);
    return row;
  }

  timeline.replaceChildren(...visible.map(roleEntry));
  if (earlier.length) {
    previous.append(...earlier.map(roleEntry));
    timeline.append(previous);
  }
}
function renderContact() {
  contact.replaceChildren();
  if (profile.email) contact.append(makeLink(t('contact.email'), `mailto:${profile.email}`, 'button primary', false));
  if (profile.linkedin) contact.append(makeLink(t('contact.linkedin'), profile.linkedin, 'button secondary', true));
  if (profile.cv) {
    const link = makeLink(t('contact.cv'), profile.cv, 'button secondary', false);
    link.setAttribute('download', '');
    contact.append(link);
  }
  const first = contact.children[0];
  if (first) first.className = 'button primary';
  document.querySelector('#contact').hidden = !first;
}
function renderName() {
  const publicName = profile.name && profile.name !== 'YOUR NAME' ? profile.name : '';
  const name = publicName || t('profile.placeholder');
  const identity = document.querySelector('#hero-identity');
  if (identity) {
    identity.hidden = !publicName;
    identity.textContent = publicName;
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
  hideTechTip();
  const discipline = disciplines.find(item => item.id === activeDiscipline);
  const text = discipline[lang];
  const button = document.getElementById('discipline-tab-' + discipline.id);
  stage.setAttribute('role', 'region');
  if (button) stage.setAttribute('aria-labelledby', button.id);
  stage.classList.remove('is-entering');
  stage.replaceChildren(el('p', 'discipline-copy', text.text));
  stage.append(el('p', 'discipline-kicker', text.meta));
  const tech = techLine(text.technologies, '·', 'discipline-tech');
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
  hideTechTip();
  applyStatic();
  renderName();
  refreshHomeLinks();
  if (isProject) {
    renderProjectPage();
    return;
  }
  if (isArchive) {renderProjects(); return;}
  if (isGeometry) return;
  if (grid) renderProjects();
  refreshFeatured();
  renderSelection(document.querySelector('#research-work'), 'research');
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

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');
const closeMenu = () => {nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');};
toggle.addEventListener('click', () => {const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open));});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (nav.classList.contains('open')) {closeMenu(); toggle.focus(); return;}
  if (techTipOwner) hideTechTip();
});
window.addEventListener('scroll', () => {
  if (!techTipOwner) return;
  if (Math.abs((window.scrollY || 0) - techTipScrollY) < 24) {
    placeTechTip(techTipOwner);
    return;
  }
  hideTechTip();
}, true);
window.addEventListener('resize', () => {if (techTipOwner) placeTechTip(techTipOwner);});
window.addEventListener('hashchange', () => {
  if (isProject && !document.body.dataset.project && !new URLSearchParams(location.search).has('id')) applyAll();
});
rememberLang();
applyAll();
mountFeatured();
mountHeroPlate();
