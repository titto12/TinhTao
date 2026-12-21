(()=>{
const root=document.querySelector('.lh');
if(!root)return;

// Tìm menu và footer chung (kể cả khi common.js chèn vào sau)
function find(sel){
  return [...document.querySelectorAll(sel)].find(el=>el!==document.body&&!el.contains(root)&&!root.contains(el)&&!el.closest('[class*="chat"],[id*="chat"]'));
}
let nav;
function mark(){
  const n=find('[data-lh-nav]')||find('header,nav,[class*="navbar"],[id*="header"],[id*="nav"]');
  const f=find('[data-lh-footer]')||find('footer,[class*="footer"],[id*="footer"]');
  if(n&&n!==nav){
    nav=n;n.classList.add('lh-nav');
    if(!['fixed','sticky','absolute'].includes(getComputedStyle(n).position))n.classList.add('lh-static');
  }
  if(f)f.classList.add('lh-foot');
}
new MutationObserver(mark).observe(document.body,{childList:true,subtree:true});
mark();

// Đưa chuột (hoặc chạm) lên mép trên để hiện menu
function peek(e){
  const open=document.body.classList.contains('lh-peek');
  const y=e.touches?e.touches[0].clientY:e.clientY;
  const over=nav&&nav.contains(e.target);
  document.body.classList.toggle('lh-peek',y<30||(open&&over));
}
document.addEventListener('mousemove',peek);
document.addEventListener('touchstart',peek,{passive:true});
window.addEventListener('scroll',()=>document.body.classList.remove('lh-peek'),{passive:true});

// Gắn đèn báo vào góc khung giới thiệu
const siren=root.querySelector('.siren'),box=root.querySelector('.team-box');
if(siren&&box)box.appendChild(siren);

function show(id){
  root.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===id));
  document.body.classList.toggle('lh-sub',id!=='lh-home');
  document.body.classList.remove('lh-peek');
  mark();
  window.scrollTo(0,0);
}
root.addEventListener('click',e=>{
  const t=e.target.closest('[data-go]');
  if(t){e.preventDefault();show(t.dataset.go)}
});

root.querySelectorAll('.chips').forEach(g=>{
  g.addEventListener('click',e=>{
    const c=e.target.closest('.chip');if(!c)return;
    g.querySelectorAll('.chip').forEach(x=>x.classList.remove('sel'));
    c.classList.add('sel');
    if(g.id==='senderChips')
      document.getElementById('contactFields').classList.toggle('show',c.id==='contactBtn');
  });
});

const file=document.getElementById('file'),dropText=document.getElementById('dropText'),drop=document.getElementById('drop');
const dropDefault=dropText.textContent;
file.addEventListener('change',()=>{dropText.textContent=file.files.length?file.files.length+' tệp đã chọn':dropDefault});
['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over')}));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over')}));
drop.addEventListener('drop',e=>{file.files=e.dataTransfer.files;file.dispatchEvent(new Event('change'))});

document.getElementById('reportForm').addEventListener('submit',e=>{
  e.preventDefault();
  e.target.reset();
  root.querySelectorAll('.chip.sel').forEach(c=>c.classList.remove('sel'));
  document.getElementById('contactFields').classList.remove('show');
  dropText.textContent=dropDefault;
  show('lh-home');
});
})();
