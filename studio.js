(function(root){
'use strict';
const NS='http://www.w3.org/2000/svg';
const element=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const svgEl=(tag,attrs)=>{const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));return n;};
const TAU=Math.PI*2;
function harmonicPoint(theta,band,{lobes,amplitude,phase,twist}){
  const u=band/25, base=42+u*132;
  const a=amplitude*(.55+.45*u);
  const r=base*(1+a*Math.cos(lobes*theta+phase+twist*u)+.07*Math.sin((lobes-1)*theta-phase));
  return [240+r*Math.cos(theta),205+r*Math.sin(theta)];
}
function mount(host,lang){
 const it=lang==='it',T=(a,b)=>it?b:a;
 const state=host.__studioState||{lobes:5,amplitude:.31,phase:.45,twist:2.1,mode:'harmonic'};
 host.__studioState=state;
 host.replaceChildren();
 const top=element('div','instrument-top');top.append(element('span','index',T('FIG. 01 / PARAMETRIC STUDY','FIG. 01 / STUDIO PARAMETRICO')),element('span','instrument-status',T('● LIVE MODEL','● MODELLO ATTIVO')));
 const svg=svgEl('svg',{viewBox:'0 0 480 410',role:'img','aria-label':T('Parametric contour model','Modello di curve parametriche')});
 const guide=svgEl('g',{class:'instrument-guide'});guide.append(svgEl('circle',{cx:240,cy:205,r:180}),svgEl('circle',{cx:240,cy:205,r:90}),svgEl('path',{d:'M24 205H456M240 9V401'}));svg.append(guide);
 const traces=svgEl('g',{});svg.append(traces,svgEl('circle',{cx:240,cy:205,r:4,fill:'#CE4C29'}));
 const tabs=element('div','instrument-tabs'), controls=element('div','instrument-controls'), eq=element('p','instrument-equation'), note=element('p','instrument-note');
 const labelText={harmonic:T('Harmonic','Armonico'),wave:T('Interference','Interferenza')};
 const buttons={};for(const mode of ['harmonic','wave']){const b=element('button','instrument-tab',labelText[mode]);b.type='button';b.addEventListener('click',()=>{state.mode=mode;render();});tabs.append(b);buttons[mode]=b;}
 const sliders={};
 function slider(k,label,min,max,step){const row=element('label','instrument-slider'), name=element('span','',label), output=element('output'),input=element('input');input.type='range';input.min=min;input.max=max;input.step=step;input.value=state[k];row.append(name,output,input);controls.append(row);sliders[k]={input,output};input.addEventListener('input',()=>{state[k]=Number(input.value);render();});}
 slider('lobes',T('Harmonic order','Ordine armonico'),2,9,1);
 slider('amplitude',T('Amplitude','Ampiezza'),0,.42,.01);
 slider('phase',T('Phase / rad','Fase / rad'),0,6.28,.01);
 slider('twist',T('Layer twist','Torsione'),0,6.28,.01);
 const reset=element('button','instrument-reset',T('Reset parameters ↺','Ripristina parametri ↺'));reset.type='button';reset.addEventListener('click',()=>{Object.assign(state,{lobes:5,amplitude:.31,phase:.45,twist:2.1,mode:'harmonic'});for(const [k,s] of Object.entries(sliders))s.input.value=state[k];render();});
 host.append(top,svg,tabs,controls,eq,note,reset);
 function render(){
  const paths=[];for(let band=0;band<26;band++){
   let d='';for(let j=0;j<=240;j++){const theta=j/240*TAU;let point;if(state.mode==='harmonic'){point=harmonicPoint(theta,band,state);}else{const u=band/25,base=35+u*145,r=base*(1+state.amplitude*(Math.sin(state.lobes*theta+state.phase)+Math.sin((state.lobes+1)*theta-state.twist*u))*.5);point=[240+r*Math.cos(theta),205+r*Math.sin(theta)];}d+=(j===0?'M':'L')+point.map(x=>x.toFixed(2)).join(' ');}paths.push(svgEl('path',{d:d+'Z',fill:'none',stroke:band===8||band===19?'#CE4C29':'#242422','stroke-width':band===8||band===19?1.35:.68,opacity:band===8||band===19?1:.76}));}
  traces.replaceChildren(...paths);
  for(const [k,s] of Object.entries(sliders))s.output.textContent=k==='lobes'?String(state[k]):state[k].toFixed(2);
  for(const [m,b] of Object.entries(buttons))b.setAttribute('aria-pressed',String(state.mode===m));
  eq.textContent=state.mode==='harmonic'?'r(θ, u) = R(u) · [1 + A(u) cos(nθ + φ + τu) + 0.07 sin((n−1)θ−φ)]':'r(θ, u) = R(u) · [1 + A/2 · (sin(nθ+φ) + sin((n+1)θ−τu))]';
  note.textContent=state.mode==='harmonic'?T('Change the harmonic order to alter rotational structure; amplitude controls radial deformation, while phase and layer twist change the contour alignment.','Modifica l’ordine armonico per cambiare la struttura rotazionale; l’ampiezza controlla la deformazione radiale, fase e torsione l’allineamento delle curve.'):T('Two spatial harmonics interfere; vary their order, amplitude and phase offsets to compare the resulting contours.','Due armoniche spaziali interferiscono: varia ordine, ampiezza e sfasamenti per confrontare le curve risultanti.');
 }
 render();
}
root.PORTFOLIO_STUDIO={mount,harmonicPoint};
})(typeof window!=='undefined'?window:globalThis);
