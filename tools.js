/* ジェネレーターの切り替え（ヘッダーのアイコン）
   新しいジェネレーターを作ったら、下の LIST に1行足して、保存する（GitHubでは、全部のジェネレーターがこの1つを読み込む）。
   ページ側は </body> の前に <script src="../kondate-generator/tools.js" data-cur="idの名前"></script> を1行入れるだけ。 */
(()=>{
const LIST=[
 {id:'kondate',name:'献立',desc:'朝・昼・夜のごはん',dir:'kondate-generator',url:'',
  icon:'<path d="M3 12h18c0 4.500-2.500 7-5 8v1H8v-1c-2.500-1-5-3.500-5-8z" fill="var(--acc)"/><path d="M8.500 9c-1.500-1.500 1-2.500 0-4.500M12.500 9c-1.500-1.500 1-2.500 0-4.500M16.500 9c-1.500-1.500 1-2.500 0-4.500" fill="none" stroke="var(--cy)" stroke-width="1.700" stroke-linecap="round"/>'},
 {id:'bento',name:'お弁当',desc:'キャラに渡すお弁当',dir:'bento-generator',url:'',
  icon:'<rect x="2.500" y="5" width="19" height="14.500" rx="3.500" fill="var(--acc)"/><rect x="5" y="7.500" width="6.500" height="9.500" rx="1.300" fill="#fff"/><circle cx="8.250" cy="12.250" r="1.500" fill="#ff5b6e"/><rect x="13" y="7.500" width="6" height="4" rx="1.200" fill="#ffdf6b"/><rect x="13" y="13" width="6" height="4" rx="1.200" fill="#8fd486"/>'},
 {id:'shitagi',name:'<svg viewBox="0 0 24 24" aria-hidden="true" style="display:inline-block;width:1.25em;height:1.25em;vertical-align:-.28em;margin-right:.22em"><circle cx="13" cy="13" r="10.500" fill="var(--cy)"/><circle cx="11" cy="11" r="10.500" fill="var(--acc)"/><path d="M17.04 9.56Q17.41 11.97 17.6 13.95Q17.62 14.27 17.43 14.53Q17.23 14.79 16.9 14.85L16.6 14.89Q16.47 14.91 16.47 15.02Q16.41 15.64 16.29 16.01Q16.18 16.39 16.02 16.62Q15.87 16.85 15.51 16.95Q15.16 17.05 14.82 17.08Q14.47 17.11 13.79 17.11Q12.08 17.11 11.52 16.93Q10.97 16.75 10.85 16.04Q10.82 15.94 10.74 15.99Q10.18 16.43 9.79 16.69Q9.51 16.86 9.19 16.81Q8.86 16.77 8.65 16.51L8.2 15.94Q8.01 15.7 8.06 15.4Q8.11 15.1 8.37 14.94Q9.1 14.45 9.21 14.37Q9.24 14.34 9.23 14.31Q9.23 14.27 9.2 14.26L8.99 14.2Q8.74 14.12 8.58 13.9Q8.42 13.67 8.42 13.4Q8.42 13.3 8.31 13.22Q8.19 13.13 8.14 13L7.97 12.64Q7.96 12.61 7.94 12.61Q7.92 12.61 7.92 12.64V16.47Q7.92 16.78 7.69 17.01Q7.45 17.24 7.14 17.24H6.51Q6.2 17.24 5.97 17.01Q5.74 16.78 5.74 16.47V14.26Q5.74 14.25 5.72 14.25Q5.7 14.25 5.7 14.26Q5.6 14.57 5.42 14.98Q5.33 15.2 5.1 15.19Q4.88 15.17 4.8 14.95L4.5 14.15Q4.25 13.45 4.63 12.76Q5.35 11.44 5.7 10.2Q5.72 10.09 5.61 10.09H5.35Q5.04 10.09 4.81 9.86Q4.58 9.62 4.58 9.31V8.82Q4.58 8.51 4.81 8.27Q5.04 8.04 5.35 8.04H5.63Q5.74 8.04 5.74 7.92V7.27Q5.74 7.17 5.63 7.17Q5.3 7.2 5.05 6.99Q4.8 6.79 4.77 6.46L4.73 6.08Q4.7 5.77 4.9 5.52Q5.1 5.28 5.41 5.25Q6.83 5.1 8.07 4.78Q8.38 4.7 8.67 4.85Q8.97 5 9.06 5.3L9.16 5.6Q9.27 5.92 9.13 6.22Q8.99 6.52 8.69 6.61Q8.44 6.69 8.03 6.79Q7.92 6.82 7.92 6.92V7.92Q7.92 8.04 8.04 8.04H8.57Q8.89 8.04 9.12 8.27Q9.35 8.51 9.35 8.82V9.04Q9.35 9.15 9.46 9.09Q9.64 9.01 9.84 9.05L10.67 9.17Q10.71 9.19 10.75 9.15Q10.79 9.12 10.79 9.08V8.27Q10.79 7.96 11.02 7.73Q11.24 7.5 11.56 7.5H12.35Q12.36 7.48 12.35 7.46Q11.35 7.07 10.64 6.87Q10.34 6.79 10.21 6.52Q10.09 6.24 10.21 5.97L10.47 5.34Q10.6 5.03 10.9 4.88Q11.2 4.73 11.53 4.81Q12.58 5.07 13.68 5.49Q13.98 5.6 14.1 5.91Q14.22 6.22 14.08 6.5L13.53 7.67Q13.43 7.91 13.21 7.81Q13.18 7.81 13.18 7.82V9.66Q13.18 9.69 13.2 9.69Q13.22 9.69 13.23 9.68Q14.04 8.18 14.71 6.05Q14.8 5.75 15.09 5.62Q15.37 5.49 15.66 5.6L16.26 5.85Q16.57 5.97 16.72 6.27Q16.86 6.57 16.77 6.87Q16.51 7.66 16.02 8.89Q16 8.92 16.03 8.95Q16.06 8.98 16.08 8.97L16.17 8.96Q16.47 8.89 16.72 9.07Q16.98 9.24 17.04 9.56ZM8.19 10.18Q8.57 10.81 8.75 11.11Q8.76 11.14 8.8 11.13Q8.83 11.12 8.83 11.1Q8.83 11.06 8.95 10.09Q8.95 10.01 8.86 10.03Q8.75 10.09 8.57 10.09H8.26Q8.22 10.09 8.2 10.12Q8.18 10.16 8.19 10.18ZM10.79 12.91V10.02H10.78Q10.62 11.72 10.28 13.41Q10.26 13.44 10.29 13.46Q10.32 13.48 10.34 13.45Q10.47 13.35 10.71 13.1Q10.79 13.02 10.79 12.91ZM15.1 12.47Q15.14 12.49 15.18 12.45Q15.21 12.42 15.2 12.38Q15.12 11.64 15.03 11.08Q15.03 11.06 15 11.06Q14.97 11.06 14.95 11.08Q14.17 12.47 13.26 13.56Q13.18 13.65 13.18 13.78V14.59Q13.18 14.89 13.25 14.94Q13.32 15 13.66 15Q13.9 15 14 14.97Q14.09 14.94 14.18 14.74Q14.27 14.55 14.29 14.2Q14.31 13.86 14.32 13.11Q14.34 12.81 14.57 12.62Q14.8 12.42 15.1 12.47Z" fill="#fff"/></svg>下着',desc:'18歳以上専用',dir:'shitagi-generator',url:'',
  icon:'<path d="M2.500 6.500C8 8.500 16 8.500 21.500 6.500L22 11C17 12 14.500 15 14 19.500C12.800 20.300 11.200 20.300 10 19.500C9.500 15 7 12 2 11Z" fill="var(--acc)"/><path d="M12 9.300C10.500 7 8 7.200 8 9.200S10.500 11.500 12 9.300C13.500 7 16 7.200 16 9.200S13.500 11.500 12 9.300Z" fill="var(--cy)"/>'},
 {id:'odekake',name:'おでかけ',desc:'お祭りや水族館のチラシ',dir:'odekake-generator',url:'',
  icon:'<path d="M4 3.500L17 2l2 15.500L6 19.500Z" fill="var(--acc)"/><path d="M6.500 6.200l8.300-1M6.900 9.200l4.500-.5" stroke="#fff" stroke-width="1.700" stroke-linecap="round" fill="none"/><path d="M16.500 22c-3.200-3.600-4.600-5.600-4.600-7.700a4.600 4.600 0 0 1 9.200 0c0 2.100-1.400 4.100-4.600 7.700z" fill="var(--cy)"/><circle cx="16.500" cy="14.300" r="1.700" fill="#fff"/>'},
 {id:'madori',name:'間取り',desc:'一軒家から廃墟まで',dir:'madori-generator',url:'',
  icon:'<rect x="2.500" y="2.500" width="19" height="19" rx="3" fill="var(--acc)"/><path d="M5.500 5.500h6v5.500h-6zM5.500 13.500h6v5h-6z" fill="#fff"/><path d="M14 5.500h4.500v7H14z" fill="var(--cy)"/><path d="M14 18.500v-3.500h4.500v3.500z" fill="#fff"/>'},
 {id:'omikuji',name:'おみくじ',desc:'恋みくじや呪いみくじも',dir:'omikuji-generator',url:'',
  icon:'<rect x="6.500" y="2" width="11" height="20" rx="1" fill="var(--acc)"/><rect x="9" y="4.500" width="6" height="5" fill="#fff"/><path d="M10 12.500v6M14 12.500v6" stroke="#fff" stroke-width="1.700" stroke-linecap="round"/><path d="M3.500 13.500l17-3.500v3.500l-17 3.500z" fill="var(--cy)"/>'},
 {id:'fuko',name:'不幸の手紙',desc:'渡さないと不幸になる',dir:'fuko-generator',url:'',
  icon:'<rect x="2" y="5" width="20" height="14.500" rx="1.500" fill="var(--acc)"/><path d="M3 6.500l9 7 9-7" fill="none" stroke="#fff" stroke-width="1.700" stroke-linejoin="round"/><circle cx="12" cy="14" r="3" fill="var(--cy)"/>'}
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
.gls{display:grid;gap:9px;max-width:560px}
.gbox .gls{grid-template-columns:minmax(0,1fr)!important}
.gls a,.gls div{position:relative;display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;gap:12px;min-height:62px;padding:8px 14px 8px 12px;border:2px solid var(--frame);color:var(--ink);text-decoration:none;text-align:left}
.gls a{box-shadow:3px 3px 0 var(--cy)}
.gls a::after{content:"";width:9px;height:9px;margin-right:3px;border-right:2.5px solid var(--acc);border-top:2.5px solid var(--acc);transform:rotate(45deg)}
.gls div{background:var(--soft);border-color:var(--acc)}
.gls>*>svg{width:40px;height:40px}
.gls b{display:block;font-size:16px;line-height:1.35}.gls b i{font-style:normal;font-size:11.5px;margin-left:2px;display:inline-block}.gls small{display:block;margin-top:1px;font-size:12px;color:var(--sub);line-height:1.4}
.gls em{padding:3px 9px;font-style:normal;font-size:11px;font-weight:700;background:var(--acc);color:#fff;white-space:nowrap}`;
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
