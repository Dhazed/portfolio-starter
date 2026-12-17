(function(root){
'use strict';
function addGlyph(host,name){const draw=root.PORTFOLIO_STUDIES?.icon;if(draw)host.append(draw(name));}
function energy(stage,{lang}){
const it=lang==='it',say=(a,b)=>it?b:a,node=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
const loads=[['Heater','Riscaldatore',1800,'heater'],['Appliance','Elettrodomestico',1200,'appliance'],['Computer','Computer',450,'monitor'],['Lighting','Illuminazione',200,'bulb']];
const panel=node('div');panel.className='energy-demo';panel.append(node('p',say('Simplified educational model using synthetic loads; no real devices connected.','Modello didattico semplificato con carichi sintetici; nessun dispositivo reale collegato.')));
function slider(label,min,max,value,step,container=panel,glyph){const row=node('label');row.className='energy-control';const input=node('input');input.setAttribute('type','range');input.min=min;input.max=max;input.step=step;input.value=String(value);const output=node('output',value+' W');const title=node('span');title.className='energy-control-label';if(glyph)addGlyph(title,glyph);title.append(node('span',label));row.append(title,input,output);container.append(row);return {input,output};}
panel.append(node('h3',say('How do you keep the lights on under a lower power limit?', 'Come tenere accese le luci se la potenza disponibile cala?')));
const limit=slider(say('Power limit','Limite di potenza'),500,5000,3000,100,panel,'gauge');
const autoLabel=node('label');autoLabel.className='energy-auto';const auto=node('input');auto.setAttribute('type','checkbox');auto.checked=true;autoLabel.append(auto,node('span',say('Automatic load shedding','Distacco automatico')));panel.append(autoLabel);
const loadGrid=node('div');loadGrid.className='energy-load-grid';panel.append(loadGrid);
const controls=loads.map((load,i)=>{const device=node('div');device.className='energy-device';loadGrid.append(device);const s=slider(say(load[0],load[1]),0,2000,load[2],50,device,load[3]);const row=node('label');row.className='energy-control';const priority=node('select');for(let p=1;p<=4;p++){const opt=node('option',String(p));opt.value=String(p);priority.append(opt);}priority.value=String(i+1);priority.setAttribute('aria-label',load[it?1:0]+say(' priority',' · priorità'));row.className='energy-priority';row.append(node('span',say('Priority (1 = first off)','Priorità (1 = primo distacco)')),priority);device.append(row);const status=node('p');status.className='energy-device-status';device.append(status);return {...s,priority,device,status};});
const result=node('div');result.className='energy-result';result.setAttribute('role','status');result.setAttribute('aria-live','polite');const reset=node('button',say('Reset experiment','Ripristina esperimento'));reset.type='button';reset.className='button secondary';panel.append(result,reset);stage.append(panel);
function update(){const cap=Number(limit.input.value);limit.output.textContent=cap+' W';const demand=controls.map(c=>Number(c.input.value));controls.forEach((c,i)=>c.output.textContent=demand[i]+' W');const total=demand.reduce((a,b)=>a+b,0);let active=total;const off=[];if(auto.checked){const order=controls.map((c,i)=>i).sort((a,b)=>Number(controls[a].priority.value)-Number(controls[b].priority.value)||a-b);for(const i of order){if(active<=cap)break;if(demand[i]>0){active-=demand[i];off.push(i);}}}controls.forEach((c,i)=>{const disconnected=off.includes(i);c.device.classList.toggle('is-off',disconnected);c.status.textContent=disconnected?say('DISCONNECTED / 0 W','SCOLLEGATO / 0 W'):say('CONNECTED / ','COLLEGATO / ')+demand[i]+' W';});const list=node('ul');loads.forEach((l,i)=>list.append(node('li',say(l[0],l[1])+': '+(off.includes(i)?say('disconnected','scollegato'):demand[i]+' W'))));result.replaceChildren(node('h3',active>cap?say('Overload','Sovraccarico'):off.length?say('Load shedding active','Distacco attivo'):say('Within limit','Entro il limite')),node('p',say('Requested: ','Richiesta: ')+total+' W / '+say('Connected: ','Collegata: ')+active+' W'),list);}
limit.input.addEventListener('input',update);auto.addEventListener('change',update);controls.forEach(c=>{c.input.addEventListener('input',update);c.priority.addEventListener('change',update);});reset.addEventListener('click',()=>{limit.input.value='3000';auto.checked=true;controls.forEach((c,i)=>{c.input.value=String(loads[i][2]);c.priority.value=String(i+1);});update();});update();
}
// All inputs and outputs stay in this document. No hardware APIs or store data.
function controls(stage, lang, en, it) {
  const T = (a,b) => lang === 'it' ? b : a;
  const E = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined) n.textContent = txt;
    return n;
  };
  const button = (label, cls, onClick) => {
    const b = E('button', cls, label);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  };
  const toggle = (label, initial, update) => {
    const b = button(label, 'lab-toggle', () => {
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      update();
    });
    b.setAttribute('aria-pressed', String(initial));
    return b;
  };
  const on = b => b.getAttribute('aria-pressed') === 'true';
  const box = E('div', 'experiment');
  box.append(E('p','experiment-question',T(en,it)));
  stage.append(box);
  return {T,E,box,button,toggle,on};
}

function retail(stage,{lang}) {
  const {E,T,box,toggle,on} = controls(stage,lang,
    'Turn off the network, then move near a beacon. What can the phone still show?',
    'Disattiva la rete, poi avvicinati a un beacon. Che cosa puoi ancora vedere sul telefono?');
  const input = E('div','experiment-controls');
  const network = toggle(T('Network','Rete'),true,update);
  const nearby = toggle(T('Near a beacon','Vicino a un beacon'),false,update);
  input.append(network, nearby);
  const preview = E('div','store-preview');
  const card = E('div','store-card');
  const code = E('div','sample-code');
  code.setAttribute('aria-hidden','true');
  card.append(E('span','index',T('Loyalty card','Carta fedeltà')),code,E('strong','','DEMO  ·  0000  0000'));
  const messages = E('div','store-status');
  messages.setAttribute('role','status');
  preview.append(card,messages);
  box.append(input,preview,E('p','demo-disclaimer',T(
    'Illustrative barcode and offer. The simulated offer is already on the device. This example never uses Bluetooth, location services or real orders.',
    'Codice e offerta di esempio. Nella simulazione l’offerta è già sul dispositivo. La demo non usa Bluetooth, posizione o ordini reali.')));
  function update() {
    messages.replaceChildren(
      E('strong','',T('Checkout · barcode available','Cassa · codice disponibile')),
      E('p','order-status',on(network) ? T('Staff device · orders up to date','Palmare · ordini aggiornati') : T('Staff device · waiting for a connection','Palmare · in attesa di connessione')),
      E('p','offer-status',on(nearby) ? T('Nearby offer · 10% off fruit','Offerta vicina · 10% sulla frutta') : T('Out of beacon range','Fuori dalla portata del beacon'))
    );
    messages.classList.toggle('nearby',on(nearby));
  }
  update();
}

function identity(stage,{lang}) {
  const {E,T,box,toggle,on} = controls(stage,lang,
    'Configure an onboarding form. Which steps are required before you can finish?',
    'Configura un modulo di registrazione. Quali passaggi servono per completarlo?');
  const input = E('div','experiment-controls');
  const business = toggle(T('Company account','Profilo aziendale'),false,update);
  const signature = toggle(T('Require a signature','Richiedi firma'),true,update);
  input.append(business,signature);
  const form = E('fieldset','flow-steps');
  const legend = E('legend','index',T('Sample record','Pratica di esempio'));
  form.append(legend);
  const output = E('p','flow-result');
  output.setAttribute('role','status');
  const steps = [T('Document checked','Documento verificato'),T('Company details added','Dati aziendali inseriti'),T('Signature added','Firma inserita')].map(name=>{
    const row = E('label','flow-step');
    const check = E('input');
    check.type='checkbox';
    check.addEventListener('change',update);
    row.append(check,E('span','',name));
    form.append(row);
    return {row,check,name};
  });
  box.append(input,form,output,E('p','demo-disclaimer',T(
    'Fictional rules and data. Nothing is submitted and no identity checks are performed.',
    'Regole e dati di fantasia. Nessun invio o controllo di identità reale.')));
  function update(){
    const enabled = [true, on(business), on(signature)];
    const missing = [];
    steps.forEach(({row,check,name},i)=>{
      row.hidden = !enabled[i];
      check.disabled = !enabled[i];
      if (!enabled[i]) check.checked = false;
      if (enabled[i] && !check.checked) missing.push(name);
    });
    output.textContent = missing.length ? T('Steps remaining','Passaggi mancanti')+' · '+missing.length : T('All required steps complete','Tutti i passaggi obbligatori sono completi');
    output.classList.toggle('complete', missing.length===0);
  }
  update();
}

function fpga(stage,{lang}) {
  const {E,T,box,button} = controls(stage,lang,
    'How long must the video filter stay idle before reconfiguration pays off?',
    'Quanto deve restare inattivo il filtro video perché la riconfigurazione convenga?');
  // Energies 11(4), 739, section 6. Static vs reconfigurable only, after equation 13.
  const threshold = 663; // microseconds, at the precision given in the study
  const ms = us => (us/1000).toFixed(3).replace('.',lang==='it'?',':'.')+' ms';
  const line = E('label','idle-control');
  const duration = E('output','idle-value');
  const slider = E('input','idle-slider');
  slider.type='range'; slider.min='0'; slider.max='2000'; slider.step='1'; slider.value='500';
  slider.addEventListener('input',update);
  line.append(E('span','',T('Idle time','Durata della pausa')),duration,slider);
  const scale = E('div','idle-scale');
  scale.append(E('span','','0 ms'),E('span','',T('Threshold','Soglia')+' · '+ms(threshold)),E('span','','2 ms'));
  const presets=E('div','experiment-controls');
  for(const us of [250,threshold,1500]) {
    presets.append(button(ms(us),'idle-preset',()=>{slider.value=String(us); update();}));
  }
  const status=E('p','flow-result');
  status.setAttribute('role','status');
  const note=E('p','demo-disclaimer',T(
    'Model for the ZedBoard configuration in this experiment compared with static hardware. The comparison with CPU software is separate. ',
    'Modello riferito alla configurazione ZedBoard dello studio e al confronto con hardware statico. Il confronto con il software su CPU è distinto. '));
  const cite=E('a','text-link',T('Energies · Eq. 13 ↗','Energies · Eq. 13 ↗'));
  cite.href='https://doi.org/10.3390/en11040739'; cite.target='_blank'; cite.rel='noopener noreferrer';
  note.append(cite);
  box.append(line,scale,presets,status,note);
  function update(){
    const value = Number(slider.value);
    slider.setAttribute('aria-valuetext', ms(value));
    duration.textContent=ms(value);
    status.classList.toggle('complete', value>threshold);
    status.textContent=value>threshold ? T('Above the threshold · the model predicts an energy saving.','Oltre la soglia · il modello prevede un risparmio energetico.')
      : value===threshold ? T('At the published threshold · no net saving predicted yet.','Alla soglia indicata nello studio · il modello non prevede ancora un risparmio netto.')
      : T('Below the threshold · the idle interval is too short to recover the cost.','Sotto la soglia · la pausa è troppo breve per recuperare il costo della riconfigurazione.');
  }
  update();
}

function myca(stage,{lang}) {
  const {E,T,box,button} = controls(stage,lang,
    'Turn off MongoDB. Which requests still work? Now try stopping NGINX.',
    'Disattiva MongoDB. Quali richieste funzionano ancora? Poi prova a fermare NGINX.');
  const services = [
    ['proxy','NGINX','shield'],['app','Strapi','code'],['db','MongoDB','database'],
    ['smtp','Postfix','mail'],['imap','Dovecot','user'],['php','PHP-FPM','gear'],
    ['sql','MariaDB','database'],['dkim','OpenDKIM','shield']
  ];
  const requests = [
    [T('Request to Strapi','Richiesta a Strapi'),['proxy','app','db']],
    [T('Static site','Sito statico'),['proxy']],
    ['WordPress / WooCommerce',['proxy','php','sql']],
    [T('Incoming email','Posta in ingresso'),['smtp']],
    [T('Read mailbox','Lettura casella'),['imap']],
    [T('DKIM-signed outgoing mail','Invio con firma DKIM'),['smtp','dkim']]
  ];
  const names = Object.fromEntries(services.map(([id,n])=>[id,n]));
  const state = Object.fromEntries(services.map(([id])=>[id,true]));
  const rack = E('div','service-rack');
  const results = E('div','service-results');
  results.setAttribute('aria-live','polite');
  const buttons = services.map(([id,name,icon])=>{
    const b=button(undefined,'service-button',()=>{state[id]=!state[id]; update();});
    addGlyph(b,icon);
    b.append(E('strong','',name),E('span','service-state'));
    rack.append(b);
    return b;
  });
  const diagram = document.createElementNS('http://www.w3.org/2000/svg','svg');
  diagram.setAttribute('class','service-map');
  diagram.setAttribute('viewBox','0 0 540 328');
  diagram.setAttribute('aria-hidden','true');
  const svg = (tag,attrs,text) => {
    const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))n.setAttribute(key,value);
    if(text)n.textContent=text;
    diagram.append(n);
    return n;
  };
  // Each downstream branch carries precisely the dependencies listed in the results.
  const wires = [
    ['M148 110 H180 V38 H211',0,1], ['M148 110 H211',0,2], ['M148 110 H180 V182 H211',2,2],
    ['M345 110 H394',0,3], ['M345 182 H394',2,3], ['M148 276 H211',5,2]
  ].map(([d,index,count])=>({node:svg('path',{d}),ids:requests[index][1].slice(0,count)}));
  const nodes=[['proxy',14,110],['static',211,38],['app',211,110],['php',211,182],['db',394,110],['sql',394,182],['smtp',14,276],['dkim',211,276],['imap',394,276]].map(([id,x,y])=>{
    const node=svg('rect',{x,y:y-22,width:134,height:44});
    const label=svg('text',{x:x+67,y:y+5,'text-anchor':'middle'},names[id] || requests[1][0]);
    return {id,node,label};
  });
  const grid=E('div','service-grid');
  grid.append(diagram,results);
  const reset=button(T('Restore services','Ripristina servizi'),'button secondary',()=>{
    for (const [id] of services) state[id]=true;
    update();
  });
  box.append(rack,grid,reset,E('p','demo-disclaimer',T(
    'Simplified model spanning two environments. Mail runs separately from web requests. No live services are connected.',
    'Modello semplificato di due ambienti. La posta è indipendente dai servizi web. Nessun servizio reale è collegato.')));
  function update(){
    buttons.forEach((b,i)=>{
      const on=state[services[i][0]];
      b.classList.toggle('is-off',!on);
      b.setAttribute('aria-pressed',String(on));
      b.querySelector('.service-state').textContent=on?'ON':'OFF';
    });
    for(const {node,ids} of wires)node.setAttribute('class',ids.some(id=>!state[id])?'down':'up');
    for(const {node,label,id} of nodes){
      const on=state[id]!==false;
      node.setAttribute('class',on?'up':'down');
      label.setAttribute('class',on?'up':'down');
    }
    results.replaceChildren(...requests.map(([name,ids])=>{
      const missing=ids.filter(id=>!state[id]);
      const row=E('div','service-result');
      row.append(E('strong','',name),E('span',missing.length?'failure':'success',missing.length?T('Blocked: ','Bloccata: ')+missing.map(id=>names[id]).join(', '):T('Available','Disponibile')));
      return row;
    }));
  }
  update();
}

function industry(stage,{lang}){
 const it=lang==='it',T=(a,b)=>it?b:a,E=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const types=[['motor',T('Motor','Motore'),'M'],['sensor',T('Sensor','Sensore'),'S'],['valve',T('Valve','Valvola'),'V']];
 const nodes=[{id:'ns=2;s=Machine.M1',on:true},{id:'ns=2;s=Machine.S1',on:true},{id:'ns=2;s=Machine.V1',on:false},{id:'ns=2;s=Machine.M2',on:false}];
 let serial=2,items=[{key:1,type:0,node:0},{key:2,type:1,node:1}],selected=1;
 const box=E('div','plant-demo');box.append(E('p','demo-disclaimer',T('Original simplified interaction study. All OPC UA nodes and states are simulated.','Studio interattivo originale semplificato. Tutti i nodi OPC UA e gli stati sono simulati.')));
 const palette=E('div','plant-palette'),canvas=E('div','plant-canvas'),inspector=E('div','plant-inspector'),signals=E('div','plant-signals');
 function add(type){if(!Number.isInteger(type)||type<0||type>=types.length||items.length>=8)return;items.push({key:++serial,type,node:-1});selected=serial;draw();}
 types.forEach((t,index)=>{const b=E('button','button secondary');b.type='button';addGlyph(b,t[0]);b.append(E('span','', '+ '+t[1]));b.draggable=true;b.addEventListener('click',()=>add(index));b.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain','component:'+index);e.dataTransfer.effectAllowed='copy';});palette.append(b);});
 canvas.addEventListener('dragover',e=>{e.preventDefault();});canvas.addEventListener('drop',e=>{e.preventDefault();const v=e.dataTransfer.getData('text/plain');if(v.startsWith('component:'))add(Number(v.slice(10)));});
 box.append(E('p','experiment-question',T('Move the motor, then toggle M1. Does it still receive the signal?', 'Sposta il motore, poi cambia il segnale M1. Il collegamento è ancora attivo?')),E('p','plant-hint',T('Drag a component into the line, or click to add it. Select a machine to bind a node; use the arrows to reorder.','Trascina un componente nella linea oppure clicca per aggiungerlo. Seleziona un macchinario per associare un nodo; usa le frecce per riordinarlo.')),palette,canvas,inspector,signals);stage.append(box);
 function draw(){
  canvas.replaceChildren();
  items.forEach((item,index)=>{const b=E('button','plant-node'+(selected===item.key?' selected':''));b.type='button';const bound=nodes[item.node];const machine=E('span','machine-symbol');if(root.PORTFOLIO_STUDIES?.icon)addGlyph(machine,types[item.type][0]);else machine.textContent=types[item.type][2];b.append(machine,E('strong','',types[item.type][1]+' '+item.key),E('small','machine-id',bound?bound.id.split('.').pop():'—'),E('small','machine-state',bound?(bound.on?'RUN':'STOP'):'UNBOUND'));b.draggable=true;b.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain','machine:'+item.key);e.dataTransfer.effectAllowed='move';});b.addEventListener('dragover',e=>e.preventDefault());b.addEventListener('drop',e=>{const v=e.dataTransfer.getData('text/plain');if(!v.startsWith('machine:'))return;e.preventDefault();e.stopPropagation();const from=items.findIndex(i=>i.key===Number(v.slice(8)));const to=items.indexOf(item);if(from<0||to<0||from===to)return;const [moved]=items.splice(from,1);items.splice(to,0,moved);selected=moved.key;draw();});b.setAttribute('aria-pressed',String(selected===item.key));b.classList.toggle('running',Boolean(bound?.on));b.addEventListener('click',()=>{selected=item.key;draw();canvas.children[index]?.focus?.();});canvas.append(b);});
  inspector.replaceChildren();
  const item=items.find(i=>i.key===selected);
  if(item){
   const label=E('label','plant-bind',T('Bind selected component to simulated node','Associa il componente selezionato al nodo simulato'));const select=E('select');const opts=[[-1,T('Unbound','Non associato')],...nodes.map((n,i)=>[i,n.id])];opts.forEach(([i,name])=>{const o=E('option','',name);o.value=String(i);select.append(o);});select.value=String(item.node);select.addEventListener('change',()=>{item.node=Number(select.value);draw();inspector.querySelector('select')?.focus?.();});label.append(select);inspector.append(label);
   const actions=E('div','actions');[-1,1].forEach(dir=>{const b=E('button','button secondary',dir<0?'←': '→');b.type='button';b.setAttribute('aria-label',dir<0?T('Move left','Sposta a sinistra'):T('Move right','Sposta a destra'));b.addEventListener('click',()=>{const i=items.indexOf(item),j=i+dir;if(j>=0&&j<items.length){[items[i],items[j]]=[items[j],items[i]];draw();canvas.children[j]?.focus?.();}});actions.append(b);});const del=E('button','button secondary',T('Remove','Rimuovi'));del.type='button';del.addEventListener('click',()=>{items=items.filter(i=>i.key!==item.key);selected=items[0]?.key;draw();});actions.append(del);inspector.append(actions);
  }
  signals.replaceChildren(E('p','index',T('SIMULATED SIGNALS / CLICK TO CHANGE','SEGNALI SIMULATI / CLICCA PER MODIFICARE')));
  nodes.forEach(n=>{const b=E('button','signal-switch',n.id+' / '+(n.on?'1':'0'));b.type='button';b.setAttribute('aria-pressed',String(n.on));b.addEventListener('click',()=>{n.on=!n.on;draw();signals.children[nodes.indexOf(n)+1]?.focus?.();});signals.append(b);});
 }draw();
}
root.PORTFOLIO_DEMOS = {energy, myca, industry, retail, identity, fpga};
})(typeof window!=='undefined'?window:globalThis);
