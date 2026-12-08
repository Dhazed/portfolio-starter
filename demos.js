(function(root){
'use strict';
function energy(stage,{lang}){
const it=lang==='it',say=(a,b)=>it?b:a,node=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
const loads=[['Heater','Riscaldatore',1800],['Appliance','Elettrodomestico',1200],['Computer','Computer',450],['Lighting','Illuminazione',200]];
const panel=node('div');panel.className='energy-demo';panel.append(node('p',say('Simplified educational model using synthetic loads; no real devices connected.','Modello didattico semplificato con carichi sintetici; nessun dispositivo reale collegato.')));
function slider(label,min,max,value,step){const row=node('label');row.className='energy-control';const input=node('input');input.setAttribute('type','range');input.min=min;input.max=max;input.step=step;input.value=String(value);const output=node('output',value+' W');row.append(node('span',label),input,output);panel.append(row);return {input,output};}
const limit=slider(say('Power limit','Limite di potenza'),500,5000,3000,100);
const autoLabel=node('label');autoLabel.className='energy-auto';const auto=node('input');auto.setAttribute('type','checkbox');auto.checked=true;autoLabel.append(auto,node('span',say('Automatic load shedding','Distacco automatico')));panel.append(autoLabel);
const controls=loads.map((load,i)=>{const s=slider(say(load[0],load[1]),0,2000,load[2],50);const row=node('label');row.className='energy-control';const priority=node('select');for(let p=1;p<=4;p++){const opt=node('option',String(p));opt.value=String(p);priority.append(opt);}priority.value=String(i+1);row.append(node('span',say('Priority (1 = first off)','Priorità (1 = primo distacco)')+' / '+say(load[0],load[1])),priority);panel.append(row);return {...s,priority};});
const result=node('div');result.className='energy-result';result.setAttribute('role','status');result.setAttribute('aria-live','polite');const reset=node('button',say('Reset experiment','Ripristina esperimento'));reset.type='button';reset.className='button secondary';panel.append(result,reset);stage.append(panel);
function update(){const cap=Number(limit.input.value);limit.output.textContent=cap+' W';const demand=controls.map(c=>Number(c.input.value));controls.forEach((c,i)=>c.output.textContent=demand[i]+' W');const total=demand.reduce((a,b)=>a+b,0);let active=total;const off=[];if(auto.checked){const order=controls.map((c,i)=>i).sort((a,b)=>Number(controls[a].priority.value)-Number(controls[b].priority.value)||a-b);for(const i of order){if(active<=cap)break;if(demand[i]>0){active-=demand[i];off.push(i);}}}const list=node('ul');loads.forEach((l,i)=>list.append(node('li',say(l[0],l[1])+': '+(off.includes(i)?say('disconnected','scollegato'):demand[i]+' W'))));result.replaceChildren(node('h3',active>cap?say('Overload','Sovraccarico'):off.length?say('Load shedding active','Distacco attivo'):say('Within limit','Entro il limite')),node('p',say('Requested: ','Richiesta: ')+total+' W / '+say('Connected: ','Collegata: ')+active+' W'),list);}
limit.input.addEventListener('input',update);auto.addEventListener('change',update);controls.forEach(c=>{c.input.addEventListener('input',update);c.priority.addEventListener('change',update);});reset.addEventListener('click',()=>{limit.input.value='3000';auto.checked=true;controls.forEach((c,i)=>{c.input.value=String(loads[i][2]);c.priority.value=String(i+1);});update();});update();
}
function myca(stage,{lang}){
 const it=lang==='it',T=(a,b)=>it?b:a,E=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const services=[['proxy','NGINX',T('Web entry point','Ingresso web')],['app','Strapi',T('Application API','API applicativa')],['db','MongoDB',T('Data persistence','Persistenza dati')],['smtp','Postfix',T('Mail reception','Ricezione posta')],['imap','Dovecot',T('Mailbox access','Accesso caselle')]];
 const state=Object.fromEntries(services.map(s=>[s[0],true]));
 const box=E('div','system-demo');box.append(E('p','demo-disclaimer',T('Educational reconstruction. No connection to the original infrastructure.','Ricostruzione didattica. Nessun collegamento all’infrastruttura originale.')));
 const racks=E('div','service-rack'), results=E('div','service-results');results.setAttribute('aria-live','polite');const buttons=[];
 services.forEach(([id,name,desc])=>{const b=E('button','service-button');b.type='button';b.append(E('span','service-led'),E('strong','',name),E('small','',desc),E('span','service-state'));b.addEventListener('click',()=>{state[id]=!state[id];update();});racks.append(b);buttons.push(b);});
 const reset=E('button','button secondary',T('Restore services','Ripristina servizi'));reset.type='button';reset.addEventListener('click',()=>{services.forEach(s=>state[s[0]]=true);update();});
 box.append(racks,results,reset);stage.append(box);
 function update(){
  buttons.forEach((b,i)=>{const on=state[services[i][0]];b.classList.toggle('is-off',!on);b.setAttribute('aria-pressed',String(on));b.querySelector('.service-state').textContent=on?'ON':'OFF';});
  const requests=[[T('Web request','Richiesta web'),['proxy','app','db']],[T('Incoming email','Posta in ingresso'),['smtp']],[T('Read mailbox','Lettura casella'),['imap']]];
  results.replaceChildren(...requests.map(([label,ids])=>{const missing=ids.filter(id=>!state[id]);const row=E('div','service-result');row.append(E('strong','',label),E('span',missing.length?'failure':'success',missing.length?T('Blocked: ','Bloccata: ')+missing.map(id=>services.find(s=>s[0]===id)[1]).join(', '):T('Available','Disponibile')));return row;}));
 }update();
}
function industry(stage,{lang}){
 const it=lang==='it',T=(a,b)=>it?b:a,E=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const types=[['motor',T('Motor','Motore'),'M'],['sensor',T('Sensor','Sensore'),'S'],['valve',T('Valve','Valvola'),'V']];
 const nodes=[{id:'ns=2;s=Machine.M1',on:true},{id:'ns=2;s=Machine.S1',on:true},{id:'ns=2;s=Machine.V1',on:false},{id:'ns=2;s=Machine.M2',on:false}];
 let serial=2,items=[{key:1,type:0,node:0},{key:2,type:1,node:1}],selected=1;
 const box=E('div','plant-demo');box.append(E('p','demo-disclaimer',T('Original simplified interaction study. All OPC UA nodes and states are simulated.','Studio interattivo originale semplificato. Tutti i nodi OPC UA e gli stati sono simulati.')));
 const palette=E('div','plant-palette'),canvas=E('div','plant-canvas'),inspector=E('div','plant-inspector'),signals=E('div','plant-signals');
 types.forEach((t,index)=>{const b=E('button','button secondary','+ '+t[1]);b.type='button';b.addEventListener('click',()=>{if(items.length>=8)return;items.push({key:++serial,type:index,node:-1});selected=serial;draw();});palette.append(b);});
 box.append(palette,canvas,inspector,signals);stage.append(box);
 function draw(){
  canvas.replaceChildren();
  items.forEach((item,index)=>{const b=E('button','plant-node'+(selected===item.key?' selected':''));b.type='button';const bound=nodes[item.node];b.append(E('span','machine-symbol',types[item.type][2]),E('strong','',types[item.type][1]+' '+(index+1)),E('small','machine-state',bound?(bound.on?'RUN':'STOP'):'UNBOUND'));b.setAttribute('aria-pressed',String(selected===item.key));b.classList.toggle('running',Boolean(bound?.on));b.addEventListener('click',()=>{selected=item.key;draw();});canvas.append(b);});
  inspector.replaceChildren();
  const item=items.find(i=>i.key===selected);
  if(item){
   const label=E('label','plant-bind',T('Bind selected component to simulated node','Associa il componente selezionato al nodo simulato'));const select=E('select');const opts=[[-1,T('Unbound','Non associato')],...nodes.map((n,i)=>[i,n.id])];opts.forEach(([i,name])=>{const o=E('option','',name);o.value=String(i);select.append(o);});select.value=String(item.node);select.addEventListener('change',()=>{item.node=Number(select.value);draw();});label.append(select);inspector.append(label);
   const actions=E('div','actions');[-1,1].forEach(dir=>{const b=E('button','button secondary',dir<0?'←': '→');b.type='button';b.setAttribute('aria-label',dir<0?T('Move left','Sposta a sinistra'):T('Move right','Sposta a destra'));b.addEventListener('click',()=>{const i=items.indexOf(item),j=i+dir;if(j>=0&&j<items.length){[items[i],items[j]]=[items[j],items[i]];draw();}});actions.append(b);});const del=E('button','button secondary',T('Remove','Rimuovi'));del.type='button';del.addEventListener('click',()=>{items=items.filter(i=>i.key!==item.key);selected=items[0]?.key;draw();});actions.append(del);inspector.append(actions);
  }
  signals.replaceChildren(E('p','index',T('SIMULATED SIGNALS / CLICK TO CHANGE','SEGNALI SIMULATI / CLICCA PER MODIFICARE')));
  nodes.forEach(n=>{const b=E('button','signal-switch',n.id+' / '+(n.on?'1':'0'));b.type='button';b.setAttribute('aria-pressed',String(n.on));b.addEventListener('click',()=>{n.on=!n.on;draw();});signals.append(b);});
 }draw();
}
root.PORTFOLIO_DEMOS={energy,myca,industry};
})(typeof window!=='undefined'?window:globalThis);
