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
const loads=[['Heater','Riscaldatore',200,'heater'],['Appliance','Elettrodomestico',1200,'appliance'],['Computer','Computer',450,'monitor'],['Lighting','Illuminazione',1450,'bulb']];
const short=[['Heater','Riscaldatore'],['Appliance','Elettrodom.'],['Computer','Computer'],['Lights','Luci']];
const importance=[4,3,2,1];
const wobble=[{rate:1.6,amp:.05,phase:.4},{rate:2.4,amp:.07,phase:1.2},{rate:3.1,amp:.055,phase:2.1},{rate:5.2,amp:.1,phase:.7}];
const panel=node('div');panel.className='energy-demo';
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
const limitTitle=node('span');limitTitle.className='energy-field-label';
addGlyph(limitTitle,'gauge');
limitTitle.append(node('span',say('Adjust limit','Regola il limite')));
const limitInput=node('input');
limitInput.setAttribute('type','range');
limitInput.min='1000';limitInput.max='4500';limitInput.step='100';limitInput.value='3000';
limitInput.setAttribute('aria-label',say('Adjust limit','Regola il limite'));
const scale=node('div');scale.className='energy-scale';
scale.append(node('span',limitInput.min+' W'),node('span',limitInput.max+' W'));
limitBox.append(limitTitle,limitInput,scale);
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
  const automatic=i===LIGHT?node('span',say('Automatic','Automatica')):null;
  if(automatic){
    automatic.className='energy-automatic';
    device.append(automatic);
  }
  const status=node('p');status.className='energy-device-status';device.append(status);
  return {...s,priority,row,automatic,device,status,spark,ctx:spark.getContext?.('2d')||null,buf:new Float32Array(SPARK),head:0,filled:false,delivered:load[2],state:'on'};
});
const maxPower=controls.reduce((sum,c)=>sum+Number(c.input.max),0);
const result=node('div');result.className='energy-result';result.setAttribute('role','status');result.setAttribute('aria-live','polite');
const reset=node('button',say('Reset experiment','Ripristina esperimento'));reset.type='button';reset.className='button secondary';
const outcome=node('div');outcome.className='energy-outcome';outcome.append(result,reset);
panel.append(outcome);stage.append(panel);
function statusLine(state,watts){
  const shown=Math.round(watts);
  if(state==='off')return say('DISCONNECTED / 0 W','SCOLLEGATO / 0 W');
  if(state==='dim')return say('REDUCED / ','ABBASSATA / ')+shown+' W';
  return say('CONNECTED / ','COLLEGATO / ')+shown+' W';
}
function paint(c){
  const ctx=c.ctx;if(!ctx)return;
  const w=c.spark.clientWidth,h=c.spark.clientHeight;
  if(!w||!h)return;
  const dpr=root.devicePixelRatio||1;
  const bw=Math.round(w*dpr),bh=Math.round(h*dpr);
  if(c.spark.width!==bw)c.spark.width=bw;
  if(c.spark.height!==bh)c.spark.height=bh;
  ctx.setTransform(bw/w,0,0,bh/h,0,0);
  ctx.clearRect(0,0,w,h);
  ctx.beginPath();
  ctx.lineWidth=1.5;
  ctx.lineJoin='round';
  ctx.lineCap='round';
  ctx.strokeStyle=c.delivered>0?'#a43516':'#969182';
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
function priorities(ranked){
  const order=ranked.map(i=>({i,p:Number(controls[i].priority.value)})).sort((a,b)=>a.p-b.p||a.i-b.i);
  chart.replaceChildren(...order.map(item=>{
    const row=node('div');
    row.className='priority-rank';
    row.textContent=item.p+' · '+say(short[item.i][0],short[item.i][1]);
    return row;
  }));
}
function update(){
  const dynamic=mode.value==='dim';
  const light=controls[LIGHT];
  light.row.hidden=dynamic;
  light.priority.disabled=dynamic;
  light.automatic.hidden=!dynamic;
  const ranked=controls.map((_,i)=>i).filter(i=>!dynamic||i!==LIGHT);
  note.textContent=dynamic
    ?say('Lighting power drops on its own when that is enough to stay within the limit.','La potenza delle luci si abbassa da sola, quando basta a restare entro il limite.')
    :say('The least important load disconnects first, until demand is back within the limit.','Si scollega prima il carico meno importante, finché la richiesta rientra nel limite.');
  const cap=Number(limitInput.value);
  limitInput.setAttribute('aria-valuetext',cap+' W');
  const demand=controls.map(c=>Number(c.input.value));
  controls.forEach((c,i)=>c.output.textContent=demand[i]+' W');
  const total=demand.reduce((a,b)=>a+b,0);
  const delivered=demand.slice();
  const off=[];
  let active=total;
  let dimmed=false;
  if(active>cap){
    const order=ranked.slice().sort((a,b)=>Number(controls[b].priority.value)-Number(controls[a].priority.value)||a-b);
    for(const i of order){
      if(active<=cap||(dynamic&&active-cap<=demand[LIGHT]))break;
      if(delivered[i]>0){active-=delivered[i];delivered[i]=0;off.push(i);}
    }
    if(dynamic&&active>cap){
      delivered[LIGHT]-=active-cap;
      active=cap;
      dimmed=true;
    }
  }
  controls.forEach((c,i)=>{
    const state=off.includes(i)?'off':dimmed&&i===LIGHT?'dim':'on';
    c.delivered=state==='off'?0:delivered[i];
    c.state=state;
    c.device.classList.toggle('is-off',state==='off');
    c.device.classList.toggle('is-dim',state==='dim');
    c.device.classList.toggle('no-load',demand[i]===0);
    c.status.textContent=statusLine(state,c.delivered);
  });
  priorities(ranked);
  power(total+' W',active+' W',cap+' W');
  const percent=value=>100*value/maxPower+'%';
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
limitInput.addEventListener('input',update);
mode.addEventListener('change',update);
controls.forEach(c=>{c.input.addEventListener('input',update);c.priority.addEventListener('change',update);});
reset.addEventListener('click',()=>{limitInput.value='3000';mode.value='dim';controls.forEach((c,i)=>{c.input.value=String(loads[i][2]);c.priority.value=String(importance[i]);});update();});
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

// The same synthetic frame feeds both paths. Frame rates come from the paper,
// never from the browser's rendering speed.
function conveyor(ctx, frame) {
  const rect=(x,y,w,h,fill)=>{ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);};
  const ink='#242426', orange='#d64e24', paper='#f3e8cc', steel='#778e93';
  const bg=ctx.createLinearGradient(0,0,0,190);
  bg.addColorStop(0,'#9baca8');bg.addColorStop(1,paper);
  rect(0,0,400,190,bg);
  for(let x=0;x<400;x+=25)rect(x,0,1,190,'#ffffff33');
  for(let y=0;y<190;y+=25)rect(0,y,400,1,'#ffffff33');
  rect(0,147,400,43,'#5c6e73');
  rect(0,132,400,21,ink);
  for(let j=0;j<20;j++){
    const x=(j*24+frame*2)%480-32;
    rect(x,135,20,13,steel);
    rect(x+2,135,16,3,paper);
    rect(x+7,141,7,5,ink);
  }
  rect(0,155,400,4,paper);
  for(let i=0;i<4;i++){
    const x=(i*152+frame*2+78)%608-110;
    const h=i%2?54:71, y=132-h;
    rect(x,y,87,h,ink);
    rect(x+2,y+2,62,h-4,i%2?paper:'#edb270');
    rect(x+65,y+2,20,h-4,i%2?steel:orange);
    rect(x+25,y+2,13,17,'#93654c');
    rect(x+8,y+h-25,35,17,paper);
    for(const j of [0,3,7,9,13,17,18,24,27])rect(x+11+j,y+h-23,1,12,ink);
    rect(x+69,y+h-14,11,5,ink);
  }
  rect(191,31,18,101,'#fe6a3138');
  rect(199,36,2,96,orange);
  rect(0,0,400,11,ink);
  rect(170,8,60,29,ink);
  rect(173,10,54,24,paper);
  rect(179,17,8,8,orange);
  rect(195,17,26,3,ink);
  rect(195,24,19,3,ink);
  rect(185,37,30,6,orange);
  for(let i=0;i<40;i++)rect(i*10,172,1,i%5?5:12,paper);
}

// Small, local previews of the three operations, not bit-exact copies of the IP cores.
function videoFilter(ctx,kind) {
  const {width:w,height:h}=ctx.canvas;
  const image=ctx.getImageData(0,0,w,h), pixels=image.data;
  if(kind==='Posterize'){
    for(let i=0;i<pixels.length;i+=4){
      for(let j=i;j<i+3;j++)pixels[j]=(pixels[j]>>6)*85;
    }
    ctx.putImageData(image,0,0);
    return;
  }
  const grey=new Uint8Array(w*h);
  for(let i=0;i<grey.length;i++){
    const p=i*4;
    grey[i]=(77*pixels[p]+150*pixels[p+1]+29*pixels[p+2])>>8;
  }
  if(kind==='Sobel'){
    pixels.fill(0);
    for(let i=3;i<pixels.length;i+=4)pixels[i]=255;
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
      const i=y*w+x,a=i-w,b=i+w;
      const gx=grey[a+1]-grey[a-1]+2*(grey[i+1]-grey[i-1])+grey[b+1]-grey[b-1];
      const gy=grey[b-1]-grey[a-1]+2*(grey[b]-grey[a])+grey[b+1]-grey[a+1];
      const edge=Math.min(255,Math.hypot(gx,gy));
      pixels[4*i]=edge;pixels[4*i+1]=edge*.94;pixels[4*i+2]=edge*.82;
    }
    ctx.putImageData(image,0,0);
    return;
  }
  // FAST-9. A contiguous arc of nine lighter or nine darker points on a radius-3 circle.
  const circle=[-3*w,1-3*w,2-2*w,3-w,3,3+w,2+2*w,1+3*w,3*w,3*w-1,2*w-2,w-3,-3,-3-w,-2-2*w,-1-3*w];
  const marked=new Set();
  for(let y=3;y<h-3;y++)for(let x=3;x<w-3;x++){
    const i=y*w+x,c=grey[i];
    if(Math.abs(grey[i-3]-c)<=38 && Math.abs(grey[i+3]-c)<=38)continue;
    let light=0,dark=0;
    for(let j=0;j<24;j++){
      const d=grey[i+circle[j%16]]-c;
      light=d>38?light+1:0;dark=d< -38?dark+1:0;
      if(light<9 && dark<9)continue;
      // Keep at most one marker per display cell.
      const key=Math.floor(y/13)*w+Math.floor(x/13);
      if(!marked.has(key)){
        marked.add(key);
        ctx.strokeStyle='#171717';ctx.lineWidth=3;ctx.strokeRect(x-3,y-3,6,6);
        ctx.strokeStyle='#ffec87';ctx.lineWidth=1.5;ctx.strokeRect(x-3,y-3,6,6);
      }
      break;
    }
  }
}

function fpga(stage,{lang}) {
  const {E,T,box,button}=controls(stage,lang,
    'How much energy does one video frame take?',
    'Quanta energia serve per elaborare un fotogramma?');
  box.className+=' fpga-lab';
  const number=(v,digits=0)=>v.toFixed(digits).replace('.',T('.',','));
  const ms=us=>number(us/1000,3)+' ms';
  const unit=(v,digits,suffix)=>number(v,digits)+' '+suffix;
  // Energies 11(4), 739, tables 1 and 2. Mean board power in W and reported savings.
  const filters=[
    {name:'Posterize',sw:3.876,hw:3.960,saved:96.6,description:T(
      'Four levels per colour channel turn smooth gradients into bands. Look at the wall behind the boxes.',
      'Quattro livelli per canale di colore trasformano le sfumature in fasce. Guarda la parete dietro i pacchi.')},
    {name:'Sobel',sw:3.900,hw:4.020,saved:96.5,description:T(
      'Sobel measures changes in brightness along two axes. The edges of the boxes and the barcode stand out.',
      'Sobel misura le variazioni di luminosità lungo due assi. Spiccano i bordi dei pacchi e il codice a barre.')},
    {name:'FAST',sw:3.912,hw:4.680,saved:96.0,description:T(
      'FAST searches a ring of 16 pixels for a bright or dark arc. The squares mark candidate corners.',
      'FAST cerca un arco chiaro o scuro su un anello di 16 pixel. I quadratini evidenziano i possibili angoli.')}
  ];
  let filter=filters[0],mode=0;
  function choices(names,title,choose,cls){
    const row=E('div',cls);
    row.setAttribute('role','group');row.setAttribute('aria-label',title);
    const buttons=names.map((name,i)=>button(name,'',()=>choose(i)));
    row.append(...buttons);
    return {row,select(index){
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
    }};
  }
  const pages=choices([T('CPU vs FPGA','CPU e FPGA'),T('Video filters','Filtri video'),T('Reconfiguration','Riconfigurazione')],
    T('Experiment','Esperimento'),show,'fpga-modes');
  const selector=choices(filters.map(f=>f.name),T('Filter','Filtro'),i=>{
    filter=filters[i];selector.select(i);
    if(mode===0)refreshRace();else refreshFilter();
  },'fpga-filters');
  const nav=E('div','fpga-nav');
  nav.append(pages.row,selector.row);
  const race=E('div','fpga-panel'),filterPanel=E('div','fpga-panel'),idle=E('div','fpga-panel');
  const panels=[race,filterPanel,idle];
  const heading=box.children[0];
  const questions=[heading.textContent,
    T('What does the filter change?', 'Cosa cambia quando applichi il filtro?'),
    T('How long must the filter stay idle to recover the switching cost?', 'Quanto deve durare la pausa per recuperare il costo della riconfigurazione?')];
  const note=E('p','demo-disclaimer');
  const reference=E('a','text-link','Energies · 11(4), 739 ↗');
  reference.href='https://www.mdpi.com/1996-1073/11/4/739';
  reference.target='_blank';reference.rel='noopener noreferrer';
  box.append(nav,...panels,note);
  function show(index){
    stop();
    mode=index;
    heading.textContent=questions[index];
    pages.select(index);
    selector.row.hidden=index===2;
    panels.forEach((panel,i)=>{panel.hidden=index!==i;});
    if(index===0)refreshRace();
    if(index===1)refreshFilter();
    if(index===2){
      pick.value=String(filters.indexOf(filter));
      if(data.open)inspectSample();
    }
    const source=[
      T('ZedBoard · Tables 1–2. Playback illustrates the reported rates. Energy per frame is estimated from mean board power ÷ fps. Savings are the published values.',
        'ZedBoard · Tabelle 1–2. La riproduzione illustra le frequenze dello studio. Energia per fotogramma stimata dividendo la potenza media della scheda per gli fps. Risparmio riportato dagli autori.'),
      '',
      T('ZedBoard · Equation 13 and Table 4. Estimates apply to the study configuration.',
        'ZedBoard · Equazione 13 e tabella 4. Stime valide per la configurazione dello studio.')
    ];
    note.replaceChildren(...(source[index]?[E('span','',source[index]+' ')]:[]),reference);
  }

  function screen(){
    const canvas=E('canvas','fpga-frame');
    canvas.width=400;canvas.height=190;
    canvas.setAttribute('aria-hidden','true');
    const ctx=canvas.getContext?.('2d',{willReadFrequently:true});
    return {canvas,paint(n,kind){
      if(!ctx)return;
      conveyor(ctx,n);
      if(kind)videoFilter(ctx,kind);
    }};
  }
  // Both outputs advance on one clock, with no background rendering after playback.
  const views=E('div','fpga-pair');
  const lanes=[2,60].map((rate,i)=>{
    const lane=E('div','fpga-lane'),image=screen(),head=E('div','fpga-caption');
    const count=E('span'),power=E('strong'),energy=E('strong');
    head.append(E('strong','',i?'FPGA · 60 fps':'CPU · 2 fps'),count);
    const values=E('div','fpga-data');
    values.append(E('span','',T('Time per frame','Tempo per frame')),E('strong','',unit(1000/rate,i?1:0,'ms')),
      E('span','',T('Board power','Potenza scheda')),power,
      E('span','',T('Energy per frame','Energia per frame')),energy);
    lane.append(head,image.canvas,values);views.append(lane);
    return {rate,count,power,energy,image,last:-1};
  });
  const playback=E('div','experiment-controls fpga-playback');
  const play=button('','idle-preset',()=>{
    if(animation){stop();return;}
    if(tick===end)tick=0;
    const start=root.performance.now()-tick*1000/60;
    const advance=now=>{
      if(!box.isConnected){stop();return;}
      draw(Math.min(end,Math.max(1,Math.floor((now-start)*60/1000))));
      if(tick===end)stop();else animation=root.requestAnimationFrame(advance);
    };
    play.textContent=T('Pause','Pausa');
    animation=root.requestAnimationFrame(advance);
  });
  const step=button(T('+0.25 s','+0,25 s'),'idle-preset',()=>{
    stop();draw(tick===end?15:Math.min(end,tick+15));
  });
  const stamp=E('span','fpga-time');
  const verdict=E('p','fpga-verdict');
  verdict.setAttribute('role','status');
  playback.append(play,step,stamp);race.append(views,playback,verdict);
  const end=180;
  let tick=0,animation=0;
  function playLabel(){
    play.textContent=tick===end?T('Replay','Ripeti'):T('Play','Riproduci');
  }
  function stop(){
    if(animation)root.cancelAnimationFrame(animation);
    animation=0;
    playLabel();
  }
  function draw(n){
    tick=n;
    stamp.textContent=unit(n/60,2,'s')+' / 3 s';
    for(const lane of lanes){
      const frames=Math.ceil(n*lane.rate/60);
      if(frames===lane.last)continue;
      lane.last=frames;
      lane.image.paint(Math.max(0,frames-1)*60/lane.rate,filter.name);
      lane.count.textContent=frames+' frame'+(lang!=='it'&&frames!==1?'s':'');
    }
    if(!animation)playLabel();
  }
  function refreshRace(){
    lanes.forEach((lane,i)=>{
      const power=i?filter.hw:filter.sw;
      lane.power.textContent=unit(power,3,'W');
      lane.energy.textContent=unit(1000*power/lane.rate,1,'mJ');
      lane.last=-1;
    });
    draw(tick);
    verdict.replaceChildren(E('strong','','−'+number(filter.saved,1)+'%'),E('span','',
      filter.name+T(' · Energy per frame vs CPU. The FPGA draws more power but processes about 30 times as many frames per second.',
        ' · Energia per fotogramma rispetto alla CPU. La FPGA assorbe più potenza ma elabora circa 30 volte più fotogrammi al secondo.')));
  }

  // Keep the frame fixed when comparing filters, so only the operation changes.
  const split=E('div','fpga-pair fpga-filter-view');
  const preview=E('div','fpga-preview'),images=E('div','fpga-wipe');
  const original=screen(),processed=screen();
  const divider=E('input','fpga-divider');
  divider.type='range';divider.min='0';divider.max='100';divider.value='43';
  divider.setAttribute('aria-label',T('Original image percentage','Percentuale di immagine originale'));
  const caption=E('div','fpga-caption'),outputName=E('strong');
  caption.append(E('strong','',T('Original','Originale')),outputName);
  images.append(original.canvas,processed.canvas);
  preview.append(caption,images,divider,E('p','demo-disclaimer',T(
    'Slide to compare the same frame before and after filtering.',
    'Sposta il cursore per confrontare lo stesso fotogramma prima e dopo il filtro.')));
  const region=E('div','fpga-region'),logic=art?.fpga(lang==='it','filter');
  const description=E('p','fpga-verdict');
  description.setAttribute('role','status');
  if(logic)region.append(logic.element);
  split.append(preview,region);
  const move=()=>{
    images.style?.setProperty('--split',divider.value+'%');
    divider.setAttribute('aria-valuetext',divider.value+T('% original','% originale'));
  };
  divider.addEventListener('input',move);
  function refreshFilter(){
    if(!filterPanel.children.length){
      filterPanel.append(split,description);
      original.paint(10);
      move();
    }
    outputName.textContent=filter.name;
    description.textContent=filter.description;
    processed.paint(10,filter.name);
    logic?.configure(filter.name);
  }


  // Eq. 13. Only the difference between the two idle states matters.
  // W × µs = µJ. Calibrate the extra switching cost to the published crossover.
  const threshold=663,limit=2000,loaded=3.674,blank=3.380;
  const delta=loaded-blank,cost=delta*threshold;
  const line=E('label','idle-control'),duration=E('output','idle-value'),slider=E('input','idle-slider');
  slider.type='range';slider.min='0';slider.max=String(limit);slider.step='1';slider.value='500';
  line.append(E('span','',T('Idle time','Durata della pausa')),duration,slider);
  const scale=E('div','idle-scale');
  scale.append(E('span','','0 ms'),E('span','',T('Break-even','Pareggio')+' · '+ms(threshold)),E('span','','2 ms'));
  const presets=E('div','experiment-controls');
  for(const us of [250,threshold,1326,1500]){
    presets.append(button(ms(us),'idle-preset',()=>{slider.value=String(us);update();}));
  }
  const status=E('p','flow-result');
  status.setAttribute('role','status');
  const idleViews=E('div','fpga-pair fpga-idle-views');
  const chip=art?.fpga(lang==='it'),plot=art?.balancePlot?.(lang==='it',threshold,limit,delta);
  if(chip&&plot){
    const choice=E('figure'),chart=E('figure');
    choice.append(E('figcaption','',T('Recommended configuration','Configurazione consigliata')),chip.element);
    chart.append(E('figcaption','',T('Energy recovered vs switching cost','Energia recuperata e costo del cambio')),plot.element);
    idleViews.append(choice,chart);
  }
  const explanation=E('p','demo-disclaimer',T(
    'The static FPGA keeps the inactive filter loaded (3.674 W). A blank module draws 3.380 W, but switching to it takes energy.',
    'Nella configurazione statica il filtro resta caricato anche durante la pausa (3,674 W). Con il modulo vuoto la scheda assorbe 3,380 W, ma il cambio costa energia.'));
  idle.append(explanation,idleViews,line,scale,presets);
  const energy=readout(idle,[T('Recovered','Recupero'),T('Extra cost','Costo extra'),T('Net saving','Saldo netto')]);
  const method=E('details','fpga-method');
  method.append(E('summary','',T('How is the balance calculated?','Come si calcola il saldo?')),
    E('p','demo-disclaimer',T(
      'Each microsecond with the blank module saves 0.294 µJ. At the reported break-even point of 663 µs this offsets an estimated 195 µJ of extra switching energy relative to static hardware. The balance is 0.294 × (idle time in µs − 663). Both alternatives cover the same interval.',
      'Ogni microsecondo con il modulo vuoto fa risparmiare 0,294 µJ. Al pareggio indicato nello studio, dopo 663 µs, si recuperano circa 195 µJ di costo aggiuntivo rispetto alla FPGA statica. Il saldo in µJ è 0,294 × (pausa in µs − 663). Il confronto copre lo stesso intervallo.')));
  idle.append(status,method);
  function update(){
    const value=Number(slider.value),net=delta*(value-threshold);
    slider.setAttribute('aria-valuetext',ms(value));
    duration.textContent=ms(value);
    chip?.update(value,threshold,limit,ms(value));
    plot?.update(value);
    for(const preset of presets.children)preset.setAttribute('aria-pressed',String(preset.textContent===ms(value)));
    const micro=v=>unit(v,1,'µJ');
    energy(micro(value*delta),micro(cost),(net>0?'+':'')+micro(net));
    status.className='flow-result'+(value>threshold?' complete':'');
    status.textContent=value===threshold?T('Break-even. Both configurations use the same energy.',
      'Pareggio. Le due configurazioni consumano la stessa energia.'):
      value>threshold?T('Switch to the blank module. Estimated saving over static hardware is ',
        'Conviene caricare il modulo vuoto. Risparmio stimato rispetto alla configurazione statica di ')+micro(net)+'.':
      T('Keep the filter loaded. Switching would cost an extra ',
        'Conviene mantenere il filtro caricato. Il cambio costerebbe ')+micro(-net)+T(' more than static hardware.',' in più rispetto alla FPGA statica.');
  }

  // Table 5. Each time sample is the mean of 15 runs, in W. The first
  // ten samples are common to both configurations. No interpolation in the readout.
  const traces=[
    {both:[2.33,2.38,2.29,2.22,3.72,3.85,3.86,3.90,3.83,3.85],
      fixed:[3.74,3.73,3.70,3.71,3.73,3.72,3.73],dynamic:[3.69,3.25,3.30,3.30,3.30,3.30,3.32]},
    {both:[2.28,2.35,2.29,2.28,3.86,4.10,3.99,4.08,4.06,4.03],
      fixed:[3.79,3.81,3.79,3.72,3.83,3.81,3.79],dynamic:[3.78,3.38,3.25,3.30,3.38,3.38,3.40]},
    {both:[2.22,2.37,2.22,2.30,4.59,4.64,4.72,4.71,4.77,4.62],
      fixed:[3.59,3.68,3.63,3.74,3.60,3.68,3.68],dynamic:[3.77,3.38,3.25,3.34,3.35,3.36,3.38]}
  ];
  const data=E('details','fpga-method'),trace=E('div','fpga-trace');
  const inspect=E('div','fpga-inspect'),sample=E('input'),sampleName=E('output');
  const sampleLabel=E('label','idle-control'),pick=E('select');
  pick.setAttribute('aria-label',T('Measured filter','Filtro misurato'));
  filters.forEach((f,i)=>{
    const option=E('option','',f.name);
    option.value=String(i);pick.append(option);
  });
  sample.type='range';sample.min='1';sample.max='17';sample.step='1';sample.value='12';
  sampleLabel.append(E('span','',T('Sample','Campione')),sampleName,sample);
  sample.className='idle-slider';
  const wattage=E('div','fpga-data');
  const fixed=E('strong'),dynamic=E('strong');
  wattage.append(E('span','',T('Static FPGA','FPGA statica')),fixed,
    E('span','',T('Dynamic FPGA','FPGA dinamica')),dynamic);
  const scope=art?.powerTrace?.();
  if(scope)trace.append(scope.element);
  inspect.append(pick,sampleLabel,wattage);trace.append(inspect);
  data.append(E('summary','',T('Measured power over 17 ms','Potenza misurata nei 17 ms di prova')),trace,
    E('p','demo-disclaimer',T(
      'Table 5 · Each point averages 15 measurements. Up to 10 ms the traces overlap. Then the static design disables the filter while the dynamic design loads a blank module.',
      'Tabella 5 · Ogni punto è la media di 15 misure. Fino a 10 ms le curve coincidono. Poi la configurazione statica disattiva il filtro, quella dinamica carica il modulo vuoto.')));
  idle.append(data);
  function inspectSample(){
    const row=traces[Number(pick.value)],i=Number(sample.value)-1;
    const series=values=>row.both.concat(values);
    const a=series(row.fixed),b=series(row.dynamic);
    fixed.textContent=unit(a[i],2,'W');dynamic.textContent=unit(b[i],2,'W');
    sampleName.textContent=(i+1)+' ms';
    sample.setAttribute('aria-valuetext',sampleName.textContent);
    scope?.update(a,b,i);
  }
  sample.addEventListener('input',inspectSample);
  pick.addEventListener('change',inspectSample);
  data.addEventListener('toggle',()=>{if(data.open)inspectSample();});

  slider.addEventListener('input',update);
  update();selector.select(0);show(0);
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
  box.append(rack,grid,reset);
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
  const {E,T,box,button}=controls(stage,lang,
    'Washing and conveying vegetables', 'Lavaggio e trasporto degli ortaggi');
  box.className='plant-demo';
  const types=[['motor',T('Motor','Motore')],['sensor',T('Sensor','Sensore')],['valve',T('Valve','Valvola')],
    ['washer',T('Washer','Lavatrice')],['belt',T('Conveyor','Nastro')]];
  const limit=8, windowSize=16, minutes=5, serviceMetres=1600;
  const defaultLine=['M1','N1','S1','V1','W1'];
  // The two motors, sensor and valve follow the simulated cycle.
  const sequence=['1100','1110','1010','1011','1001','0001','0000','1000'];
  const nodes=[['M1',0],['S1',1],['V1',2],['M2',0],['W1',3,24],['N1',4,20],['W2',3,18]]
    .map(([id,type,rate])=>({id,type,rate,label:types[type][1]+' '+id.slice(1)}));
  const signalName=n=>n.label+' · '+n.id;
  const deviceStates=[
    [T('Stopped','Fermo'),T('Turning','In rotazione')],
    [T('Clear','Nessun ortaggio'),T('Detected','Ortaggio rilevato')],
    [T('Closed','Chiusa'),T('Open','Aperta')]
  ];
  const washers=nodes.filter(n=>n.type===3),belt=nodes.find(n=>n.type===4);
  const dec=(num,digits=0)=>num.toFixed(digits).replace('.',T('.',','));
  const km=metres=>dec(metres/1000,2)+' km';
  const clock=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  const alarmNames={fault:T('Fault','Guasto'),leak:T('Water leak','Perdita d’acqua'),lost:T('Signal lost','Segnale perso'),
    worn:T('Worn roller','Rullo usurato'),critical:T('Critical wear','Usura critica'),broken:T('Broken roller','Rullo rotto')};
  const resolved={fault:T('Fault cleared','Guasto risolto'),leak:T('Leak fixed','Perdita riparata'),
    lost:T('Signal restored','Segnale ripristinato'),worn:T('Roller replaced','Rullo sostituito')};
  let items,serial,selected,mode,timer,events,history,alarms;
  const faultInterval=6, leakInterval=12, firstLeak=3;
  let faultCountdown, faultCursor, leakCountdown, leakCursor;
  const current=()=>items.find(m=>m.key===selected);
  // One signal per source, in the order of the machines on the plan.
  const connected=()=>new Set(items.map(m=>nodes[m.node]).filter(Boolean));
  const title=m=>m.name||types[m.type][1]+' '+m.key;
  const signal=n=>n.lost?null:n.on&&!n.fault&&!n.broken;
  const rollerState=()=>belt.broken?'broken':belt.critical?'critical':belt.worn?'worn':null;
  const speed=()=>!signal(belt)?0:belt.critical?8:belt.worn?15:belt.rate;
  const rollerLabel=()=>belt.broken?T('Broken','Rotto'):belt.critical?T('Critical','Critico'):T('Worn','Usurato');
  const value=n=>n.lost?T('No data','Dati assenti'):n.fault?alarmNames.fault:n.broken?rollerLabel():n.on?'ON':'OFF';
  const elapsed=()=>history.length*minutes;
  const openAlarms=()=>alarms.filter(a=>a.end===null);
  const flow=n=>(n.on&&!n.fault?n.rate:0)+(n.leak?6:0);
  const water=()=>washers.reduce((sum,n)=>sum+n.litres,0);
  function setAlarm(n,key,enabled,log=true){
    if(n[key]===enabled)return;
    n[key]=enabled;
    if(enabled)alarms.push({n,key,start:elapsed(),end:null,baseline:n.wasted});
    else{
      const entry=openAlarms().find(a=>a.key===key&&a.n===n);
      entry.end=elapsed();
      if(key==='leak')entry.litres=n.wasted-entry.baseline;
    }
    if(log)record(enabled?alarmNames[key]:resolved[key],n);
  }
  function changeRoller(next){
    const previous=rollerState();
    if(previous)setAlarm(belt,previous,false,false);
    if(next){
      setAlarm(belt,next,true);
      if(next==='broken'){
        selected=items.find(m=>nodes[m.node]===belt)?.key;
        announce(T('Replace the roller to restart.','Sostituisci il rullo per ripartire.'));
      }
    }else{
      belt.metres=0;
      record(resolved.worn,belt);
    }
    belt.stageMetres=0;
  }
  function toggleAlarm(key){
    const n=nodes[current()?.node];if(!n)return;
    setAlarm(n,key,!n[key]);
    const hint=key==='leak'&&n.leak?T(' · +6 L/min. Advance the clock to see the loss.',' · +6 L/min. Avanza di un passo per misurare la perdita.'):
      n[key]?T(' active',' · ON'):T(' cleared',' · OFF');
    announce(n.id+' · '+alarmNames[key]+hint);
    render();
  }
  function readDevice(n){
    if(n.lost)return value(n);
    if(n.type===3)return flow(n)+' L/min · '+n.litres+' L';
    if(n.type===4)return speed()+' m/min · '+km(belt.shiftMetres);
    return n.fault?value(n):deviceStates[n.type][Number(n.on)];
  }
  // One sample integrates five minutes. Missing measurements stay null, never zero.
  function integrate(){
    const linked=connected();
    const sample={water:0,leaks:0,travel:0,missed:0};
    for(const n of nodes){
      if(!linked.has(n)){n.history=[];continue;}
      n.sampled=true;
      n.history.push(signal(n));
      if(n.history.length>=windowSize)n.history.shift();
      if(signal(n))n.runningMinutes+=minutes;
      if(n===belt){
        if(n.lost){sample.travel=null;continue;}
        sample.travel=speed()*minutes;
        sample.missed=n.on?n.rate*minutes-sample.travel:0;
        n.metres+=sample.travel;
        n.stageMetres+=sample.travel;
        n.shiftMetres+=sample.travel;
        n.missed+=sample.missed;
      }else if(n.type===3){
        if(n.lost){sample.water=null;continue;}
        const amount=flow(n)*minutes,wasted=n.leak?6*minutes:0;
        if(sample.water!==null)sample.water+=amount;
        sample.leaks+=wasted;
        n.litres+=amount;n.wasted+=wasted;
      }
    }
    history.push(sample);
    // Accelerated wear: four running intervals at each reduced speed.
    if(sample.travel>0){
      if(belt.critical&&belt.stageMetres>=160)changeRoller('broken');
      else if(belt.worn&&belt.stageMetres>=300)changeRoller('critical');
      else if(!rollerState()&&belt.metres>=serviceMetres)changeRoller('worn');
    }
  }

  const binding=m=>nodes[m.node]?.id||T('Unbound','Non associato');
  const slot=i=>String(i+1).padStart(2,'0');
  function machine(type,node=-1){
    let number=1;
    const label=types[type][1]+' ';
    while(items.some(m=>title(m)===label+number))number++;
    return {key:++serial,type,node,name:label+number};
  }
  function announce(message){
    notice.textContent=message;
  }
  function record(message,n){
    const row=E('li');
    row.append(E('span','',clock(elapsed())),E('span','',n?.id||'—'),E('span','',message));
    events.unshift(row);
    events.length=Math.min(4,events.length);
    journal.replaceChildren(...events);
  }
  const header=E('div','plant-toolbar'),modes=E('div','plant-modes');
  const edit=button(T('Edit line','Configura'),'',()=>setMode('edit'));
  const watch=button(T('Monitor','Monitoraggio'),'',()=>setMode('live'));
  const reviewTab=button('Report','',()=>setMode('report'));
  const reset=button(T('Reset example','Ripristina esempio'),'plant-reset',()=>initialise());
  modes.append(edit,watch,reviewTab);header.append(modes,reset);
  const notice=E('p','plant-notice');
  notice.setAttribute('role','status');
  const workbench=E('div','plant-workbench');
  const palette=E('div','plant-palette'),capacity=E('span','plant-meter');
  const canvas=E('div','plant-canvas');
  canvas.setAttribute('role','group');
  canvas.setAttribute('aria-label',T('Line layout','Disposizione della linea'));
  const transport=E('div','plant-transport'),counter=E('span','plant-meter');
  const play=button('','',()=>{
    if(timer){stop();return;}
    play.textContent=T('Pause','Pausa');
    box.classList.toggle('cycling',true);
    timer=root.setInterval(()=>{
      if(!box.isConnected||document.hidden){stop();return;}
      advance();
    },1200);
  });
  const step=button('+5 min','',()=>{stop();advance();});
  transport.append(play,step,counter);
  const addButtons=types.map(([icon,name],i)=>{
    const b=button(undefined,'button secondary',()=>insert(i));
    addGlyph(b,['washer','belt'].includes(icon)?(icon==='washer'?'appliance':'factory'):icon);b.append(E('span','','+ '+name));
    b.draggable=true;
    b.addEventListener('dragstart',e=>{
      if(mode!=='edit'||items.length>=limit){e.preventDefault();return;}
      e.dataTransfer.setData('text/plain','component:'+i);
      e.dataTransfer.effectAllowed='copy';
    });
    return b;
  });
  palette.append(...addButtons,capacity);
  const inspector=E('div','plant-inspector'),editor=E('div','plant-fields'),detail=E('div','plant-detail');
  const name=E('input'),select=E('select');
  name.type='text';name.maxLength=26;name.autocomplete='off';
  const field=(label,control)=>{
    const row=E('label','plant-bind',label);row.append(control);return row;
  };
  [T('Unbound','Non associato'),...nodes.map(signalName)].forEach((text,i)=>{
    const opt=E('option','',text);opt.value=String(i-1);select.append(opt);
  });
  name.addEventListener('input',()=>{
    const item=current();
    if(!item||mode!=='edit')return;
    item.name=name.value.trim();
    renderMachines();
  });
  name.addEventListener('change',()=>{
    if(!current())return;
    name.value=title(current());
    announce(title(current())+' · '+binding(current()));
  });
  select.addEventListener('change',()=>{
    const item=current();
    if(!item||mode!=='edit')return;
    const was=binding(item);
    const next=Number(select.value);
    if(next!==-1&&nodes[next]?.type!==item.type)return;
    item.node=next;
    const message=title(item)+' · '+was+' → '+binding(item);
    announce(message);render();
  });
  const remove=button(T('Remove','Rimuovi'),'plant-remove',()=>{
    const m=current(),i=items.indexOf(m);
    items.splice(i,1);
    selected=items[Math.min(i,items.length-1)]?.key;
    announce(T('Removed ','Rimosso ')+title(m)+'.');
    render();
    (current()?.button||addButtons[0]).focus?.();
  });
  editor.append(field(T('Component name','Nome componente'),name),field(T('Linked signal','Segnale associato'),select),remove);
  const loss=button('','',()=>toggleAlarm('lost'));
  const fault=button('','',()=>toggleAlarm('fault'));
  const leak=button('','',()=>toggleAlarm('leak'));
  const wear=button('','',()=>{
    if(!rollerState()){changeRoller('worn');announce(alarmNames.worn);render();return;}
    changeRoller(null);
    announce(T('Roller replaced. Shift distance retained.','Rullo sostituito. Il percorso del turno resta registrato.'));
    render();
  });
  const journal=E('ol','plant-journal'),recent=E('div','plant-recent');
  recent.append(E('h4','',T('Recent events','Ultimi eventi')),journal);
  const device=E('div','plant-device'),heading=E('div','plant-heading');
  const tag=E('span','plant-tag'),deviceTitle=E('h4'),status=E('span','plant-status');
  heading.append(tag,deviceTitle,status);
  const metrics=E('dl','plant-metrics'),scenarios=E('div','plant-scenarios');
  scenarios.append(fault,leak,wear,loss);
  device.append(heading,metrics,scenarios);
  detail.append(device,recent);
  inspector.append(editor,detail);
  function metric(label,value){
    const cell=E('div');
    cell.append(E('dt','',label),E('dd','',value));
    metrics.append(cell);
  }
  function showDevice(m,n){
    tag.textContent=n?.id||'—';
    deviceTitle.textContent=m?title(m):T('Empty line','Linea vuota');
    status.textContent=n===belt&&rollerState()&&!n.lost&&!n.fault?rollerLabel():n?value(n):T('Unbound','Non associato');
    status.setAttribute('data-alert',String(Boolean(n&&(n.fault||n.lost||(n===belt&&rollerState())))));
    metrics.replaceChildren();
    scenarios.hidden=!n;
    if(!n){
      metric(T('Configuration','Configurazione'),T('Link a signal in the editor.','Associa un segnale in Configura.'));
      return;
    }
    if(n===belt){
      metric(T('Speed','Velocità'),n.lost?'—':speed()+' m/min');
      metric(T('Shift travel','Percorso turno'),km(n.shiftMetres));
      metric(T('Lost travel','Metri persi'),n.missed+' m');
    }else if(n.type===3){
      metric(T('Flow','Portata'),n.lost?'—':flow(n)+' L/min');
      metric(T('Water used','Acqua usata'),n.litres+' L');
      metric(T('Leaked water','Acqua dispersa'),n.wasted+' L');
    }else{
      metric(T('State','Stato'),readDevice(n));
      metric([T('Running','In marcia'),T('Presence','Presenza'),T('Open time','Tempo di apertura')][n.type],n.runningMinutes+' min');
      metric(T('Faults this shift','Guasti nel turno'),String(alarms.filter(a=>a.n===n&&a.key==='fault').length));
    }
    fault.disabled=n.lost||Boolean(n.broken);leak.disabled=n.lost;
    fault.textContent=n.fault?T('Clear fault','Risolvi guasto'):T('Simulate fault','Simula guasto');
    loss.textContent=n.lost?T('Restore signal','Ripristina segnale'):T('Lose signal','Interrompi segnale');
    leak.hidden=n.type!==3;
    leak.textContent=n.leak?T('Fix leak','Ripara perdita'):T('Simulate leak','Simula perdita');
    wear.hidden=n!==belt;wear.disabled=belt.lost;
    wear.textContent=rollerState()?T('Replace roller','Sostituisci rullo'):T('Simulate wear','Simula usura');
    for(const [b,active] of [[fault,n.fault],[loss,n.lost],[leak,n.leak],[wear,Boolean(rollerState())]]){
      b.classList.toggle('resolve',active);
    }
  }

  const scope=E('div','plant-scope'),signals=E('div','plant-signals');
  const scopeHead=E('div','plant-toolbar');
  scopeHead.append(E('strong','',T('Line signals','Segnali di linea')),
    E('span','','16 × 5 min'));
  const channels=new Map(nodes.map((n,i)=>{
    const b=button(undefined,'signal-switch',()=>{
      stop();
      if(n.lost)setAlarm(n,'lost',false);
      else if(n.fault)setAlarm(n,'fault',false);
      else if(n.broken){selected=items.find(m=>m.node===i).key;render();announce(T('Replace the roller to restart.','Sostituisci il rullo per ripartire.'));return;}
      else{
        n.on=!n.on;
        record(T('Signal ','Segnale ')+value(n),n);
      }
      const linked=items.filter(m=>m.node===i);
      if(linked.length&&current()?.node!==i)selected=linked[0].key;
      render();
      announce(n.id+' · '+value(n)+' → '+linked.map(title).join(', '));
    });
    const trace=E('span','plant-wave'),state=E('strong'),targets=E('span','plant-targets');
    b.append(E('span','plant-tag',n.id),targets,trace,state);
    return [n,{b,trace,state,targets}];
  }));
  scope.append(scopeHead,signals,E('p','plant-key',T(
    'Tap a row to change the signal. High means ON, low means OFF. A cross marks missing data.',
    'Premi una riga per cambiare stato. Traccia alta per ON, bassa per OFF. Una croce indica un dato mancante.')));
  const summary=E('div','plant-summary');
  const totals=readout(summary,[T('Roller travel','Percorso rullo'),T('Water used','Acqua usata'),T('Active alerts','Avvisi attivi')]);
  const warning=E('p','plant-warning');warning.setAttribute('role','status');
  const report=E('div','plant-report'),charts=E('div','plant-charts');
  const incidentList=E('ol','plant-incidents');
  const reportNote=E('p','demo-disclaimer');
  const leakLitres=a=>a.key==='leak'?(a.litres??(a.n.wasted-a.baseline)):null;
  const pageSize=5;
  let page=0;
  const pages=E('div','plant-pages'),pageLabel=E('span');
  const previous=button(T('Previous','Precedente'),'',()=>renderIncidents(page-1));
  const next=button(T('Next','Successiva'),'',()=>renderIncidents(page+1));
  pageLabel.setAttribute('aria-live','polite');
  pages.append(previous,pageLabel,next);
  const startOver=button(T('New shift','Nuovo turno'),'button secondary',()=>{
    const pending=openAlarms();
    history=[];events=[];alarms=pending;
    faultCountdown=faultInterval;faultCursor=0;
    leakCountdown=firstLeak;leakCursor=0;
    for(const a of pending){a.start=0;a.baseline=0;}
    for(const n of nodes){n.history=[];n.litres=0;n.wasted=0;n.runningMinutes=0;n.sampled=false;}
    belt.shiftMetres=0;belt.missed=0;
    record(T('New shift','Nuovo turno'));
    setMode('live');watch.focus?.();
  });
  const tools=E('div','plant-transport');tools.append(startOver);
  report.append(charts,E('h3','',T('Incident history','Registro anomalie')),incidentList,pages,reportNote,tools);
  function chart(title,amount,rows,points,limit,unit){
    const figure=E('figure','plant-chart');
    figure.append(E('figcaption','',title),E('strong','',amount));
    if(art?.shiftPlot&&points.length)figure.append(art.shiftPlot(points,limit,clock(elapsed()-points.length*minutes),clock(elapsed()),unit));
    for(const [label,val] of rows){
      const row=E('div','plant-stat');
      row.append(E('span','',label),E('strong','',val));figure.append(row);
    }
    charts.append(figure);
  }
  function reportShift(){
    charts.replaceChildren();
    const recent=history.slice(-windowSize);
    const linked=connected();
    const used=washers.filter(n=>n.sampled||linked.has(n));
    const wasted=used.reduce((s,n)=>s+n.wasted,0);
    const gaps=history.filter(h=>h.travel===null||h.water===null).length;
    if(belt.sampled||linked.has(belt))chart(T('Conveyor · N1','Nastro · N1'),km(belt.shiftMetres),[
      [T('Roller odometer','Contachilometri rullo'),km(belt.metres)],
      [T('Lost travel','Metri persi'),belt.missed+' m'],
      [T('Running time','Tempo in marcia'),belt.runningMinutes+' min']
    ],recent.map(h=>h.travel===null?null:[h.travel+h.missed,h.missed]),belt.rate*minutes,'m');
    const label=used.length===1?signalName(used[0]):T('Washers · W1 / W2','Lavatrici · W1 / W2');
    if(used.length)chart(label,water()+' L',[
      ...used.map(n=>[n.id,n.litres+' L']),
      [T('Of which lost to leaks','Di cui dispersi per perdite'),wasted+' L']
    ],recent.map(h=>h.water===null?null:[h.water,h.leaks]),used.reduce((sum,n)=>sum+n.rate+6,0)*minutes,'L');
    charts.hidden=!charts.children.length;
    renderIncidents(0);
    reportNote.textContent=T('Shift duration','Durata turno')+' · '+clock(elapsed())+' (hh:mm). '+
      (charts.hidden?'':T('Bars show the last 16 five-minute intervals. Orange shows lost travel and leaked water.',
        'Le barre mostrano gli ultimi 16 intervalli di 5 minuti. In arancione i metri persi e i litri dispersi.'))+
      (gaps?T(' Partial totals. Missing intervals ',' Totali parziali. Intervalli senza dati ')+gaps+'.':'');
  }
  function renderIncidents(index){
    const total=Math.max(1,Math.ceil(alarms.length/pageSize));
    page=Math.min(total-1,Math.max(0,index));
    pages.hidden=total===1;
    previous.disabled=page===0;next.disabled=page===total-1;
    pageLabel.textContent=T('Page ','Pagina ')+(page+1)+' / '+total;
    const end=alarms.length-page*pageSize;
    incidentList.replaceChildren();
    for(const a of alarms.slice(Math.max(0,end-pageSize),end).reverse()){
      const row=E('li',a.end===null?'open':'');
      const incident=alarmNames[a.key]+(a.key==='leak'?' · '+leakLitres(a)+' L':'');
      row.append(E('span','',a.n.id),E('strong','',incident),
        E('span','',clock(a.start)+' – '+(a.end===null?T('Active','In corso'):clock(a.end))),
        E('span','',((a.end??elapsed())-a.start)+' min'));
      incidentList.append(row);
    }
    if(!alarms.length)incidentList.append(E('li','',T('No incidents recorded.','Nessuna anomalia registrata.')));
  }

  const strip=E('div','plant-strip');
  strip.append(transport,notice);
  workbench.append(canvas,scope);
  box.append(header,summary,warning,strip,palette,workbench,inspector,report);

  function stop(){
    if(timer)root.clearInterval(timer);
    timer=null;
    box.classList.toggle('cycling',false);
    play.textContent=T('Run cycle','Avvia ciclo');
  }
  function initialise(){
    stop();serial=0;
    faultCountdown=faultInterval;faultCursor=0;
    leakCountdown=firstLeak;leakCursor=0;
    items=[];
    for(const id of defaultLine){
      const index=nodes.findIndex(n=>n.id===id);
      items.push(machine(nodes[index].type,index));
    }
    selected=items[0].key;
    history=[];alarms=[];events=[];
    nodes.forEach((n,i)=>Object.assign(n,{on:i===4||i===5||sequence[0][i]==='1',history:[],
      litres:0,wasted:0,runningMinutes:0,sampled:false,fault:false,lost:false,worn:false,leak:false,critical:false,broken:false}));
    belt.metres=0;belt.stageMetres=0;belt.shiftMetres=0;belt.missed=0;
    // A replayable sample shift includes a repaired leak and a stopped roller.
    for(let j=0;j<windowSize;j++){
      if(j===3||j===6)setAlarm(washers[0],'leak',j===3);
      if(j===9||j===11)setAlarm(belt,'fault',j===9);
      advance(false);
    }
    record(T('Line ready','Linea pronta'));
    setMode('edit');
  }
  function setMode(next){
    stop();mode=next;
    const live=mode==='live',review=mode==='report';
    [edit,watch,reviewTab].forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===['edit','live','report'][i])));
    palette.hidden=mode!=='edit';transport.hidden=!live;summary.hidden=mode==='edit';
    const sources=live?[...connected()]:[];
    signals.replaceChildren(...sources.map(n=>channels.get(n).b));
    scope.hidden=!sources.length;
    workbench.classList.toggle('with-signals',!scope.hidden);
    play.disabled=step.disabled=!sources.length;
    lastActive=null;
    workbench.hidden=review;inspector.hidden=review;report.hidden=!review;
    box.classList.toggle('monitor',live);
    announce(review?T('The shift is paused. Review the meters, faults and maintenance history.',
      'Turno in pausa. Consulta i consumi, i guasti e gli interventi sul rullo.'):
      live&&scope.hidden?T('Link a signal in the editor to start monitoring.','Associa un segnale in Configura per avviare il monitoraggio.'):
      live?T('Select a device to simulate a fault. Run the line or advance five minutes at a time.',
        'Seleziona un componente per simulare un’anomalia. Avvia il ciclo o avanza di 5 minuti per volta.'):
      T('Drag machines into place. Select one to change its name or signal.',
        'Trascina le macchine per disporle sulla linea. Selezionane una per cambiare nome o segnale.'));
    render();
  }
  // Start the leak before sampling so the first orange segment is recorded immediately.
  function simulateLeak(){
    const linked=connected();
    if(washers.some(n=>linked.has(n)&&n.leak))return;
    if(leakCountdown>1){leakCountdown--;return;}
    for(let offset=0;offset<washers.length;offset++){
      const index=(leakCursor+offset)%washers.length;
      const n=washers[index];
      if(!linked.has(n)||!signal(n))continue;
      leakCursor=index+1;
      leakCountdown=leakInterval;
      setAlarm(n,'leak',true);
      selected=items.find(m=>nodes[m.node]===n).key;
      announce(signalName(n)+' · '+alarmNames.leak+' · +6 L/min');
      return;
    }
  }
  function simulateBreakdown(){
    const line=[...connected()];
    if(!line.length||line.some(n=>n.fault||n.leak||n.broken))return;
    if(--faultCountdown>0)return;
    for(let offset=0;offset<line.length;offset++){
      const index=(faultCursor+offset)%line.length;
      const n=line[index];
      if(n.lost||(n===belt&&rollerState()))continue;
      faultCursor=index+1;
      faultCountdown=faultInterval;
      setAlarm(n,'fault',true);
      selected=items.find(m=>nodes[m.node]===n).key;
      announce(signalName(n)+' · '+alarmNames.fault);
      return;
    }
  }
  function advance(paint=true){
    const row=sequence[(history.length+1)%sequence.length];
    for(let i=0;i<row.length;i++)nodes[i].on=row[i]==='1';
    if(paint)simulateLeak();
    integrate();
    if(paint){simulateBreakdown();render();}
  }

  function insert(type,at=items.length){
    if(mode!=='edit'||!types[type]||items.length>=limit)return;
    const free=nodes.findIndex((n,i)=>n.type===type&&!items.some(item=>item.node===i));
    const m=machine(type,free);
    items.splice(at,0,m);selected=m.key;
    announce(title(m)+(m.node>=0?' · '+binding(m):T(' added. Choose a signal.',' · Scegli un segnale.')));
    render();
  }
  function move(m,to){
    const from=items.indexOf(m);
    if(mode!=='edit'||from<0||to<0||to>=items.length||from===to)return;
    items.splice(from,1);items.splice(to,0,m);selected=m.key;
    const message=title(m)+' · '+slot(from)+' → '+slot(to)+' · '+(m.node<0?'':T('Same signal ','Segnale invariato '))+binding(m);
    announce(message);render();
    m.button.focus?.();
  }
  canvas.addEventListener('dragover',e=>{if(mode==='edit')e.preventDefault();});
  canvas.addEventListener('drop',e=>{
    if(mode!=='edit')return;
    e.preventDefault();
    const data=e.dataTransfer.getData('text/plain');
    const target=items.findIndex(m=>m.button.contains(e.target));
    if(/^component:[0-4]$/.test(data))insert(Number(data.slice(10)),target<0?items.length:target);
    if(/^machine:\d+$/.test(data))move(items.find(m=>m.key===Number(data.slice(8))),target<0?items.length-1:target);
  });
  function makeButton(m){
    const b=button(undefined,'plant-node',()=>{
      selected=m.key;
      announce(title(m)+' · '+binding(m));
      render();
    });
    b.addEventListener('dragstart',e=>{
      e.dataTransfer.setData('text/plain','machine:'+m.key);e.dataTransfer.effectAllowed='move';
    });
    b.addEventListener('keydown',e=>{
      if(mode!=='edit'||!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      move(m,items.indexOf(m)+(e.key==='ArrowLeft'?-1:1));
    });
    m.position=E('span','machine-id');m.picture=E('span','machine-symbol');
    m.caption=E('strong');m.rate=E('span','plant-rate');m.state=E('span','machine-state');
    b.append(m.position,m.picture,m.caption,m.rate,m.state);
    return b;
  }
  let lastActive;
  function renderMachines(){
    const structureChanged=items.length!==canvas.children.length||items.some((m,i)=>!m.button||canvas.children[i]!==m.button);
    items.forEach((m,i)=>{
      const n=nodes[m.node],active=n&&signal(n)===true;
      if(!m.button)m.button=makeButton(m);
      const b=m.button;
      b.draggable=mode==='edit';
      b.setAttribute('aria-pressed',String(m===current()));
      b.className='plant-node'+(m===current()?' selected':'')+(active?' running':'')+(n&&openAlarms().some(a=>a.n===n)?' lost':'');
      m.position.textContent=slot(i)+'   /   '+(n?.id||'—');
      m.caption.textContent=title(m);
      m.rate.textContent=n?readDevice(n):'—';
      m.state.textContent=!n?T('Unbound','Non associato'):n.lost||n.fault||n.broken?value(n):active?'RUN':'STOP';
      if(n===belt){
        const factor=active?n.rate/speed():1;
        b.style.setProperty('--belt-time',1.6*factor+'s');
        b.style.setProperty('--turn-time',2*factor+'s');
      }
      const diagram=[active,n?.fault,n?.lost,n?.worn,n?.leak,n?.critical,n?.broken].join('/');
      if(m.diagram!==diagram){
        m.diagram=diagram;
        if(art)m.picture.replaceChildren(art.machineFigure(types[m.type][0],active,n));
        else m.picture.textContent=types[m.type][1];
      }
    });
    if(!items.length)canvas.replaceChildren(E('p','plant-empty',T('Add a component in the editor.','Aggiungi un componente in configurazione.')));
    else if(structureChanged)canvas.replaceChildren(...items.map(m=>m.button));
    // Keep a newly selected machine in the local viewport without scrolling the page.
    const active=current()?.button;
    if(active&&(structureChanged||active!==lastActive)){
      const rect=active.getBoundingClientRect?.(),view=canvas.getBoundingClientRect?.();
      if(rect&&view){
        const dx=Math.min(0,rect.left-view.left-7)||Math.max(0,rect.right-view.right+7);
        const dy=Math.min(0,rect.top-view.top-7)||Math.max(0,rect.bottom-view.bottom+7);
        canvas.scrollBy(dx,dy);
      }
    }
    lastActive=active;
  }
  function renderSignals(){
    for(const n of connected()){
      const {b,state,trace,targets}=channels.get(n);
      const names=items.filter(m=>nodes[m.node]===n).map(title);
      state.textContent=value(n);
      targets.textContent=names[0]+(names.length>1?' +'+(names.length-1):'');
      b.title=signalName(n);
      if(names.length>1||names[0]!==n.label)b.title+=' → '+names.join(', ');
      b.setAttribute('aria-pressed',n.lost?'mixed':String(signal(n)));
      b.setAttribute('data-selected',String(nodes[current()?.node]===n));
      b.setAttribute('aria-label',(n.lost||n.fault?T('Restore ','Ripristina '):T('Toggle ','Cambia '))+b.title+' · '+value(n));
      if(art?.nodeTrace){
        const points=[...n.history,signal(n)],stamp=points.join('|');
        if(n.trace!==stamp){trace.replaceChildren(art.nodeTrace(points));n.trace=stamp;}
      }
    }
  }
  function render(){
    const m=current(),full=items.length>=limit,linked=connected();
    const active=openAlarms().filter(a=>mode==='report'||linked.has(a.n));
    totals(km(belt.shiftMetres),water()+' L',String(active.length));
    const message=active.map(a=>a.n.id+' · '+alarmNames[a.key]).join('   /   ');
    warning.hidden=mode==='edit'||!message;
    if(warning.textContent!==message)warning.textContent=message;
    if(mode==='report'){reportShift();return;}
    capacity.textContent=items.length+' / '+limit;
    addButtons.forEach(b=>b.disabled=full);
    counter.textContent=T('Shift ','Turno ')+clock(elapsed());
    renderMachines();
    inspector.hidden=!m;
    editor.hidden=mode!=='edit';detail.hidden=mode!=='live';
    if(mode==='live'){
      renderSignals();
      if(m)showDevice(m,nodes[m.node]);
    }else if(m){
      name.value=title(m);select.value=String(m.node);
      for(const opt of select.children){
        const node=nodes[Number(opt.value)];
        opt.hidden=opt.disabled=Boolean(node&&node.type!==m.type);
      }
    }
  }
  initialise();
}

root.PORTFOLIO_DEMOS = {energy, myca, industry, fpga};
})(typeof window!=='undefined'?window:globalThis);
