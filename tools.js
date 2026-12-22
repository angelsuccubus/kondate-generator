/* ジェネレーターの切り替え（ヘッダーのアイコン）
   新しいジェネレーターを作ったら、下の LIST に1行足して、保存する（GitHubでは、全部のジェネレーターがこの1つを読み込む）。
   ページ側は </body> の前に <script src="../kondate-generator/tools.js" data-cur="idの名前"></script> を1行入れるだけ。 */
(()=>{
const LIST=[
 {id:'kondate',name:'献立',desc:'朝・昼・夜のごはん',dir:'kondate-generator',url:'',
  icon:'<path d="M3 12h18c0 4.500-2.500 7-5 8v1H8v-1c-2.500-1-5-3.500-5-8z" fill="var(--acc)"/><path d="M8.500 9c-1.500-1.500 1-2.500 0-4.500M12.500 9c-1.500-1.500 1-2.500 0-4.500M16.500 9c-1.500-1.500 1-2.500 0-4.500" fill="none" stroke="var(--cy)" stroke-width="1.700" stroke-linecap="round"/>'},
 {id:'bento',name:'お弁当',desc:'キャラに渡すお弁当',dir:'bento-generator',url:'',
  icon:'<rect x="2.500" y="5" width="19" height="14.500" rx="3.500" fill="var(--acc)"/><rect x="5" y="7.500" width="6.500" height="9.500" rx="1.300" fill="#fff"/><circle cx="8.250" cy="12.250" r="1.500" fill="#ff5b6e"/><rect x="13" y="7.500" width="6" height="4" rx="1.200" fill="#ffdf6b"/><rect x="13" y="13" width="6" height="4" rx="1.200" fill="#8fd486"/>'}
];
const cur=document.currentScript&&document.currentScript.dataset.cur,h1=document.querySelector('.top h1');
const hub=/\.github\.io$/.test(location.hostname),link=t=>hub||!t.url?'../'+t.dir+'/':t.url;
/* アクセス計測（GoatCounter）。GitHubで公開したページだけで数える */
if(hub){const g=document.createElement('script');g.async=true;g.dataset.goatcounter='https://angelsuccubusai.goatcounter.com/count';g.src='https://gc.zgo.at/count.js';document.head.append(g)}
if(!h1||LIST.length<2)return;
const css=document.createElement('style');
css.textContent=`.gtop{display:flex;gap:6px;flex:none}
.gtop #thm,.gsw{position:relative;flex:none;width:38px;height:36px;min-height:36px!important;padding:0!important;display:grid;place-items:center;border:1.5px solid rgba(255,255,255,.4)!important;border-radius:3px;background:transparent;color:var(--onband);font-size:17px!important;line-height:1}
.gtop #thm::after,.gsw::after{content:"";position:absolute;inset:-6px -3px}
.gtop svg{display:block;width:22px;height:22px}
.modal.full .gbox{max-width:900px}
.gbox h3{margin:-42px 60px 6px 0;font-size:20px!important}
.gbox>p{margin:0 0 18px;font-size:13px;color:var(--sub)}
.gls{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:12px}
.gls a,.gls div{position:relative;display:grid;justify-items:center;align-content:center;gap:10px;min-height:200px;padding:22px 10px 16px;border:2px solid var(--frame);color:var(--ink);text-decoration:none;text-align:center}
.gls a{box-shadow:4px 4px 0 var(--cy)}
.gls div{background:var(--soft);border-color:var(--acc)}
.gls svg{width:84px;height:84px}
.gls b{display:block;font-size:17px;line-height:1.35}.gls b i{display:block;font-style:normal;font-size:12px}.gls small{display:block;margin-top:4px;font-size:12px;color:var(--sub);line-height:1.45}
.gls em{position:absolute;left:0;top:0;padding:2px 10px;font-style:normal;font-size:11px;font-weight:700;background:var(--acc);color:#fff}`;
document.head.append(css);
const b=document.createElement('button');b.type='button';b.className='gsw';b.setAttribute('aria-label','ほかのジェネレーターに切り替える');
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7.500" height="7.500" rx="2"/><rect x="3" y="13.500" width="7.500" height="7.500" rx="2"/><rect x="13.500" y="13.500" width="7.500" height="7.500" rx="2"/></g><path d="M17.250 11.200c-3-2-4.500-3.600-4.500-5.500 0-1.500 1.100-2.600 2.500-2.600.9 0 1.600.5 2 1.200.4-.7 1.100-1.200 2-1.200 1.400 0 2.500 1.100 2.500 2.600 0 1.900-1.500 3.500-4.500 5.500z" fill="var(--acc)"/></svg>';
const th=document.querySelector('#thm'),w=document.createElement('div');w.className='gtop';
if(th){th.replaceWith(w);w.append(b,th)}else h1.append(b);
const m=document.createElement('div');m.className='modal full';m.hidden=true;
m.innerHTML=`<div class="mbox gbox" role="dialog" aria-modal="true" aria-label="ジェネレーターを切り替える"><button type="button" class="x" aria-label="閉じる"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg></button><h3>ジェネレーター一覧</h3><p>使いたいものをタップしてね</p><div class="gls">${LIST.map(t=>{const i=`<svg viewBox="0 0 24 24" aria-hidden="true">${t.icon}</svg><span><b>${t.name}<i>ジェネレーター</i></b><small>${t.desc}</small></span>`;return t.id===cur?`<div aria-current="page">${i}<em>いまここ</em></div>`:`<a href="${link(t)}"${hub?'':' target="_blank" rel="noopener"'}>${i}</a>`}).join('')}</div></div>`;
document.body.append(m);
const close=()=>{m.hidden=true;document.documentElement.style.overflow='';b.focus({preventScroll:true})};
b.addEventListener('click',()=>{m.hidden=false;document.documentElement.style.overflow='hidden';m.querySelector('.x').focus({preventScroll:true})});
m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.x')||e.target.closest('a'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)close()});
})();
