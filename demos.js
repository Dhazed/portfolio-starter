(function(root){
'use strict';
const art=root.PORTFOLIO_STUDIES?.live;
function addGlyph(host,name){const draw=root.PORTFOLIO_STUDIES?.icon;if(draw)host.append(draw(name));}
// Shared live readouts. Bars use the same domain as the underlying controls.
function readout(host, fields) {
  const view=document.createElement('div');
  view.className='lab-readout';
  const values=fields.map(title=>{
    const cell=document.createElement('div');
    const label=document.createElement('span');
    const value=document.createElement('strong');
    label.textContent=title;
    cell.append(label,value);
    view.append(cell);
    return value;
  });
  host.append(view);
  return (...data)=>values.forEach((value,i)=>{value.textContent=data[i];});
}

function energy(stage,{lang}){
const it=lang==='it',say=(a,b)=>it?b:a,node=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
const LIGHT=3;
const SPARK=100;
const SPAN=5000;
const loads=[['Heater','Riscaldatore',1800,'heater'],['Appliance','Elettrodomestico',1200,'appliance'],['Computer','Computer',450,'monitor'],['Lighting','Illuminazione',200,'bulb']];
const short=[['Heater','Riscaldatore'],['Appliance','Elettrodom.'],['Computer','Computer'],['Lights','Luci']];
const importance=[4,3,2,1];
const wobble=[{rate:1.6,amp:.05,phase:.4},{rate:2.4,amp:.07,phase:1.2},{rate:3.1,amp:.055,phase:2.1},{rate:5.2,amp:.1,phase:.7}];
const panel=node('div');panel.className='energy-demo';panel.append(node('p',say('Simplified educational model using synthetic loads; no real devices connected.','Modello didattico semplificato con carichi sintetici; nessun dispositivo reale collegato.')));
function slider(label,min,max,value,step,container=panel,glyph){const row=node('label');row.className='energy-control';const input=node('input');input.setAttribute('type','range');input.min=min;input.max=max;input.step=step;input.value=String(value);const output=node('output',value+' W');const title=node('span');title.className='energy-control-label';if(glyph)addGlyph(title,glyph);title.append(node('span',label));row.append(title,input,output);container.append(row);return {input,output};}
function option(select,value,label){const opt=node('option',label);opt.value=value;select.append(opt);}
panel.append(node('h3',say('How do you keep the lights on under a lower power limit?', 'Come tenere accese le luci se la potenza disponibile cala?')));
const power=readout(panel,[say('Requested','Richiesta'),say('Connected','Collegata'),say('Limit','Limite')]);
const meter=node('div');
meter.className='power-meter';
meter.setAttribute('aria-hidden','true');
panel.append(meter);
const consoleBox=node('div');consoleBox.className='energy-console';
const limitBox=node('div');limitBox.className='energy-limit';
const limitHead=node('div');limitHead.className='energy-limit-head';
const limitTitle=node('span');limitTitle.className='energy-field-label';
addGlyph(limitTitle,'gauge');
limitTitle.append(node('span',say('Power limit','Limite di potenza')));
const limitOutput=node('output','3000 W');
limitHead.append(limitTitle,limitOutput);
const limitInput=node('input');
limitInput.setAttribute('type','range');
limitInput.min='1000';limitInput.max='4500';limitInput.step='100';limitInput.value='3000';
limitInput.setAttribute('aria-label',say('Power limit','Limite di potenza'));
const scale=node('div');scale.className='energy-scale';
scale.append(node('span',limitInput.min+' W'),node('span',limitInput.max+' W'));
limitBox.append(limitHead,limitInput,scale);
const mode=node('select');
mode.id='energy-response';
mode.className='energy-mode-select';
option(mode,'dim',say('Dynamic lighting','Illuminazione dinamica'));
option(mode,'shed',say('Disconnect by priority','Distacca per priorità'));
mode.value='dim';
const modeLabel=node('label');modeLabel.className='energy-field-label';modeLabel.htmlFor=mode.id;
addGlyph(modeLabel,'network');
modeLabel.append(node('span',say('Overload response','Gestione sovraccarico')));
const note=node('p',say('Lighting power drops on its own when that is enough to stay within the limit.','La potenza delle luci si abbassa da sola, quando basta a restare entro il limite.'));
note.className='energy-mode-note';
const manage=node('div');manage.className='energy-manage';manage.append(modeLabel,mode,note);
consoleBox.append(limitBox,manage);
const chart=node('div');chart.className='priority-chart';chart.setAttribute('aria-hidden','true');
const priorityRow=node('div');priorityRow.className='energy-priority-row';
priorityRow.append(node('p',say('Priority','Priorità')),chart);
panel.append(consoleBox,priorityRow);
const limit={input:limitInput,output:limitOutput};
const loadGrid=node('div');loadGrid.className='energy-load-grid';panel.append(loadGrid);
const controls=loads.map((load,i)=>{
  const device=node('div');device.className='energy-device';loadGrid.append(device);
  if(art)device.append(art.loadFigure(load[3]));
  const spark=node('canvas');spark.className='load-spark';spark.setAttribute('aria-hidden','true');device.append(spark);
  const s=slider(say(load[0],load[1]),0,2000,load[2],50,device);
  const row=node('label');row.className='energy-priority';
  const priority=node('select');
  for(let p=1;p<=4;p++)option(priority,String(p),String(p));
  priority.value=String(importance[i]);
  priority.setAttribute('aria-label',load[it?1:0]+say(' priority',' · priorità'));
  row.append(node('span',say('Priority','Priorità')),priority);
  device.append(row);
  const status=node('p');status.className='energy-device-status';device.append(status);
  return {...s,priority,device,status,spark,ctx:spark.getContext?.('2d')||null,buf:new Float32Array(SPARK),head:0,filled:false,delivered:load[2],state:'on'};
});
const result=node('div');result.className='energy-result';result.setAttribute('role','status');result.setAttribute('aria-live','polite');
const reset=node('button',say('Reset experiment','Ripristina esperimento'));reset.type='button';reset.className='button secondary';
panel.append(result,reset);stage.append(panel);
function statusLine(state,watts){
  const shown=Math.round(watts);
  if(state==='off')return say('DISCONNECTED / 0 W','SCOLLEGATO / 0 W');
  if(state==='dim')return say('REDUCED / ','ABBASSATA / ')+shown+' W';
  return say('CONNECTED / ','COLLEGATO / ')+shown+' W';
}
function paint(c){
  const ctx=c.ctx;if(!ctx)return;
  const dpr=Math.min(root.devicePixelRatio||1,2);
  const w=160,h=28,bw=Math.round(w*dpr),bh=Math.round(h*dpr);
  if(c.spark.width!==bw||c.spark.height!==bh){c.spark.width=bw;c.spark.height=bh;}
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,w,h);
  ctx.beginPath();
  ctx.lineWidth=1.25;
  ctx.strokeStyle=c.delivered>0?'#a43516':'#171717';
  for(let i=0;i<SPARK;i++){
    const value=c.filled||i<c.head?c.buf[c.filled?(c.head+i)%SPARK:i]:0;
    const x=1+(i/(SPARK-1))*(w-2);
    const y=(h-3)-Math.max(0,Math.min(1,value))*(h-6);
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.stroke();
}
function sample(c,i,now){
  if(c.delivered<=0)return c.delivered;
  const wave=wobble[i];
  const t=(now||0)/1000;
  const flutter=Math.sin(t*wave.rate+wave.phase)*wave.amp+Math.sin(t*wave.rate*2.7+1.1)*wave.amp*.45;
  return Math.max(0,Math.min(Number(c.input.max),c.delivered*(1+flutter)));
}
function trace(c,watts){
  if(c.delivered<=0)return 0;
  const level=c.delivered/Number(c.input.max);
  const shape=(watts-c.delivered)/(c.delivered*0.08||1);
  return Math.max(0.04,Math.min(0.96,0.14+level*0.58+shape*0.28));
}
function live(now){
  if(live.last&&now-live.last<SPAN/SPARK)return;
  live.last=now;
  controls.forEach((c,i)=>{
    c.buf[c.head]=trace(c,sample(c,i,now));
    c.head=(c.head+1)%SPARK;
    if(c.head===0)c.filled=true;
    paint(c);
  });
}
function priorities(){
  const order=controls.map((c,i)=>({i,p:Number(c.priority.value)})).sort((a,b)=>a.p-b.p||a.i-b.i);
  chart.replaceChildren(...order.map(item=>{
    const row=node('div');
    row.className='priority-rank';
    row.textContent=item.p+' · '+say(short[item.i][0],short[item.i][1]);
    return row;
  }));
}
function update(){
  note.textContent=mode.value==='dim'
    ?say('Lighting power drops on its own when that is enough to stay within the limit.','La potenza delle luci si abbassa da sola, quando basta a restare entro il limite.')
    :say('The least important load disconnects first, until demand is back within the limit.','Si scollega prima il carico meno importante, finché la richiesta rientra nel limite.');
  const cap=Number(limit.input.value);
  limit.output.textContent=cap+' W';
  const demand=controls.map(c=>Number(c.input.value));
  controls.forEach((c,i)=>c.output.textContent=demand[i]+' W');
  const total=demand.reduce((a,b)=>a+b,0);
  const delivered=demand.slice();
  const off=[];
  let active=total;
  let dimmed=false;
  if(total>cap&&mode.value==='dim'&&demand[LIGHT]>0&&total-cap<=demand[LIGHT]){
    delivered[LIGHT]=demand[LIGHT]-(total-cap);
    active=cap;
    dimmed=true;
  }else if(total>cap){
    const order=controls.map((_,i)=>i).sort((a,b)=>Number(controls[b].priority.value)-Number(controls[a].priority.value)||a-b);
    for(const i of order){if(active<=cap)break;if(delivered[i]>0){active-=delivered[i];delivered[i]=0;off.push(i);}}
  }
  controls.forEach((c,i)=>{
    const state=off.includes(i)?'off':dimmed&&i===LIGHT?'dim':'on';
    c.delivered=state==='off'?0:delivered[i];
    c.state=state;
    c.device.classList.toggle('is-off',state==='off');
    c.device.classList.toggle('is-dim',state==='dim');
    c.device.classList.toggle('no-load',demand[i]===0);
    c.device.style.setProperty('--level',c.delivered/Number(c.input.max));
    c.status.textContent=statusLine(state,c.delivered);
  });
  priorities();
  power(total+' W',active+' W',cap+' W');
  const percent=value=>100*value/8000+'%';
  meter.style.setProperty('--active',percent(active));
  meter.style.setProperty('--request',percent(total));
  meter.style.setProperty('--cap',percent(cap));
  const title=active>cap?say('Overload','Sovraccarico'):dimmed?say('Lights reduced','Luci abbassate'):off.length?say('Load shedding active','Distacco attivo'):say('Within limit','Entro il limite');
  const margin=cap-active;
  const message=margin<0?say('Over limit by ','Limite superato di ')+(-margin)+' W':say('Available power: ','Potenza residua: ')+margin+' W';
  result.classList.toggle('overload',margin<0);
  result.replaceChildren(node('h3',title),node('p',message));
  if(dimmed)result.append(node('p',say('Lighting lowered to ','Illuminazione abbassata a ')+Math.round(delivered[LIGHT])+' W'));
  if(off.length)result.append(node('p',say('Disconnected: ','Scollegati: ')+off.map(i=>say(loads[i][0],loads[i][1])).join(', ')));
  if(typeof root.requestAnimationFrame!=='function'){
    controls.forEach(c=>{c.buf.fill(trace(c,c.delivered));c.filled=true;c.head=0;paint(c);});
  }
}
limit.input.addEventListener('input',update);
mode.addEventListener('change',update);
controls.forEach(c=>{c.input.addEventListener('input',update);c.priority.addEventListener('change',update);});
reset.addEventListener('click',()=>{limit.input.value='3000';mode.value='dim';controls.forEach((c,i)=>{c.input.value=String(loads[i][2]);c.priority.value=String(importance[i]);});update();});
update();
if(typeof root.requestAnimationFrame==='function'){
  controls.forEach(c=>{c.buf.fill(trace(c,c.delivered));c.filled=true;c.head=0;paint(c);});
  let seen=false;
  const loop=now=>{
    if(panel.isConnected)seen=true;
    else if(seen)return;
    live(now);
    root.requestAnimationFrame(loop);
  };
  root.requestAnimationFrame(loop);
}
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
  const box = E('div', 'experiment');
  box.append(E('p','experiment-question',T(en,it)));
  stage.append(box);
  return {T,E,box,button};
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
  const chip=art?.fpga(lang==='it');
  if(chip)box.append(chip.element);
  const note=E('p','demo-disclaimer',T(
    'Model for the ZedBoard configuration in this experiment compared with static hardware. The comparison with CPU software is separate. ',
    'Modello riferito alla configurazione ZedBoard dello studio e al confronto con hardware statico. Il confronto con il software su CPU è distinto. '));
  const cite=E('a','text-link',T('Energies · Eq. 13 ↗','Energies · Eq. 13 ↗'));
  cite.href='https://doi.org/10.3390/en11040739'; cite.target='_blank'; cite.rel='noopener noreferrer';
  note.append(cite);
  const interval=E('div','idle-meter');
  interval.setAttribute('aria-hidden','true');
  interval.style.setProperty('--threshold',100*threshold/Number(slider.max)+'%');
  box.append(line,interval,scale,presets,status,note);
  function update(){
    const value = Number(slider.value);
    slider.setAttribute('aria-valuetext', ms(value));
    duration.textContent=ms(value);
    interval.style.setProperty('--duration',100*value/Number(slider.max)+'%');
    interval.classList.toggle('above',value>threshold);
    chip?.update(value,threshold,Number(slider.max),ms(value));
    for(const preset of presets.children) preset.setAttribute('aria-pressed',String(preset.textContent===ms(value)));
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
  const diagram=E('div','service-map');
  const grid=E('div','service-grid');
  grid.append(diagram,results);
  const reset=button(T('Restore services','Ripristina servizi'),'button secondary',()=>{
    for (const [id] of services) state[id]=true;
    update();
  });
  const servicesInfo=readout(box,[T('Services online','Servizi attivi'),T('Available routes','Richieste disponibili'),T('Blocked routes','Richieste bloccate')]);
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
    if(art)diagram.replaceChildren(art.serviceAtlas(lang==='it',state));
    const available=requests.filter(([,ids])=>ids.every(id=>state[id])).length;
    servicesInfo(services.filter(([id])=>state[id]).length+' / '+services.length,
      available+' / '+requests.length,String(requests.length-available));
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
 box.append(E('p','experiment-question',T('Move the motor, then toggle M1. Does it still receive the signal?', 'Sposta il motore, poi cambia il segnale M1. Il collegamento è ancora attivo?')),E('p','plant-hint',T('Drag a component into the line, or click to add it. Select a machine to bind a node; use the arrows to reorder.','Trascina un componente nella linea oppure clicca per aggiungerlo. Seleziona un macchinario per associare un nodo; usa le frecce per riordinarlo.')),palette,canvas);stage.append(box);
 const selection=E('div','plant-selection');
 const selectedInfo=readout(selection,[T('Selected','Selezione'),T('Position','Posizione'),T('Node / signal','Nodo / segnale')]);
 selection.setAttribute('role','status');
 box.append(selection,inspector,signals);
 function draw(){
  canvas.replaceChildren();
  items.forEach((item,index)=>{const b=E('button','plant-node'+(selected===item.key?' selected':''));b.type='button';const bound=nodes[item.node];const machine=E('span','machine-symbol');if(art)machine.append(art.machineFigure(types[item.type][0],bound?.on));
    else machine.textContent=types[item.type][2];
    b.append(machine,E('strong','',types[item.type][1]+' '+item.key),E('small','machine-id',bound?bound.id.split('.').pop():'—'),E('small','machine-state',bound?(bound.on?'RUN':'STOP'):'UNBOUND'));b.draggable=true;b.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain','machine:'+item.key);e.dataTransfer.effectAllowed='move';});b.addEventListener('dragover',e=>e.preventDefault());b.addEventListener('drop',e=>{const v=e.dataTransfer.getData('text/plain');if(!v.startsWith('machine:'))return;e.preventDefault();e.stopPropagation();const from=items.findIndex(i=>i.key===Number(v.slice(8)));const to=items.indexOf(item);if(from<0||to<0||from===to)return;const [moved]=items.splice(from,1);items.splice(to,0,moved);selected=moved.key;draw();});b.setAttribute('aria-pressed',String(selected===item.key));b.classList.toggle('running',Boolean(bound?.on));b.addEventListener('click',()=>{selected=item.key;draw();canvas.children[index]?.focus?.();});canvas.append(b);});
  inspector.replaceChildren();
  const item=items.find(i=>i.key===selected);
  selection.hidden=!item;
  if(item){
   const bound=nodes[item.node];
   selectedInfo(types[item.type][1]+' '+item.key,(items.indexOf(item)+1)+' / '+items.length,
     bound?bound.id.split('.').pop()+' · '+(bound.on?'ON':'OFF'):T('Unbound','Non associato'));
   const label=E('label','plant-bind',T('Bind selected component to simulated node','Associa il componente selezionato al nodo simulato'));const select=E('select');const opts=[[-1,T('Unbound','Non associato')],...nodes.map((n,i)=>[i,n.id])];opts.forEach(([i,name])=>{const o=E('option','',name);o.value=String(i);select.append(o);});select.value=String(item.node);select.addEventListener('change',()=>{item.node=Number(select.value);draw();inspector.querySelector('select')?.focus?.();});label.append(select);inspector.append(label);
   const actions=E('div','actions');[-1,1].forEach(dir=>{const b=E('button','button secondary',dir<0?'←': '→');b.type='button';b.disabled=dir<0?items.indexOf(item)===0:items.indexOf(item)===items.length-1;b.setAttribute('aria-label',dir<0?T('Move left','Sposta a sinistra'):T('Move right','Sposta a destra'));b.addEventListener('click',()=>{const i=items.indexOf(item),j=i+dir;if(j>=0&&j<items.length){[items[i],items[j]]=[items[j],items[i]];draw();canvas.children[j]?.focus?.();}});actions.append(b);});const del=E('button','button secondary',T('Remove','Rimuovi'));del.type='button';del.addEventListener('click',()=>{items=items.filter(i=>i.key!==item.key);selected=items[0]?.key;draw();});actions.append(del);inspector.append(actions);
  }
  signals.replaceChildren(E('p','index',T('SIMULATED SIGNALS / CLICK TO CHANGE','SEGNALI SIMULATI / CLICCA PER MODIFICARE')));
  nodes.forEach(n=>{const b=E('button','signal-switch',n.id.split('.').pop()+' · '+(n.on?'ON':'OFF'));b.type='button';b.setAttribute('aria-pressed',String(n.on));b.addEventListener('click',()=>{n.on=!n.on;draw();signals.children[nodes.indexOf(n)+1]?.focus?.();});signals.append(b);});
 }draw();
}
root.PORTFOLIO_DEMOS = {energy, myca, industry, fpga};
})(typeof window!=='undefined'?window:globalThis);
