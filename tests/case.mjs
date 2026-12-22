import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const fail = (msg) => {failed += 1; console.error(msg);};

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const projectHtml = fs.readFileSync(path.join(root, 'project.html'), 'utf8');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const demoSource = fs.readFileSync(path.join(root, 'demos.js'), 'utf8');
const cssSource = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');

if (indexHtml.includes('<dialog') || indexHtml.includes('case-dialog')) fail('home still has a case dialog');
if (!projectHtml.includes('data-page="project"') || !projectHtml.includes('demos.js')) fail('project page shell');
if (!appSource.includes('function projectHref') || !appSource.includes('function renderProjectPage') || !appSource.includes('function renderDemo')) fail('case page renderer');
if (/showModal|openCase|case-dialog/.test(appSource)) fail('modal case studies are still wired');
if (!demoSource.includes('PORTFOLIO_DEMOS')) fail('expected interactive studies');
if (/dialog|\.tags\b|\.no-scroll/.test(cssSource)) fail('dialog or badge styles remain');

function matches(node, sel) {
  if (!node || node.tag === '#text') return false;
  let rest = sel.trim();
  if (/^[a-zA-Z]/.test(rest)) {
    const tag = rest.match(/^[a-zA-Z0-9-]+/)[0];
    if (node.tag !== tag) return false;
    rest = rest.slice(tag.length);
  }
  while (rest) {
    if (rest[0] === '.') {
      const name = rest.match(/^\.([A-Za-z0-9_-]+)/);
      if (!name || !node.classList.contains(name[1])) return false;
      rest = rest.slice(name[0].length);
    } else if (rest[0] === '#') {
      const name = rest.match(/^#([A-Za-z0-9_-]+)/);
      if (!name || node.id !== name[1]) return false;
      rest = rest.slice(name[0].length);
    } else if (rest[0] === '[') {
      const attr = rest.match(/^\[([^\]]+)\]/);
      if (!attr) return false;
      const eq = attr[1].match(/^([^=]+)="([^"]*)"$/);
      if (eq) {
        if (node.getAttribute(eq[1]) !== eq[2]) return false;
      } else if (node.getAttribute(attr[1]) === null) return false;
      rest = rest.slice(attr[0].length);
    } else return false;
  }
  return true;
}

class El {
  constructor(tag) {
    this.tag = tag;
    this._classes = new Set();
    this.children = [];
    this.attrs = {};
    this.dataset = {};
    this.textContent = '';
    this.hidden = false;
    this.listeners = {};
    this.style = {setProperty() {}};
    const classes = this._classes;
    this.classList = {
      contains: (name) => classes.has(name),
      add: (...names) => names.forEach((name) => classes.add(name)),
      remove: (...names) => names.forEach((name) => classes.delete(name)),
      toggle: (name, force) => {
        const on = force === undefined ? !classes.has(name) : Boolean(force);
        if (on) classes.add(name);
        else classes.delete(name);
        return on;
      }
    };
  }
  get className() {return [...this._classes].join(' ');}
  set className(value) {
    this._classes.clear();
    String(value || '').split(/\s+/).filter(Boolean).forEach((name) => this._classes.add(name));
  }
  get id() {return this.attrs.id || '';}
  set id(value) {this.attrs.id = String(value);}
  get href() {return this.attrs.href || '';}
  set href(value) {this.attrs.href = String(value);}
  setAttribute(key, value) {
    this.attrs[key] = String(value);
    if (key === 'class') this.className = String(value);
    if (key.startsWith('data-')) {
      const prop = key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      this.dataset[prop] = String(value);
    }
  }
  getAttribute(key) {return Object.prototype.hasOwnProperty.call(this.attrs, key) ? this.attrs[key] : null;}
  removeAttribute(key) {delete this.attrs[key];}
  append(...nodes) {
    // append() moves an existing node when the discipline panel changes position.
    for (const node of nodes) {
      if (node && typeof node === 'object') {
        const previous = node.parentElement;
        if (previous) previous.children = previous.children.filter(child => child !== node);
        node.parentElement = this;
      }
      this.children.push(node);
    }
  }
  prepend(...nodes) {
    nodes.forEach((node) => {if (node && typeof node === 'object') node.parentElement = this;});
    this.children.unshift(...nodes);
  }
  replaceChildren(...nodes) {
    this.children.forEach((node) => {if (node && typeof node === 'object') node.parentElement = null;});
    this.children = [];
    this.append(...nodes);
  }
  addEventListener(type, fn) {(this.listeners[type] ||= []).push(fn);}
  removeEventListener() {}
  focus() {}
  contains(node) {return node === this || this.children.some((child) => child.contains?.(node));}
  closest(selector) {
    let current = this;
    while (current) {
      if (matches(current, selector)) return current;
      current = current.parentElement || null;
    }
    return null;
  }
  querySelector(sel) {return this.querySelectorAll(sel)[0] || null;}
  querySelectorAll(sel) {
    const found = [];
    const walk = (node) => node.children.forEach((child) => {if (matches(child, sel)) found.push(child); walk(child);});
    walk(this);
    return found;
  }
}

function text(node) {
  if (!node) return '';
  if (!node.children || node.children.length === 0) return node.textContent || '';
  return node.children.map(text).join('');
}

function makeDocument(page) {
  const html = new El('html');
  const head = new El('head');
  const meta = new El('meta');
  meta.setAttribute('name', 'description');
  meta.setAttribute('content', 'site');
  head.append(meta);
  const body = new El('body');
  if (page === 'project') body.dataset.page = 'project';
  const year = new El('span');
  year.id = 'year';
  const toggle = new El('button');
  toggle.className = 'menu-toggle';
  const nav = new El('nav');
  nav.id = 'nav-links';
  const navLink = new El('a');
  navLink.setAttribute('data-home', '#work');
  navLink.href = 'index.html#work';
  nav.append(navLink);
  const en = new El('button');
  en.setAttribute('data-set-lang', 'en');
  const it = new El('button');
  it.setAttribute('data-set-lang', 'it');
  const main = new El('main');
  main.id = 'main';
  body.append(year, toggle, nav, en, it, main);
  if (page === 'home') {
    const hero = new El('section');
    hero.className = 'hero';
    const plate = new El('div');
    plate.className = 'hero-plate';
    const identity = new El('p');
    identity.id = 'hero-identity';
    hero.append(identity, plate);
    const filters = ['all', 'enterprise', 'mobile', 'personal'].map((name) => {
      const button = new El('button');
      button.className = name === 'all' ? 'filter active' : 'filter';
      button.setAttribute('data-filter', name);
      return button;
    });
    const featured = new El('div');
    featured.id = 'featured-work';
    const research = new El('div');
    research.id = 'research-work';
    const grid = new El('div');
    grid.id = 'project-grid';
    const expand = new El('button');
    expand.id = 'archive-toggle';
    expand.scrollIntoView = () => {};
    const search = new El('input');
    search.id = 'project-search';
    const count = new El('span');
    count.id = 'archive-count';
    const board = new El('div');
    board.id = 'discipline-board';
    const timeline = new El('div');
    timeline.id = 'timeline';
    const contact = new El('div');
    contact.id = 'contact-links';
    const panel = new El('section');
    panel.id = 'contact';
    panel.append(contact);
    main.append(hero, featured, research, ...filters, search, count, grid, expand, board, timeline, panel);
  }
  html.append(head, body);
  const document = {
    documentElement: html,
    body,
    title: '',
    activeElement: null,
    createElement: (tag) => new El(tag),
    createElementNS: (_ns, tag) => new El(tag),
    createTextNode: (value) => {const node = new El('#text'); node.textContent = value; return node;},
    querySelector(sel) {return this.querySelectorAll(sel)[0] || null;},
    querySelectorAll(sel) {
      const found = [];
      const walk = (node) => {if (matches(node, sel)) found.push(node); node.children.forEach(walk);};
      walk(html);
      return found;
    },
    getElementById(id) {return this.querySelector('#' + id);},
    addEventListener() {}
  };
  return document;
}

function boot(href, page, beforeApp) {
  const loc = new URL(href);
  const storage = new Map();
  const document = makeDocument(page);
  const sandbox = {
    console,
    document,
    location: loc,
    history: {replaceState(_state, _title, url) {loc.href = new URL(url, loc).href;}},
    localStorage: {
      getItem(key) {return storage.has(key) ? storage.get(key) : null;},
      setItem(key, value) {storage.set(key, String(value));}
    },
    matchMedia() {return {matches: false, addEventListener() {}, removeEventListener() {}}; },
    URL,
    URLSearchParams,
    Date,
    addEventListener() {},
    removeEventListener() {}
  };
  sandbox.window = sandbox;
  for (const file of ['profile.js', 'portfolio.js', 'i18n.js', 'studies.js', 'demos.js', 'tech.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), sandbox, {filename: file});
  }
  if (beforeApp) beforeApp(sandbox);
  vm.runInNewContext(fs.readFileSync(path.join(root, 'app.js'), 'utf8'), sandbox, {filename: 'app.js'});
  return {document, location: loc, sandbox};
}

function click(node) {
  (node.listeners.click || []).forEach((fn) => fn({target: node, preventDefault() {}}));
}

const copy = boot('http://localhost/project.html?id=identity', 'project').sandbox.PORTFOLIO_COPY;
const headings = Object.fromEntries(['en','it'].map(lang=>[lang,['case.challenge','case.contribution','case.architecture','case.decisions','case.related'].map(k=>copy.ui[lang][k])]));
const demoIds=['energy','myca','industry','fpga'];

for (const project of copy.projects) {
  for (const lang of ['en', 'it']) {
    const href = 'http://localhost/project.html?id=' + project.id + (lang === 'it' ? '&lang=it' : '');
    let page;
    try {page = boot(href, 'project');}
    catch (error) {fail(project.id + ' ' + lang + ' threw ' + error.message); continue;}
    const {document} = page;
    const article = document.querySelector('article.case');
    const h1 = text(document.querySelector('h1'));
    const h2 = document.querySelectorAll('h2').map(text);
    const index = copy.projects.findIndex((item) => item.id === project.id);
    if (!article) fail(project.id + ' ' + lang + ' missing article');
    if (h1 !== project[lang].title) fail(project.id + ' ' + lang + ' title ' + h1);
    const brief = ['banking','meedox','autocat','concurrent','ai'].includes(project.id);
    const expectedHeadings = brief
      ? ['case.context','case.contribution','case.related'].map(k => copy.ui[lang][k])
      : demoIds.includes(project.id) ? [copy.ui[lang]['case.demo'], ...headings[lang]] : [...headings[lang]];
    if (project.id === 'identity') {
      const titles = lang === 'it' ? ['Innovation / Portale demo', 'Identity / SPID e identità digitale'] : ['Innovation / Demo portal', 'Identity / SPID and digital identity'];
      expectedHeadings.splice(demoIds.includes(project.id) ? 1 : 0, 2, ...titles);
    }
    if (h2.join('|') !== expectedHeadings.join('|')) fail(project.id + ' ' + lang + ' sections ' + h2.join('|'));
    if (article && !article.classList.contains(index % 2 === 0 ? 'tone-dark' : 'tone-light')) fail(project.id + ' tone');
    const figure = document.querySelector('figure');
    if (!figure || !figure.querySelector('.study')) fail(project.id + ' visual');
    if (figure && index % 2 === 0 && !figure.classList.contains('on-dark')) fail(project.id + ' dark plate');
    if (figure && index % 2 === 1 && figure.classList.contains('on-dark')) fail(project.id + ' light plate');
    if (figure && project.visual === 'mobile' && !figure.classList.contains('is-portrait')) fail('portrait plate');
    const image = figure.querySelector('.study');
    if (image.getAttribute('role') !== 'img' || !image.getAttribute('aria-label') || image.getAttribute('aria-hidden') === 'true') fail('project image semantics');
    const zoom = figure.querySelector('.diagram-zoom');
    const frame = document.getElementById(zoom.getAttribute('aria-controls'));
    click(zoom);
    if (!figure.classList.contains('is-zoomed') || frame.getAttribute('tabindex') !== '0') fail('diagram keyboard access');
    frame.scrollLeft = 120;
    figure.listeners.keydown[0]({key:'Escape'});
    if (frame.scrollLeft !== 0 || zoom.getAttribute('aria-pressed') !== 'false' || frame.getAttribute('tabindex') !== null) fail('diagram reset');
    if (project.id === 'industry' && ![lang === 'it' ? 'Sensore' : 'Sensor',lang === 'it' ? 'S1 · Presenza' : 'S1 · Presence','OPC UA'].every(part=>text(image).includes(part))) fail('DVCI signal');
    if (project.id === 'retail' && ![lang === 'it' ? 'Carta offline' : 'Offline card','WebView','Cordova','Beacon'].every(part=>text(image).includes(part))) fail('Carrefour layers');
    if (figure.querySelector('figcaption')) fail(project.id + ' redundant diagram caption');
    if (Boolean(document.querySelector('#project-demo')) !== (demoIds.includes(project.id))) fail(project.id + ' ' + lang + ' demo mounting');
    if (!document.title.startsWith(project[lang].title + ' |')) fail(project.id + ' metadata ' + document.title);
    if (document.querySelector('meta').getAttribute('content') !== project[lang].summary) fail(project.id + ' description');
    const back = document.querySelector('a.case-back');
    const origin = project.category.includes('featured') ? 'work' : project.category.includes('research') ? 'research' : 'archive';
    const expectedBack = origin === 'archive' ? 'archive.html' + (lang === 'it' ? '?lang=it' : '') : (lang === 'it' ? 'index.html?lang=it#' : 'index.html#') + origin;
    if (!back || back.href !== expectedBack) fail(project.id + ' back link ' + back?.href);
    const prev = copy.projects[(index - 1 + copy.projects.length) % copy.projects.length];
    const next = copy.projects[(index + 1) % copy.projects.length];
    const pager = document.querySelector('.case-pager').querySelectorAll('a');
    const projectUrl = id => 'case-' + id + '.html' + (lang === 'it' ? '?lang=it' : '');
    const details = document.querySelector('details.case-technical');
    if (brief) {
      if (details || document.querySelector('.case-narrative-shell') || !text(article).includes(project[lang].brief)) fail(project.id + ' brief');
    } else if (!details || details.open || !details.querySelector('.case-walkthrough') || details.querySelectorAll('.case-block').length !== 2) fail(project.id + ' technical disclosure');
    if (demoIds.includes(project.id)) {
      const kids = [...article.children];
      const demoAt = kids.findIndex((child) => child.querySelector('#project-demo'));
      const narrativeAt = kids.findIndex((child) => child.querySelector('.case-narrative'));
      if (demoAt < 0 || narrativeAt < 0 || narrativeAt > demoAt) fail(project.id + ' demo position');
      const jump = new URL(document.querySelector('.case-demo-link').href, href);
      if (jump.searchParams.get('id') !== project.id || jump.hash !== '#project-demo') fail('demo anchor');
    }
    if (pager.length !== 2 || pager[0].href !== projectUrl(prev.id) || pager[1].href !== projectUrl(next.id)) {
      fail(project.id + ' pager ' + pager.map((link) => link.href).join(' '));
    }
    const related = document.querySelector('.case-related').querySelectorAll('a').map((link) => link.href);
    if (!related.length || related.some((link) => link === projectUrl(project.id))) fail(project.id + ' related');
    if (document.querySelector('.tags')) fail(project.id + ' badges');
    if (!brief && (!text(document.querySelector('.case-context-text')).includes(project[lang].detail.context) || !document.querySelector('.case-walkthrough') || Boolean(document.querySelector('.case-perspective')) !== Boolean(project[lang].detail.value))) fail(project.id+' detailed narrative');
    if (!text(document.querySelector('.case-role')).includes(project[lang].role)) fail(project.id + ' role');
    const tags = project[lang].tags || project.tags || [];
    const stack = document.querySelector('.case-stack');
    if (!tags.length) { if (stack) fail(project.id + ' empty stack'); }
    else {
      if (!stack || !tags.every((tag) => text(stack).includes(tag))) fail(project.id + ' stack');
      const stackTokens = stack.querySelectorAll('.tech-token');
      if (stackTokens.length !== tags.length || stackTokens.some((token, i) => token.textContent !== tags[i] || !token.getAttribute('data-tip'))) fail(project.id + ' ' + lang + ' tech tips');
    }
  }
}

const missing = boot('http://localhost/project.html?id=unknown', 'project');
if (text(missing.document.querySelector('h1')) !== copy.ui.en['case.missing']) fail('unknown project');
if (missing.document.querySelector('article.case')) fail('unknown project invented a case');

const switched = boot('http://localhost/project.html?id=retail', 'project');
click(switched.document.querySelector('[data-set-lang="it"]'));
if (switched.location.search !== '?id=retail&lang=it') fail('language drop ' + switched.location.search);
if (text(switched.document.querySelector('h1')) !== 'Applicazioni mobile Carrefour') fail('language render');
if (switched.document.querySelector('#project-demo')) fail('retail case should not mount a demo');
click(switched.document.querySelector('[data-set-lang="en"]'));
if (switched.location.search !== '?id=retail') fail('english url ' + switched.location.search);
if (text(switched.document.querySelector('h1')) !== 'Carrefour mobile applications') fail('english render');
const homeLink = switched.document.querySelector('[data-home="#work"]');
if (homeLink.href !== 'index.html#work') fail('home link ' + homeLink.href);

const mounted = boot('http://localhost/project.html?id=energy', 'project', (sandbox) => {
  sandbox.PORTFOLIO_DEMOS.energy = (stage) => stage.append(sandbox.document.createElement('p'));
});
if (!mounted.document.querySelector('#project-demo')) fail('demo slot did not mount a registered study');

const hashed = boot('http://localhost/project.html#health', 'project');
if (text(hashed.document.querySelector('h1')) !== 'Neoped / Neostar · Paediatric care') fail('hash url');
click(hashed.document.querySelector('[data-set-lang="it"]'));
if (hashed.location.hash !== '#health' || hashed.location.search !== '?lang=it') fail('hash language ' + hashed.location.href);
if (text(hashed.document.querySelector('h1')) !== 'Neoped / Neostar · Pediatria') fail('hash language render');

const legacy = boot('http://localhost/project.html?lang=it#industry', 'project');
const target = new URL(legacy.document.querySelector('.case-demo-link').href, legacy.location);
if (target.hash !== '#industry/project-demo' || target.searchParams.get('lang') !== 'it') fail('legacy demo link ' + target.href);
const deepLink = boot(target.href, 'project');
if (!deepLink.document.querySelector('#project-demo')) fail('demo deep link');
deepLink.document.querySelector('.case-technical').open = true;
click(deepLink.document.querySelector('[data-set-lang="en"]'));
if (!deepLink.document.querySelector('.case-technical').open) fail('technical disclosure reset');

const home = boot('http://localhost/index.html', 'home');
const alias = boot('http://localhost/index.html', 'home', sandbox => {
  sandbox.PORTFOLIO_PROFILE = {name: 'YOUR NAME'};
});
const aliasIdentity = alias.document.querySelector('#hero-identity');
if (!aliasIdentity.hidden || text(aliasIdentity) !== '') fail('profile fallback');
const named = boot('http://localhost/index.html', 'home', sandbox => {
  sandbox.PORTFOLIO_PROFILE = {name: 'Example', email: 'test@example.com'};
});
if (text(named.document.querySelector('#hero-identity')) !== 'Example') fail('public name');
if (named.document.querySelector('#contact-links').querySelector('.primary').href !== 'mailto:test@example.com') fail('primary contact');
if (!home.document.querySelector('#contact').hidden || named.document.querySelector('#contact').hidden) fail('conditional contact panel');
const homeSections = ['featured-work','research-work'].map(id => home.document.getElementById(id));
const previews = homeSections.flatMap(section => section.querySelectorAll('a')).filter(a => a.href.endsWith('#project-demo'));
for (const lang of ['en', 'it']) {
  const page = boot('http://localhost/index.html?lang=' + lang, 'home');
  for (const [section, ids] of [['featured-work', ['identity','industry','retail']], ['research-work', ['fpga','energy']]]) {
    const cards = page.document.getElementById(section).querySelectorAll('article');
    if (cards.length !== ids.length) fail(section + ' length');
    ids.forEach((id, i) => {
      const project = copy.projects.find(p => p.id === id);
      if (text(cards[i].querySelector('h3')) !== project[lang].title) fail('selection ' + id);
      const record = project[lang];
      const featured = section === 'featured-work';
      const summary = text(cards[i].querySelector('.feature-summary'));
      if (summary !== record.spot) fail('selection text ' + id);
      if (featured) {
        const title = cards[i].querySelector('a.feature-title');
        if (title?.href !== cards[i].querySelector('a.feature-link').href) fail('heading destination ' + id);
        if (id === 'retail' && !/beacon/i.test(summary)) fail('in-store offers ' + lang);
      }
      if (cards[i].querySelector('a').href !== 'case-' + id + '.html' + (lang === 'it' ? '?lang=it' : '')) fail('case URL ' + id);
    });
  }
  const researchLinks = page.document.getElementById('research-work').querySelectorAll('a');
  if (!researchLinks.some(a => a.href === 'https://doi.org/10.3390/en11040739')) fail('paper link');
  if (!researchLinks.some(a => a.href.includes('case-energy.html') && a.href.endsWith('#project-demo'))) fail('energy demo');
  for (const [id, key] of [['myca', 'case.rethink'], ['fpga', 'case.results']]) {
    const study = boot('http://localhost/project.html?lang=' + lang + '#' + id, 'project');
    if (!text(study.document.querySelector('.case-perspective')).includes(copy.ui[lang][key])) fail('perspective ' + id);
  }
}
if (previews.map(a => a.href).sort().join(' ') !== demoIds.filter(id=>id!=='myca').map(id => 'case-' + id + '.html#project-demo').sort().join(' ')) fail('featured demo links');
const links = home.document.querySelectorAll('a.project-button');
const ids = copy.projects.map((project) => project.id);
const visibleRows = () => home.document.querySelectorAll('article.project').filter(row => !row.hidden);
const expand = home.document.querySelector('#archive-toggle');
const count = home.document.querySelector('#archive-count');
if (visibleRows().length !== 6 || visibleRows().some(row => /featured|research/.test(row.dataset.categories))) fail('archive preview');
if (text(count) !== '06 / ' + ids.length || expand.hidden) fail('archive count');
click(expand);
if (visibleRows().length !== ids.length || expand.getAttribute('aria-expanded') !== 'true') fail('full archive');
click(expand);
if (visibleRows().length !== 6 || expand.getAttribute('aria-expanded') !== 'false') fail('collapse archive');
const search = home.document.querySelector('#project-search');
function searchFor(query) {
  search.value = query;
  search.listeners.input[0]();
}
for (const [term, id] of [['Angular', 'identity'], ['TypeScript', 'retail'], ['OCR','identity'],
  ['OIDC','identity'], ['CSP','identity'], ['shadow dom','health'], ['beacons','retail'],
  ['prossimita', 'retail'], ['ngrx sensore','industry'], ['Costa Crociere','travel']]) {
  searchFor(term);
  if (!visibleRows().some(row => row.dataset.id === id)) fail('missing search result ' + term);
}
searchFor('simulink');
if (visibleRows().length !== 1 || visibleRows()[0].dataset.id !== 'energy') fail('research search');
searchFor('MYCA');
if (!visibleRows().some(row => row.dataset.id === 'myca') || !expand.hidden) fail('search outside preview');
searchFor('zz-no-match');
if (visibleRows().length || !expand.hidden) fail('no results');
searchFor('');
if (visibleRows().length !== 6 || expand.hidden) fail('clear search');
if (links.map((link) => link.href).sort().join(' ') !== ids.map((id) => 'case-' + id + '.html').sort().join(' ')) fail('home case links');
if (home.document.querySelector('dialog') || home.document.querySelector('.tags')) fail('home modal or badges');
const enterprise = home.document.querySelector('[data-filter="enterprise"]');
click(enterprise);
const hidden = home.document.querySelectorAll('article.project').filter((card) => card.hidden).map((card) => card.dataset.id);
if (!expand.hidden || hidden.sort().join(' ') !== copy.projects.filter(p => !p.category.includes('enterprise')).map(p=>p.id).sort().join(' ')) fail('enterprise filter ' + hidden.join(' '));
if (!home.document.querySelector('#project-grid').classList.contains('is-filtered')) fail('filtered layout');
click(home.document.querySelector('[data-set-lang="it"]'));
const italianLink = home.document.querySelector('a.project-button');
if (italianLink.href !== 'case-' + home.document.querySelector('article.project').dataset.id + '.html?lang=it') fail('italian home link ' + italianLink.href);
const expertiseHref = home.document.querySelector('#discipline-board').querySelector('.text-link')?.href || '';
if (expertiseHref !== 'case-identity.html?lang=it') fail('expertise project link ' + expertiseHref);
if (Object.keys(home.sandbox.PORTFOLIO_DEMOS).sort().join(' ') !== demoIds.slice().sort().join(' ')) fail('home demos are not empty');

const tipped = boot('http://localhost/project.html?id=industry', 'project');
const stack = tipped.document.querySelector('.case-stack');
const token = stack.querySelector('.tech-token');
if (token.textContent !== 'Angular' || !/component framework/i.test(token.getAttribute('data-tip'))) fail('tech tip copy');
(stack.listeners.focus || []).forEach((fn) => fn({}));
const tip = tipped.document.getElementById('tech-tip');
if (!token.classList.contains('is-hot') || !tip || tip.hidden || !tip.classList.contains('is-open') || tip.textContent !== token.getAttribute('data-tip')) fail('tech focus tip');
if (stack.getAttribute('aria-describedby') !== 'tech-tip') fail('tech line description');
(stack.listeners.keydown || []).forEach((fn) => fn({key: 'ArrowRight', preventDefault() {}}));
const second = stack.querySelectorAll('.tech-token')[1];
if (second.textContent !== 'NgRx' || !second.classList.contains('is-hot') || token.classList.contains('is-hot')) fail('tech arrow');
(stack.listeners.mouseout || []).forEach((fn) => fn({target: second, relatedTarget: null}));
if (second.classList.contains('is-hot') || !tip.hidden) fail('tech hover end');
const italianTip = boot('http://localhost/project.html?id=industry&lang=it', 'project');
const italianToken = italianTip.document.querySelector('.case-stack').querySelector('.tech-token');
if (!/framework a componenti/i.test(italianToken.getAttribute('data-tip'))) fail('italian tech tip');
const practice = boot('http://localhost/index.html?lang=it', 'home');
const board = practice.document.querySelector('#discipline-board');
const leadership = practice.document.getElementById('discipline-tab-leadership');
(board.listeners.click || []).forEach((fn) => fn({target: leadership}));
const review = practice.document.querySelectorAll('.tech-token').find((node) => node.textContent === 'Revisione del codice');
if (!review || !/integrazione/i.test(review.getAttribute('data-tip'))) fail('italian code-review alias');

const stores = {
  retail: ['https://apps.apple.com/it/app/carrefour-italia/id1496016087', 'https://play.google.com/store/apps/details?id=it.carrefour.mycarrefour&hl=it'],
  meedox: ['https://play.google.com/store/apps/details?id=com.meedox.caregivers&hl=it'],
  rtm: ['https://apps.apple.com/it/app/rtm-play/id6479198606', 'https://play.google.com/store/apps/details?id=com.brandificio.rtmplay']
};
function checkStores(root, expected) {
  const links = root.querySelectorAll('a.store-link');
  if (links.length !== expected.length || links.some(a => !expected.includes(a.href) || a.target !== '_blank' || !a.rel.includes('noopener'))) fail('store destinations');
  if (new Set(links.map(a => a.href)).size !== expected.length) fail('duplicate store link');
}
for (const lang of ['en', 'it']) {
  const {document} = boot('http://localhost/index.html?lang=' + lang, 'home');
  const board = document.getElementById('discipline-board');
  const target = document.getElementById('discipline-tab-mobile');
  board.listeners.click.forEach(fn => fn({target}));
  checkStores(board, []);
  checkStores(document.querySelector('.feature-retail'), stores.retail);
  if (board.querySelectorAll('a.text-link').length !== 5) fail('mobile case links');
  for (const [id, urls] of Object.entries({...stores, psicologia: [], health: []})) {
    const page = boot('http://localhost/project.html?lang=' + lang + '#' + id, 'project');
    const intro = page.document.querySelector('.case-intro');
    checkStores(intro, urls);
    if (['retail','meedox'].includes(id) && !intro.querySelector('.store-note')) fail('missing version note ' + id);
    if (id === 'meedox') {
      const body = text(page.document.querySelector('article.case')).toLowerCase();
      for (const term of ['ionic','capacitor','push',lang === 'it' ? 'armadietto' : 'medicine cabinet']) {
        if (!body.includes(term)) fail('Meedox feature ' + term);
      }
    }
  }
  const teaching = document.querySelectorAll('#teaching');
  if (teaching.length !== 1 || !['Catania','Palermo','REST','CRUD','Node.js'].every(word => text(teaching[0]).includes(word))) fail('teaching entry');
  const timeline = document.getElementById('timeline');
  const earlier = timeline.querySelector('details.earlier-roles');
  const top = timeline.children.filter(child => child.classList.contains('role'));
  if (!earlier || earlier.open || top.length !== 2 || top[0] !== teaching[0]) fail('timeline selection');
  if (earlier.querySelectorAll('article.role').length !== 2) fail('previous roles');
  const consulting = top[1];
  const engagements = consulting.querySelector('details.role-engagements');
  if (!engagements || engagements.open || engagements.querySelectorAll('article.role').length !== 4) fail('consulting engagements');
  if (!text(consulting).includes(copy.roles.find(r=>r.current)[lang].title) || !text(consulting).includes('Infocert')) fail('current work');
  const orgs = [...timeline.querySelectorAll('p.org')].map(node => text(node));
  for (const role of copy.roles) {
    if (orgs.filter(org => org === role[lang].org).length !== 1) fail('missing or duplicate employer ' + role[lang].org);
  }
  earlier.open = true;
  const other = lang === 'it' ? 'en' : 'it';
  click(document.querySelector('[data-set-lang="'+other+'"]'));
  if (!timeline.querySelector('details.earlier-roles').open) fail('previous roles collapsed on language change');
  click(document.querySelector('[data-set-lang="'+lang+'"]'));
  if (!['Infocert','UniCredit Services','Costa Crociere','Welcome Travel Group'].every(name => text(timeline).includes(name))) fail('assignments');
  const archiveSearch = document.getElementById('project-search');
  for (const term of ['SPID', 'audit', 'rebrand', 'DevOps', lang === 'it' ? 'sicurezza' : 'security']) {
    archiveSearch.value = term;
    archiveSearch.listeners.input[0]();
    const found = document.querySelectorAll('article.project').some(row => !row.hidden && row.dataset.id === 'identity');
    if (!found) fail('Infocert search ' + lang + ' ' + term);
  }
  const identity = copy.projects.filter(p => p[lang].title.includes('InfoCert'));
  if (identity.length !== 1 || identity[0].id !== 'identity') fail('Infocert case');
  const study = boot('http://localhost/project.html?lang=' + lang + '#identity', 'project');
  const story = text(study.document.querySelector('.case'));
  const scope = lang === 'it' ? ['4–5', 'circa 20'] : ['four or five', 'about 20'];
  for (const phrase of [...scope, 'Innovation', 'Identity', 'SPID', 'IdP', 'QR', 'callback', 'WebSocket', 'polling', 'rebrand', 'audit', 'DevOps']) {
    if (!story.includes(phrase)) fail('Infocert scope ' + phrase + ' ' + lang);
  }
  const captions = lang === 'it' ? ['Audit esterni', 'Librerie condivise'] : ['External audits','Shared libraries'];
  if (!captions.every(label => text(study.document.querySelector('.study')).includes(label))) fail('responsibility diagram ' + lang);
  if (identity[0].tags.join('|') !== 'Frontend architecture|Application security|Dependency management|Release automation') fail('Infocert responsibilities');
  if (/Angular|GitLab|Kubernetes|OIDC|OTP/i.test(JSON.stringify(identity[0]))) fail('Infocert implementation details');
  const job = copy.roles.find(r => r.project === 'identity')[lang];
  if ('date' in job || !scope.every(part => job.description.includes(part))) fail('Infocert timeline');
}
if (failed) process.exit(1);
console.log('case ok: archive, bilingual case studies, technical details and four interactive models');
