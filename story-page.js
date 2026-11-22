const storyRoot=document.getElementById('story-page-content');
const storyId=new URLSearchParams(location.search).get('id');
function storyTitle(s){return lang()==='ar'?s[1]:lang()==='fr'?s[3]:s[2]}
function storyIntro(s){return s[lang()==='ar'?7:lang()==='fr'?6:5]}

async function loadStory(){
  if(!storyRoot)return;
  const s=QURAN_STORIES.find(x=>x[0]===storyId);
  if(!s){
    storyRoot.innerHTML=`<article class="card"><p>${lang()==='ar'?'لم يتم العثور على القصة.':lang()==='fr'?'Récit introuvable.':'Story not found.'}</p><a class="btn" href="stories.html">${lang()==='ar'?'العودة إلى القصص':lang()==='fr'?'Retour aux récits':'Back to stories'}</a></article>`;
    return;
  }
  storyRoot.innerHTML=`<article class="card story-article"><a class="btn btn-secondary" href="stories.html">← ${lang()==='ar'?'كل القصص':lang()==='fr'?'Tous les récits':'All stories'}</a><h2>${safeText(storyTitle(s))}</h2><p>${safeText(storyIntro(s))}</p><div id="story-passages"><div class="status">${tr('loading')}</div></div></article>`;
  const passages=document.getElementById('story-passages');
  const ranges=s[8].split(';');
  const sections=[];
  for(let i=0;i<ranges.length;i++){
    const range=ranges[i].trim();
    const [sn,span]=range.split(':');
    if(!sn||!span)continue;
    const [from,toRaw]=span.split('-');
    const to=toRaw||from;
    try{
      // Use the same combined-editions endpoint as the working Quran reader.
      // The API returns Arabic and translation together in a two-item array.
      const editions=await api(`/surah/${Number(sn)}/editions/quran-uthmani,${encodeURIComponent(translationEdition())}`);
      const arabic=editions[0];
      const translated=editions[1];
      if(!arabic?.ayahs||!translated?.ayahs)throw new Error('Unexpected Quran API response');
      const translationMap=new Map(translated.ayahs.map(a=>[a.numberInSurah,a.text]));
      const verses=arabic.ayahs.filter(a=>a.numberInSurah>=Number(from)&&a.numberInSurah<=Number(to));
      if(!verses.length)throw new Error('No verses returned for this range');
      sections.push(`<section class="story-passage"><h3>${lang()==='ar'?'المقطع':lang()==='fr'?'Étape':'Section'} ${i+1} · ${safeText(arabic.name)} · ${tr('ayah')} ${safeText(from)}${to!==from?'–'+safeText(to):''}</h3>${verses.map(v=>`<p class="quran-text" dir="rtl">${safeText(v.text)} <span class="ayah-number">${v.numberInSurah}</span></p><p class="translation">${safeText(translationMap.get(v.numberInSurah)||'')}</p>`).join('')}</section>`);
    }catch(error){
      console.error(`AyahBloom story range ${range} failed:`,error);
      sections.push(`<p class="small story-range-error">${safeText(range)} — ${tr('loadError')}</p>`);
    }
  }
  passages.innerHTML=sections.join('')||`<div class="status error">${tr('loadError')}</div>`;
}

document.addEventListener('ayahbloom:language',loadStory);
loadStory();
