
const API='https://api.alquran.cloud/v1';
const LANGS=['ar','fr','en'];

const T={
 ar:{
  home:'الرئيسية',
  stories:'قصص القرآن',
  storiesDesc:'تعرّف إلى القصص الواردة في القرآن مع مواضع الآيات.',
  quran:'القرآن الكريم',
  hifz:'الحفظ والمراجعة',
  tafsir:'التفسير',
  hadith:'الأحاديث',
  fiqh:'الموضوعات الفقهية',
  topics:'التدبر الموضوعي',
  subtitle:'اقرأ القرآن، استمع إلى التلاوة، وتعلّم مع أدوات تساعدك على التدبر والحفظ.',
  start:'ابدأ القراءة',
  explore:'استكشف الأقسام',
  features:'مساحة متكاملة للقرآن الكريم',
  featuresText:'أدوات بسيطة تجمع القراءة والاستماع والتفسير والمراجعة في مكان واحد.',
  readDesc:'اقرأ السور مع ترجمة بلغتك واستمع إلى القرّاء.',
  hifzDesc:'أخفِ الكلمات أو الآيات واختبر استرجاعك.',
  tafsirDesc:'اختر تفسيراً متاحاً من مصادر API.',
  hadithDesc:'تعرّف إلى أحاديث مختارة مع المراجع.',
  fiqhDesc:'استكشف موضوعات فقهية تمهيدية وأدلتها.',
  topicsDesc:'اربط الآيات بموضوعات إيمانية وحياتية.',
  chooseSurah:'اختر السورة',
  chooseReciter:'اختر القارئ',
  loading:'جارٍ التحميل…',
  loadError:'تعذر تحميل البيانات. تحقق من اتصالك ثم أعد المحاولة.',
  translation:'الترجمة',
  play:'تشغيل التلاوة',
  audioError:'تعذر تحميل هذا الملف الصوتي. جرّب قارئاً آخر.',
  revealAll:'إظهار الكل',
  hideAll:'إخفاء الكلمات',
  showTranslation:'إظهار الترجمة',
  hideTranslation:'إخفاء الترجمة',
  search:'ابحث…',
  all:'الكل',
  noResults:'لا توجد نتائج مطابقة.',
  source:'المصدر',
  explanation:'الشرح',
  narrator:'الراوي',
  grade:'الدرجة',
  ref:'المرجع',
  tafSelect:'اختر التفسير',
  tafIntro:'اختر السورة ومصدر التفسير المتاح.',
  allWords:'إخفاء/إظهار جميع الكلمات',
  ayah:'آية',
  revelation:'مكان النزول',
  verses:'عدد الآيات',
  meccan:'مكية',
  medinan:'مدنية',
  quote:'كل آية تحمل نورًا. اكتشف نورك.'
 },

 fr:{
  home:'Accueil',
  stories:'Récits du Coran',
  storiesDesc:'Découvrez les récits coraniques avec les références des versets.',
  quran:'Coran',
  hifz:'Mémorisation',
  tafsir:'Tafsir',
  hadith:'Hadiths',
  fiqh:'Thèmes de fiqh',
  topics:'Thèmes coraniques',
  subtitle:'Lisez le Coran, écoutez la récitation et étudiez avec des outils de méditation et de mémorisation.',
  start:'Commencer la lecture',
  explore:'Explorer les sections',
  features:'Un espace dédié au Coran',
  featuresText:'Des outils simples réunissant lecture, écoute, exégèse et révision.',
  readDesc:'Lisez les sourates avec une traduction et écoutez les récitateurs.',
  hifzDesc:'Masquez des mots ou des versets pour réviser.',
  tafsirDesc:'Choisissez un tafsir disponible via l’API.',
  hadithDesc:'Découvrez une sélection de hadiths avec références.',
  fiqhDesc:'Explorez des thèmes introductifs de fiqh et leurs preuves.',
  topicsDesc:'Reliez les versets à des thèmes spirituels et quotidiens.',
  chooseSurah:'Choisir une sourate',
  chooseReciter:'Choisir un récitateur',
  loading:'Chargement…',
  loadError:'Impossible de charger les données. Vérifiez votre connexion et réessayez.',
  translation:'Traduction',
  play:'Écouter la récitation',
  audioError:'Fichier audio indisponible. Essayez un autre récitateur.',
  revealAll:'Tout afficher',
  hideAll:'Masquer les mots',
  showTranslation:'Afficher la traduction',
  hideTranslation:'Masquer la traduction',
  search:'Rechercher…',
  all:'Tout',
  noResults:'Aucun résultat.',
  source:'Source',
  explanation:'Explication',
  narrator:'Rapporteur',
  grade:'Authenticité',
  ref:'Référence',
  tafSelect:'Choisir le tafsir',
  tafIntro:'Choisissez une sourate et une source de tafsir disponible.',
  allWords:'Masquer/afficher tous les mots',
  ayah:'Verset',
  revelation:'Révélation',
  verses:'Nombre de versets',
  meccan:'Mecquoise',
  medinan:'Médinoise',
  quote:'Chaque verset porte une lumière. Découvrez la vôtre.'
 },

 en:{
  home:'Home',
  stories:'Quranic Stories',
  storiesDesc:'Explore stories mentioned in the Quran with their verse references.',
  quran:'Quran',
  hifz:'Memorization',
  tafsir:'Tafsir',
  hadith:'Hadith',
  fiqh:'Fiqh topics',
  topics:'Quran themes',
  subtitle:'Read the Quran, listen to recitation, and study with tools for reflection and memorization.',
  start:'Start reading',
  explore:'Explore sections',
  features:'A dedicated Quran learning space',
  featuresText:'Simple tools bringing reading, listening, tafsir and revision together.',
  readDesc:'Read surahs with a translation and listen to reciters.',
  hifzDesc:'Hide words or verses and practise recall.',
  tafsirDesc:'Choose an available tafsir edition from the API.',
  hadithDesc:'Explore selected hadith with references.',
  fiqhDesc:'Explore introductory fiqh topics and their evidence.',
  topicsDesc:'Connect verses with spiritual and everyday themes.',
  chooseSurah:'Choose a surah',
  chooseReciter:'Choose a reciter',
  loading:'Loading…',
  loadError:'Could not load data. Check your connection and try again.',
  translation:'Translation',
  play:'Play recitation',
  audioError:'This audio file could not be loaded. Try another reciter.',
  revealAll:'Reveal all',
  hideAll:'Hide words',
  showTranslation:'Show translation',
  hideTranslation:'Hide translation',
  search:'Search…',
  all:'All',
  noResults:'No matching results.',
  source:'Source',
  explanation:'Explanation',
  narrator:'Narrator',
  grade:'Grade',
  ref:'Reference',
  tafSelect:'Choose tafsir',
  tafIntro:'Choose a surah and an available tafsir source.',
  allWords:'Hide/reveal all words',
  ayah:'Ayah',
  revelation:'Revelation',
  verses:'Number of ayahs',
  meccan:'Meccan',
  medinan:'Medinan',
  quote:'Every Ayah carries a light. Discover yours.'
 }
};

function lang(){
 return localStorage.getItem('ayahcore_lang')||'ar';
}

function tr(k){
 return (T[lang()]||T.ar)[k]||k;
}

function setLang(l){
 if(!LANGS.includes(l))return;
 localStorage.setItem('ayahcore_lang',l);
 applyLanguage();
 document.dispatchEvent(new Event('ayahbloom:language'));
}

function applyLanguage(){
 const l=lang();

 document.documentElement.lang=l;
 document.documentElement.dir=l==='ar'?'rtl':'ltr';

 document.querySelectorAll('[data-i18n]').forEach(el=>{
  el.textContent=tr(el.dataset.i18n);
 });

 document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
  el.placeholder=tr(el.dataset.i18nPlaceholder);
 });

 document.querySelectorAll('[data-lang]').forEach(b=>{
  b.classList.toggle('active',b.dataset.lang===l);
 });
}

function nav(active='') {
    const links = [
        ['index.html', 'home'],
        ['quran.html', 'quran'],
        ['hifz.html', 'hifz'],
        ['tafsir.html', 'tafsir'],
        ['ahadith.html', 'hadith'],
        ['ahkam.html', 'fiqh'],
        ['topic.html', 'topics'],
        ['stories.html', 'stories']
    ];

    // Homepage: show only language buttons
    if (active === 'home') {
        return `
            <nav class="navbar home-navbar">
                <div class="container nav-container home-nav-container">
                    <div class="lang-switch" aria-label="Language">
                        <button data-lang="ar" onclick="setLang('ar')">ع</button>
                        <button data-lang="fr" onclick="setLang('fr')">FR</button>
                        <button data-lang="en" onclick="setLang('en')">EN</button>
                    </div>
                </div>
            </nav>
        `;
    }

    // Other pages: show logo and navigation, without languages
    return `
        <nav class="navbar">
            <div class="container nav-container">
                <a class="nav-logo" href="index.html">Ayah<span>Bloom</span></a>
                <ul class="nav-links">
                    ${links.map(([href, k]) => `
                        <li>
                            <a href="${href}" class="${active === k ? 'active' : ''}" data-i18n="${k}">
                                ${tr(k)}
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </nav>
    `;
}


async function api(path){
 const r=await fetch(`${API}${path}`);

 if(!r.ok)throw new Error(`HTTP ${r.status}`);

 const j=await r.json();

 if(j.code!==200)throw new Error(j.status||'API error');

 return j.data;
}

function translationEdition(){
 return lang()==='fr'
  ?'fr.hamidullah'
  :lang()==='en'
   ?'en.sahih'
   :'ar.muyassar';
}

function safeText(v){
 return String(v??'').replace(/[&<>"']/g,c=>({
  '&':'&amp;',
  '<':'&lt;',
  '>':'&gt;',
  '"':'&quot;',
  "'":'&#39;'
 }[c]));
}

document.addEventListener('DOMContentLoaded',()=>{
 applyLanguage();

 const root=document.querySelector('[data-app-nav]');

 if(root){
  root.innerHTML=nav(root.dataset.active||'');
 }
});
