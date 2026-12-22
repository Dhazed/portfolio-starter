import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source = fs.readFileSync(new URL('../app.js',import.meta.url),'utf8').match(/\/\/ Featured themes use a wall-clock deadline[\s\S]*?(?=function refreshStudio\(\)\{)/)[0];
class Node {
 constructor(tag='div',cls=''){this.tag=tag;this.className=cls;this.children=[];this.style={};this.attrs={};this.listeners={};this.textContent='';this.classes=new Set();this.classList={add:(...a)=>a.forEach(k=>this.classes.add(k)),remove:(...a)=>a.forEach(k=>this.classes.delete(k)),contains:k=>this.classes.has(k)};}
 append(...nodes){this.children.push(...nodes)}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]}
 querySelector(q){return this.children.find(n=>'.'+n.className===q)||null}
 contains(n){return n===this||this.children.some(c=>c.contains(n))}
 addEventListener(k,fn){(this.listeners[k]??=[]).push(fn)}
 fire(k,event={}){for(const fn of this.listeners[k]??[])fn(event)}
}
function harness(reduced=false) {
 let now=1000,serial=0;
 const timers=new Map();
 function timer(fn,delay,repeat){const id=++serial;timers.set(id,{fn,at:now+delay,delay,repeat});return id;}
 function advance(ms){const end=now+ms;while(true){const next=[...timers.entries()].sort((a,b)=>a[1].at-b[1].at)[0];if(!next||next[1].at>end)break;const [id,job]=next;now=job.at;if(job.repeat)job.at+=job.delay;else timers.delete(id);job.fn();}now=end;}
 const nodes=Object.fromEntries(['#work','#featured-work','#featured-controls','#featured-steps','#featured-line1','#featured-line2','#featured-intro','#featured-status'].map(id=>[id,new Node()]));
 nodes['#featured-controls'].append(nodes['#featured-steps']);
 const document={hidden:false,activeElement:null,querySelector:id=>nodes[id],addEventListener(){}};
 const groups=Array.from({length:5},(_,i)=>({en:['Title '+i,'Second.','Intro'],it:['Titolo '+i,'Secondo.','Intro'],projects:[i*3,i*3+1,i*3+2]}));
 const projects=Array.from({length:15},(_,id)=>({id}));
 const context={window:{matchMedia:()=>({matches:reduced,addEventListener(){}})},document,copy:{featuredGroups:groups},projects,lang:'it',el:(tag,cls)=>new Node(tag,cls),fill:(str,tokens)=>Object.entries(tokens).reduce((s,[k,v])=>s.replace('{'+k+'}',v),str),t:()=>'{current} / {total}: {title}',renderSelection:(target,section,selection)=>{target.children=selection.map(p=>{const n=new Node('article','feature-case');n.id=p.id;return n;});},hideTechTip(){},Date:{now:()=>now},setTimeout:(fn,d)=>timer(fn,d,false),setInterval:(fn,d)=>timer(fn,d,true),clearTimeout:id=>timers.delete(id),clearInterval:id=>timers.delete(id)};
 vm.createContext(context);
 vm.runInContext(source+'\nrefreshFeatured(); mountFeatured();',context);
 const steps=nodes['#featured-steps'].children;
 const progress=i=>parseFloat(steps[i].querySelector('.featured-progress').style.width);
 const title=()=>nodes['#featured-line1'].textContent;
 const cards=()=>nodes['#featured-work'].children.map(n=>n.id);
 return {advance,steps,progress,title,cards,section:nodes['#work'],grid:nodes['#featured-work'],document};
}
const h=harness();
assert.equal(h.title(),'Titolo 0');
assert.equal(h.steps[0].querySelector('.featured-step-label').textContent,'Titolo 0 Secondo');
h.advance(7500);assert.equal(h.progress(0),50);
h.advance(7500);assert.equal(h.progress(0),100);assert.ok(h.section.classList.contains('featured-exit'));
h.advance(260);assert.equal(h.title(),'Titolo 1');assert.equal(h.cards().join(','),'3,4,5');assert.ok(h.section.classList.contains('featured-enter'));
h.advance(640);assert.ok(!h.section.classList.contains('featured-enter'));
h.advance(3000);assert.equal(h.progress(1),20);
h.steps[3].fire('click');h.advance(260);assert.equal(h.title(),'Titolo 3');assert.equal(h.cards().join(','),'9,10,11');h.advance(640);
h.advance(1500);assert.equal(h.progress(3),10);
h.steps[2].fire('click');h.steps[4].fire('click');h.advance(900);assert.equal(h.title(),'Titolo 4');
h.advance(15000+900);assert.equal(h.title(),'Titolo 0');
const hover=harness();
hover.advance(4500); assert.equal(hover.progress(0),30);
hover.grid.fire('pointerenter',{pointerType:'mouse'});
assert.ok(hover.section.classList.contains('featured-paused'));
hover.advance(20000); assert.equal(hover.progress(0),30); assert.equal(hover.title(),'Titolo 0');
hover.grid.fire('pointerleave',{pointerType:'mouse'});
assert.ok(!hover.section.classList.contains('featured-paused'));
hover.advance(3000); assert.equal(hover.progress(0),50);
hover.advance(7500); assert.ok(hover.section.classList.contains('featured-exit'));
hover.advance(260); assert.equal(hover.title(),'Titolo 1');
hover.grid.fire('pointerenter',{pointerType:'mouse'}); hover.advance(640+20000);
assert.equal(hover.progress(1),0); assert.equal(hover.title(),'Titolo 1');
hover.grid.fire('pointerleave',{pointerType:'mouse'}); hover.advance(1500); assert.equal(hover.progress(1),10);
const touch=harness(); touch.grid.fire('pointerenter',{pointerType:'touch'}); touch.advance(15000+260); assert.equal(touch.title(),'Titolo 1');
const reduced=harness(true); reduced.advance(15000); assert.ok(reduced.section.classList.contains('featured-exit')); reduced.advance(260); assert.equal(reduced.title(),'Titolo 1'); assert.ok(reduced.section.classList.contains('featured-enter')); reduced.advance(640); assert.ok(!reduced.section.classList.contains('featured-enter'));
console.log('Featured carousel: countdown, timed rotation, manual selection, animation phases, rapid clicks, wrapping, hover pause/resume, touch and reduced-motion fade phases OK');
