/* The pattern catalogue and site navigation. Exposes window.CATALOG.
 * Each page has <body data-page="slug">, a static <nav class="top" id="top"> holding the home link,
 * and optionally <nav class="pager" id="pager"></nav>. This script fills in the grouped menus and pager.
 * Add a pattern here and it appears in every page's navigation.
 */
(()=>{
const GROUPS=[
  {slug:'creational',name:'Creational',blurb:'How objects get created',items:[
    ['abstract-factory','Abstract Factory','Create families of related objects without naming their concrete classes.'],
    ['builder','Builder','Build a complex object step by step; the same steps can make different results.'],
    ['factory-method','Factory Method','Let subclasses decide which class to create through an overridable method.'],
    ['prototype','Prototype','Make new objects by copying an existing one.'],
    ['singleton','Singleton','Make sure a class has one instance with one global access point.']]},
  {slug:'structural',name:'Structural',blurb:'How classes and objects are composed',items:[
    ['adapter','Adapter','Make an incompatible interface fit the one a client expects.'],
    ['bridge','Bridge','Split an abstraction from its implementation so both can vary.'],
    ['composite','Composite','Treat single objects and whole trees of them the same way.'],
    ['decorator','Decorator','Wrap an object to add behaviour at runtime, without subclassing.'],
    ['facade','Facade','Put one simple interface in front of a complicated subsystem.'],
    ['flyweight','Flyweight','Share the common state of many small objects to save memory.'],
    ['proxy','Proxy','Stand in for another object to control access to it.']]},
  {slug:'behavioral',name:'Behavioral',blurb:'How objects communicate and share work',items:[
    ['chain-of-responsibility','Chain of Responsibility','Pass a request along handlers until one deals with it.'],
    ['command','Command','Turn a request into an object you can queue, log and undo.'],
    ['interpreter','Interpreter','Represent a small language as classes and evaluate it.'],
    ['iterator','Iterator','Walk a collection without exposing how it is stored.'],
    ['mediator','Mediator','Move how objects interact into one coordinator.'],
    ['memento','Memento','Save and restore an object\'s state without breaking encapsulation.'],
    ['observer','Observer','Notify every dependent automatically when an object changes.'],
    ['state','State','Change an object\'s behaviour when its internal state changes.'],
    ['strategy','Strategy','Make a family of algorithms interchangeable.'],
    ['template-method','Template Method','Fix an algorithm\'s skeleton; let subclasses fill in steps.'],
    ['visitor','Visitor','Add operations to a class hierarchy without changing it.']]}
];
const flat=GROUPS.flatMap(g=>g.items.map(([slug,name,intent])=>({slug,name,intent,group:g})));
const bySlug=Object.fromEntries(flat.map(p=>[p.slug,p]));

const me=document.currentScript;
const ROOT=new URL('../',me.src).href;          // site root, wherever it is hosted
const url=slug=>ROOT+slug+'/';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

window.CATALOG={GROUPS,flat,bySlug,ROOT,url};

function render(){
  const page=document.body.dataset.page||'';
  const cur=bySlug[page];
  const curGroup=cur?cur.group.slug:GROUPS.some(g=>g.slug===page)?page:'';

  const top=document.getElementById('top');
  if(top&&!top.querySelector('.groups')){
    const groups=document.createElement('div');
    groups.className='groups';
    groups.innerHTML=GROUPS.map(g=>`<details class="${g.slug===curGroup?'cur':''}"><summary>${g.name}</summary><div class="menu">${
      g.items.map(([s,n,i])=>`<a href="${url(s)}"${s===page?' aria-current="page"':''}>${esc(n)}<span>${esc(i)}</span></a>`).join('')
    }<a class="cmp" href="${url(g.slug)}"${g.slug===page?' aria-current="page"':''}>Compare all ${g.name.toLowerCase()} patterns</a></div></details>`).join('');
    top.appendChild(groups);
    const all=[...groups.querySelectorAll('details')];
    all.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)all.forEach(o=>{if(o!==d)o.open=false})}));
    document.addEventListener('click',e=>{if(!e.target.closest('nav.top details'))all.forEach(d=>d.open=false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=all.find(d=>d.open);if(o){o.open=false;o.querySelector('summary').focus()}}});
  }

  const pager=document.getElementById('pager');
  if(pager&&cur){
    const i=flat.indexOf(cur),prev=flat[i-1],next=flat[i+1];
    pager.innerHTML=
      (prev?`<a class="prev" href="${url(prev.slug)}"><span>Previous</span>${esc(prev.name)}</a>`:'')+
      (next?`<a class="next" href="${url(next.slug)}"><span>Next</span>${esc(next.name)}</a>`:'')+
      `<a class="up" href="${url(cur.group.slug)}"><span>Overview</span>All ${cur.group.name.toLowerCase()} patterns compared</a>`;
  }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();
