import fs from 'node:fs';
import vm from 'node:vm';

class Node {
 constructor(tag){this.tagName=tag;this.children=[];this.textContent='';this.attrs={};this.listeners={};this.className='';this.value='';this.checked=false;this.style={setProperty(){}};this.classList={toggle:(name,on)=>{let names=this.className.split(/\s+/).filter(Boolean).filter(n=>n!==name);if(on)names.push(name);this.className=names.join(' ');}};}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]??null}
 addEventListener(k,fn){(this.listeners[k]??=[]).push(fn)}
 fire(k){for(const fn of this.listeners[k]??[])fn({target:this})}
 querySelector(selector){return all(this,n=>selector.startsWith('.')?n.className.split(' ').includes(selector.slice(1)):n.tagName===selector)[0]??null}
}
function all(node,predicate){return [...(predicate(node)?[node]:[]),...node.children.flatMap(n=>all(n,predicate))]}
const textOf=n=>n.textContent+n.children.map(textOf).join(' ');
const document={createElement:t=>new Node(t),createElementNS:(_,t)=>new Node(t)};
const sandbox={window:{},document};
vm.runInNewContext(fs.readFileSync(new URL('../demos.js',import.meta.url),'utf8'),sandbox);
vm.runInNewContext(fs.readFileSync(new URL('../studio.js',import.meta.url),'utf8'),sandbox);
const demos=sandbox.window.PORTFOLIO_DEMOS;
const check=(condition,message)=>{if(!condition)throw Error(message);};
for(const lang of ['en','it']){
 const energy=new Node('main');demos.energy(energy,{lang});
 const energyInputs=all(energy,n=>n.tagName==='input');
 check(energyInputs[1].value==='200'&&energyInputs[4].value==='1450'&&textOf(energy).includes('1150 W'),'default lighting reduction');
 check(!textOf(energy).includes(lang==='it'?'primo distacco':'first off'),'priority caption removed');
 const ranks=textOf(all(energy,n=>String(n.className).split(' ').includes('priority-chart'))[0]);
 const lights=energy.querySelector('.energy-automatic');
 check(!lights.hidden&&!ranks.includes(lang==='it'?'Luci':'Lights'),'automatic lights excluded from manual ranking');
 energyInputs[0].value='1000';energyInputs[0].fire('input');
 check(textOf(energy).includes('550 W'),'power limit updates connected load');
 energyInputs[0].value='3200';energyInputs[0].fire('input');
 check(textOf(energy).includes(lang==='it'?'ABBASSATA / 1350 W':'REDUCED / 1350 W'),'lights drop when that covers the overrun');
 check(textOf(energy).includes('3200 W'),'dimmed lighting meets the limit');
 const mode=all(energy,n=>n.tagName==='select')[0];
 check(textOf(energy).includes(lang==='it'?'si abbassa da sola':'drops on its own'),'dynamic lighting note');
 mode.value='shed';mode.fire('change');
 check(lights.hidden&&textOf(energy.querySelector('.priority-chart')).includes(lang==='it'?'1 · Luci':'1 · Lights'),'manual lighting priority restored');
 check(textOf(energy).includes(lang==='it'?'carico meno importante':'least important load'),'priority note follows the selection');
 check(textOf(energy).includes('3100 W'),'priority shedding disconnects the first load');
 const system=new Node('main');demos.myca(system,{lang});
 const buttons=all(system,n=>n.className.split(' ').includes('service-button'));
 buttons[2].fire('click');
 check(textOf(system).includes(lang==='it'?'Bloccata: MongoDB':'Blocked: MongoDB'),'database failure affects web request');
 check(buttons[2].getAttribute('aria-pressed')==='false','service switch state');
 check(buttons.length===8,'extended infrastructure switches');
 buttons[5].fire('click');check(textOf(system).includes(lang==='it'?'Bloccata: PHP-FPM':'Blocked: PHP-FPM'),'PHP runtime failure affects commerce');
 buttons[7].fire('click');check(textOf(system).includes(lang==='it'?'Bloccata: OpenDKIM':'Blocked: OpenDKIM'),'DKIM signing dependency');
 const map=all(system,n=>n.tagName==='svg'&&n.attrs.class==='service-map')[0];
 check(all(map,n=>n.tagName==='path'&&n.attrs.class==='down').length===4,'affected routes appear on the map');
 system.querySelector('.secondary').fire('click');
 check(all(map,n=>n.attrs.class==='down').length===0,'restoring services clears outages');
 const fpga=new Node('main'); demos.fpga(fpga,{lang});
 const range=fpga.querySelector('input');
 for(const us of [662,663,664]) {
  range.value=String(us);range.fire('input');
  check(fpga.querySelector('.flow-result').className.includes('complete')===(us>663),'strict published threshold '+us);
 }
 const plant=new Node('main');demos.industry(plant,{lang});
 const machines=()=>plant.querySelector('.plant-canvas').children;
 const signals=()=>plant.querySelector('.plant-signals').children;
 const [edit,monitor]=plant.querySelector('.plant-modes').children;
 check(machines().length===5&&signals().length===0,'five machines and no traces in setup');
 plant.querySelector('.plant-palette').children[2].fire('click');
 check(machines().length===6&&machines().every(n=>n.draggable),'add and reorder machines');
 monitor.fire('click');
 check(signals().map(n=>n.children[0].textContent).join(',')==='M1,N1,S1,V1,W1','only linked signals in plan order');
 edit.fire('click');
 const binding=plant.querySelector('select');
 binding.value='2';binding.fire('change');
 monitor.fire('click');
 check(signals().length===5&&textOf(machines()[5]).includes('STOP'),'one trace for a shared valve signal');
 signals()[3].fire('click');
 check([3,5].every(i=>textOf(machines()[i]).includes('RUN')),'signal propagates to both machines');
 const host=new Node('main');sandbox.window.PORTFOLIO_STUDIO.mount(host,lang);
 const original=all(host,n=>n.tagName==='path').map(n=>n.getAttribute('d')).join('');
 const sliders=all(host,n=>n.tagName==='input');sliders[0].value='3';sliders[0].fire('input');
 check(original!==all(host,n=>n.tagName==='path').map(n=>n.getAttribute('d')).join(''),'geometry responds to parameter');
 const tabs=all(host,n=>n.className==='instrument-tab');tabs[1].fire('click');
 check(tabs[1].getAttribute('aria-pressed')==='true','interference model selectable');
}
console.log('interactive: energy, infrastructure, industry, FPGA and the parametric instrument respond in both languages');
