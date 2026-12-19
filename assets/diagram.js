/* Shared diagram engine and page helpers. Exposes window.DP.
 *
 *   const d = new DP.Diagram(svgElement, logListElement?);
 *   d.node(id, {x, y, w?, h?, label, sub?, hub?, cls?})  // box centred on x,y; sub = second line
 *   d.edge(fromId, toId, {arrow:'end'|'both'|'none', dash?, label?})
 *   d.send(fromId, toId, label?)  -> Promise   // animates a red packet along the edge
 *   d.flash(id)                                  // briefly outlines a node in red
 *   d.sub(id, text)                              // change a node's second line
 *   d.cls(id, className, on)                     // toggle a class on a node (e.g. 'acc', 'ghost')
 *   d.run(async () => {...})                     // queue animations so they never overlap
 *   d.log(text)                                  // newest-first message log (keeps 5)
 *   d.clear()                                    // remove all nodes, edges and packets
 * Helpers: DP.$(sel), DP.mk(tag, attrs, parent), DP.bars(el, rows, max), DP.seg(buttons, active), DP.sleep(ms)
 */
(()=>{
const NS='http://www.w3.org/2000/svg';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
const mk=(tag,at,par)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e};
const sleep=ms=>new Promise(r=>setTimeout(r,RM?0:ms));

class Diagram{
  constructor(svg,log){
    this.svg=svg;this.logEl=log||null;this.q=Promise.resolve();this.nodes={};this.edges={};this.tm={};
    const d=mk('defs',{},svg);
    const m=mk('marker',{id:svg.id+'-ar',viewBox:'0 0 10 10',refX:'9',refY:'5',markerWidth:'7',markerHeight:'7',orient:'auto-start-reverse'},d);
    mk('path',{d:'M0 0L10 5L0 10z',class:'ah'},m);
    this.gE=mk('g',{},svg);this.gN=mk('g',{},svg);this.gP=mk('g',{},svg);
  }
  clear(){for(const g of [this.gE,this.gN,this.gP])g.replaceChildren();this.nodes={};this.edges={}}
  node(id,o){
    const w=o.w||110,h=o.h||(o.sub!=null?50:36);
    const g=mk('g',{class:'nd'+(o.hub?' hub':'')+(o.cls?' '+o.cls:'')},this.gN);
    mk('rect',{x:o.x-w/2,y:o.y-h/2,width:w,height:h,rx:'7'},g);
    const t=mk('text',{x:o.x,y:o.sub!=null?o.y-3:o.y+5,'text-anchor':'middle',class:'nl'},g);
    t.textContent=o.label;
    let s=null;
    if(o.sub!=null){s=mk('text',{x:o.x,y:o.y+16,'text-anchor':'middle',class:'ns'},g);s.textContent=o.sub}
    this.nodes[id]={x:o.x,y:o.y,w,h,g,s,t};
    return g;
  }
  sub(id,t){const n=this.nodes[id];if(n&&n.s)n.s.textContent=t}
  label(id,t){const n=this.nodes[id];if(n)n.t.textContent=t}
  cls(id,c,on){const n=this.nodes[id];if(n)n.g.classList.toggle(c,on)}
  pt(a,b){
    const dx=b.x-a.x,dy=b.y-a.y;
    const t=Math.min((a.w/2+4)/Math.abs(dx||1e-9),(a.h/2+4)/Math.abs(dy||1e-9));
    return {x:a.x+dx*t,y:a.y+dy*t};
  }
  edge(a,b,o={}){
    const A=this.nodes[a],B=this.nodes[b],p=this.pt(A,B),q=this.pt(B,A);
    const l=mk('line',{x1:p.x,y1:p.y,x2:q.x,y2:q.y,class:'ed'+(o.dash?' dash':'')},this.gE);
    const ar=`url(#${this.svg.id}-ar)`,k=o.arrow||'end';
    if(k==='end'||k==='both')l.setAttribute('marker-end',ar);
    if(k==='both')l.setAttribute('marker-start',ar);
    if(o.label){const t=mk('text',{x:(p.x+q.x)/2,y:(p.y+q.y)/2+4,'text-anchor':'middle',class:'el'},this.gE);t.textContent=o.label}
    this.edges[a+'>'+b]=l;
    return l;
  }
  edgeOf(a,b){return this.edges[a+'>'+b]||this.edges[b+'>'+a]}
  flash(id){
    const n=this.nodes[id];if(!n)return;
    n.g.classList.add('hit');clearTimeout(this.tm[id]);
    this.tm[id]=setTimeout(()=>n.g.classList.remove('hit'),850);
  }
  send(a,b,label){
    return new Promise(res=>{
      const A=this.nodes[a],B=this.nodes[b];
      if(!A||!B)return res();
      const l=this.edgeOf(a,b);
      if(l)l.classList.add('on');
      const p=this.pt(A,B),q=this.pt(B,A);
      const g=mk('g',{class:'pk'},this.gP);
      mk('circle',{r:'7'},g);
      if(label){const t=mk('text',{y:'-13','text-anchor':'middle'},g);t.textContent=label}
      const dur=RM?0:700,t0=performance.now();
      const step=now=>{
        const k=dur?Math.min(1,(now-t0)/dur):1;
        const e=k<.5?2*k*k:1-((2-2*k)**2)/2;
        g.setAttribute('transform',`translate(${p.x+(q.x-p.x)*e} ${p.y+(q.y-p.y)*e})`);
        if(k<1)requestAnimationFrame(step);
        else{g.remove();if(l)l.classList.remove('on');this.flash(b);res()}
      };
      requestAnimationFrame(step);
    });
  }
  run(fn){this.q=this.q.then(fn).catch(e=>console.error(e));return this.q}
  log(msg){
    if(!this.logEl)return;
    const li=document.createElement('li');li.textContent=msg;
    this.logEl.prepend(li);
    while(this.logEl.children.length>5)this.logEl.lastElementChild.remove();
  }
}

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bars=(el,rows,max)=>{
  el.innerHTML=rows.map(r=>`<div class="bar${r.on?' on':''}"><span>${esc(r.label)}</span><b>${esc(r.val)}</b><i style="width:${Math.max(3,100*(+r.val)/max)}%"></i></div>`).join('');
};
const seg=(btns,on)=>btns.forEach(b=>b.setAttribute('aria-pressed',String(b===on)));

/* Code tabs and Copy buttons, wired for every .code block on the page */
document.addEventListener('click',async e=>{
  const tab=e.target.closest('.code [role=tab]');
  if(tab){
    for(const x of tab.closest('.code').querySelectorAll('[role=tab]')){
      const on=x===tab;x.setAttribute('aria-selected',String(on));
      document.getElementById(x.getAttribute('aria-controls')).hidden=!on;
    }
    return;
  }
  const b=e.target.closest('.cp');if(!b)return;
  const pre=b.closest('.code').querySelector('pre:not([hidden])');
  try{await navigator.clipboard.writeText(pre.textContent);b.textContent='Copied'}
  catch(err){b.textContent='Copy failed'}
  setTimeout(()=>{b.textContent='Copy'},1500);
});

/* Label cells of .stack tables so they read as cards on phones */
const label=()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while((p=p.previousElementSibling))i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',label);else label();

window.DP={$,mk,sleep,esc,Diagram,bars,seg,RM};
})();
