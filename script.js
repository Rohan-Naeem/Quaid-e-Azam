(function(){
"use strict";
/* Intro: first visit per session only */
var intro=document.getElementById('intro');
function endIntro(){ if(!intro) return; intro.classList.add('hide'); try{sessionStorage.setItem('quaidIntro','1');}catch(e){} setTimeout(function(){intro.remove();},700); }
if(intro){
  var seen=false; try{seen=sessionStorage.getItem('quaidIntro')==='1';}catch(e){}
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(seen||reduced){ intro.remove(); }
  else{
    var bar=document.getElementById('introBar'), p=0;
    var t=setInterval(function(){ p+=4; if(bar)bar.style.width=Math.min(p,100)+'%'; if(p>=100){clearInterval(t); endIntro();} },100); /* ~2.5s */
    var sk=document.getElementById('skipIntro'); if(sk)sk.addEventListener('click',function(){clearInterval(t);endIntro();});
    setTimeout(function(){clearInterval(t);endIntro();},4000); /* never blocks */
  }
}
/* Mobile menu */
var mb=document.getElementById('menuBtn'), nav=document.getElementById('mainNav');
if(mb&&nav){ mb.addEventListener('click',function(){ var open=nav.classList.toggle('open'); mb.setAttribute('aria-expanded',open?'true':'false'); }); }
/* Image fallback: clean placeholder, layout never breaks */
document.querySelectorAll('img[data-fallback]').forEach(function(img){
  img.addEventListener('error',function(){
    var d=document.createElement('div'); d.className='placeholder'; d.setAttribute('role','img'); d.setAttribute('aria-label',img.alt);
    d.innerHTML='<strong>Authentic photograph</strong><span>'+img.alt+'</span><span class="src">Image could not be loaded from its source. See caption for attribution.</span>';
    img.replaceWith(d);
  });
});
/* Language switch: UI/nav/headings; long articles stay English (noted on page) */
var urdu={Home:'ہوم',Biography:'سوانح حیات',Timeline:'ٹائم لائن',Speeches:'تقاریر',Quotes:'اقوال',Vision:'پاکستان کا تصور',Gallery:'گیلری',Documents:'دستاویزات',Legacy:'ورثہ',Sources:'ذرائع',Search:'تلاش'};
function applyLang(lang){
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    if(!el.dataset.en) el.dataset.en=el.textContent;
    el.textContent = (lang==='ur' && urdu[el.dataset.i18n]) ? urdu[el.dataset.i18n] : el.dataset.en;
  });
  document.documentElement.lang = lang==='ur' ? 'ur' : 'en';
  var note=document.getElementById('langNote'); if(note) note.hidden = lang!=='ur';
  var btn=document.getElementById('langBtn'); if(btn) btn.textContent = lang==='ur' ? 'English' : 'اردو';
  try{localStorage.setItem('quaidLang',lang);}catch(e){}
}
var langBtn=document.getElementById('langBtn'), cur='en';
try{cur=localStorage.getItem('quaidLang')||'en';}catch(e){}
applyLang(cur);
if(langBtn) langBtn.addEventListener('click',function(){ cur=(cur==='ur'?'en':'ur'); applyLang(cur); });
/* Search index: pages, sections, quotes, timeline events, documents */
var INDEX=[
{t:'Home — Muhammad Ali Jinnah',d:'Introduction, journey cards, milestones, speeches, quotes and gallery preview.',u:'index.html',k:'home founder pakistan quaid introduction'},
{t:'Biography',d:'Birth, family, education, legal career, politics, Pakistan Movement, final years.',u:'biography.html',k:'biography life born karachi 1876 education barrister'},
{t:'Early Life & Family',d:'Born in Karachi, son of Jinnahbhai Poonja and Mithibai.',u:'biography.html#early-life',k:'early life family father poonja karachi childhood'},
{t:'Education — Lincoln\u2019s Inn',d:'Sind Madrasat al-Islam, Christian Missionary Society High School, called to the bar 1895.',u:'biography.html#education',k:'education lincoln inn london bar 1895 school matriculation'},
{t:'Legal Career',d:'Practice in Bombay from 1896; barrister and legislator.',u:'biography.html#legal-career',k:'legal career barrister bombay lawyer court'},
{t:'Political Journey',d:'Congress 1906, Muslim League 1913, Lucknow Pact 1916, Lahore Resolution 1940.',u:'biography.html#political-journey',k:'politics congress muslim league lucknow pact lahore resolution'},
{t:'Life Timeline',d:'Verified chronological events 1876–1948 with source references.',u:'timeline.html',k:'timeline dates chronology events years'},
{t:'1876 — Birth in Karachi',d:'Born 25 December 1876, the officially recognised date (school-register entry noted in Biography).',u:'timeline.html#y1876',k:'1876 birth born december karachi'},
{t:'14 August 1947 — Independence Day',d:'Pakistan came into being; Transfer of Power took place.',u:'timeline.html#y1947-08-14',k:'1947 14 august independence day transfer of power'},
{t:'15 August 1947 — Sworn in as Governor-General',d:'Sworn in as first Governor-General; oath administered by Mian Sir Abdur Rashid.',u:'timeline.html#y1947-08-15',k:'1947 15 august sworn oath governor general abdur rashid'},
{t:'1895 — Called to the Bar',d:'Called to the bar at Lincoln\u2019s Inn, London, aged 19.',u:'timeline.html#y1895',k:'1895 bar lincoln inn london barrister'},
{t:'1913 — Joins the Muslim League',d:'Joined the All-India Muslim League in 1913.',u:'timeline.html#y1913',k:'1913 muslim league joins'},
{t:'1916 — Lucknow Pact',d:'Congress–Muslim League constitutional reform scheme.',u:'timeline.html#y1916',k:'1916 lucknow pact congress league unity'},
{t:'1940 — Lahore Resolution',d:'Muslim League adopted resolution for a separate Muslim state, 22–23 March 1940.',u:'timeline.html#y1940',k:'1940 lahore resolution pakistan demand march'},
{t:'11 August 1947 — Constituent Assembly Address',d:'Historic address: equal citizenship, religious freedom, rule of law.',u:'timeline.html#y1947',k:'1947 11 august constituent assembly speech address'},
{t:'1948 — Death in Karachi',d:'Died 11 September 1948 in Karachi, aged 71.',u:'timeline.html#y1948',k:'1948 death died september karachi'},
{t:'Speeches',d:'11 August 1947 address, early legislative speeches 1912–1917, Nation\u2019s Voice volumes.',u:'speeches.html',k:'speeches addresses transcripts extracts'},
{t:'11 August 1947 Address (extracts)',d:'Labelled extracts with link to the full National Assembly transcript.',u:'speeches.html#aug11',k:'speech 11 august 1947 temples mosques equal citizens'},
{t:'Early Legislative Speeches 1912–1917',d:'Imperial Council and Congress addresses collection, National Archives via Chughtai Library.',u:'speeches.html#early',k:'early speeches imperial council gokhale education bill 1912 1917'},
{t:'Quotes — Verified Collection',d:'Exact-wording quotations from the 11 August 1947 address, each with source.',u:'quotes.html',k:'quotes quotations verified sayings'},
{t:'Quote: free to go to your temples and mosques',d:'“You are free; you are free to go to your temples…” — 11 August 1947.',u:'quotes.html#q-freedom',k:'quote temples mosques religion business of state freedom'},
{t:'Quote: equal rights, privileges and obligations',d:'“first, second and last a citizen of this State…” — 11 August 1947.',u:'quotes.html#q-equal',k:'quote equal rights citizen privileges obligations'},
{t:'Quote: bribery and corruption is a poison',d:'“That really is a poison. We must put that down with an iron hand.”',u:'quotes.html#q-corruption',k:'quote corruption bribery poison iron hand'},
{t:'Quote: nepotism and jobbery must be crushed',d:'“This evil must be crushed relentlessly.” — 11 August 1947.',u:'quotes.html#q-nepotism',k:'quote nepotism jobbery crushed'},
{t:'Quote: justice and complete impartiality',d:'“My guiding principle will be justice and complete impartiality.”',u:'quotes.html#q-justice',k:'quote justice impartiality fair play guiding principle'},
{t:'Vision of Pakistan',d:'Unity, democracy, equality of citizenship, rule of law, minority rights — documented statements vs interpretation.',u:'vision.html',k:'vision democracy unity equality rule of law minority rights constitution'},
{t:'Photo Gallery',d:'Authentic historical photographs with captions, sources and licences. No AI images.',u:'gallery.html',k:'gallery photos photographs portraits images'},
{t:'Historical Documents',d:'Quaid-i-Azam Papers, Muslim League Papers, Fatima Jinnah collection and other archives.',u:'documents.html',k:'documents archives letters papers collections records'},
{t:'Quaid-i-Azam Papers Collection',d:'1892–1948 correspondence, 1,365 folders and volumes, National Archives of Pakistan.',u:'documents.html#quaid-papers',k:'quaid papers correspondence 1365 folders archives'},
{t:'Muslim League Papers Collection',d:'1906–1958 records, 624 folders and volumes.',u:'documents.html#muslim-league-papers',k:'muslim league papers archives freedom movement 624'},
{t:'Jinnah Papers & Nation\u2019s Voice',d:'Quaid-i-Azam Academy published volumes of papers, speeches and statements.',u:'documents.html#academy',k:'jinnah papers nations voice academy volumes publications'},
{t:'Legacy and Impact',d:'Leadership, creation of Pakistan, constitutional principles, continuing significance.',u:'legacy.html',k:'legacy impact leadership achievement significance'},
{t:'Research Sources & References',d:'All sources inspected, grouped, with access notes including the inaccessible NIHCR page.',u:'sources.html',k:'sources references bibliography archives government britannica dawn'}
];
function runSearch(q){
  var box=document.getElementById('searchResults'); if(!box) return;
  q=(q||'').trim().toLowerCase();
  if(!q){ box.innerHTML='<p>Enter a word such as “Lucknow”, “1940”, “temples” or “archives”.</p>'; return; }
  var terms=q.split(/\s+/);
  var hits=INDEX.filter(function(e){ var hay=(e.t+' '+e.d+' '+e.k).toLowerCase(); return terms.every(function(w){return hay.indexOf(w)>-1;}); });
  if(!hits.length){ box.innerHTML='<p><strong>No results for “'+q.replace(/</g,'&lt;')+'”.</strong> Try a date (1940), a place (Karachi, London) or a topic (quotes, archives, speeches).</p>'; return; }
  box.innerHTML='<p>'+hits.length+' result(s) for “'+q.replace(/</g,'&lt;')+'”</p>'+hits.map(function(e){
    return '<article class="card"><h3><a href="'+e.u+'">'+e.t+'</a></h3><p>'+e.d+'</p></article>'; }).join('');
}
var form=document.getElementById('searchForm');
if(form){
  form.addEventListener('submit',function(ev){ ev.preventDefault(); runSearch(document.getElementById('searchInput').value); });
  var q=new URLSearchParams(location.search).get('q');
  if(q){ document.getElementById('searchInput').value=q; runSearch(q); }
}
/* Quotes filter */
var qf=document.getElementById('quoteFilter');
if(qf){ qf.addEventListener('input',function(){ var v=qf.value.toLowerCase();
  document.querySelectorAll('.quote-card').forEach(function(c){ c.style.display=c.textContent.toLowerCase().indexOf(v)>-1?'':'none'; }); }); }
})();
