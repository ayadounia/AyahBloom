const TOPICS={
patience:{ar:'الصبر والطمأنينة',fr:'Patience et sérénité',en:'Patience and serenity',refs:['2:153','94:5','3:200']},
gratitude:{ar:'الشكر والنعم',fr:'Gratitude et bienfaits',en:'Gratitude and blessings',refs:['14:7','2:152','16:18']},
knowledge:{ar:'العلم والتعلم',fr:'Savoir et apprentissage',en:'Knowledge and learning',refs:['20:114','58:11','39:9']},
mercy:{ar:'الرحمة',fr:'La miséricorde',en:'Mercy',refs:['21:107','39:53','6:54']},
forgiveness:{ar:'التوبة والمغفرة',fr:'Repentir et pardon',en:'Repentance and forgiveness',refs:['39:53','66:8','3:135']},
trust:{ar:'التوكل على الله',fr:'La confiance en Dieu',en:'Reliance upon Allah',refs:['3:159','65:3','9:51']},
justice:{ar:'العدل والإنصاف',fr:'Justice et équité',en:'Justice and fairness',refs:['4:135','5:8','16:90']},
parents:{ar:'بر الوالدين',fr:'Bonté envers les parents',en:'Kindness to parents',refs:['17:23','31:14','46:15']},
family:{ar:'الأسرة والمودة',fr:'Famille et affection',en:'Family and affection',refs:['30:21','25:74','4:1']},
charity:{ar:'الصدقة والإحسان',fr:'Aumône et bienfaisance',en:'Charity and excellence',refs:['2:261','2:274','3:92']},
truth:{ar:'الصدق والأمانة',fr:'Vérité et loyauté',en:'Truthfulness and trustworthiness',refs:['9:119','33:70','4:58']},
backbiting:{ar:'حفظ اللسان وترك الغيبة',fr:'Préserver sa langue et éviter la médisance',en:'Guarding the tongue and avoiding backbiting',refs:['49:11','49:12','17:36']},
hope:{ar:'الأمل وعدم اليأس',fr:'Espoir et absence de désespoir',en:'Hope and not despairing',refs:['12:87','39:53','2:286']},
anxiety:{ar:'السكينة وذكر الله',fr:'Sérénité et rappel de Dieu',en:'Tranquility and remembrance of Allah',refs:['13:28','2:152','8:2']},
repentance:{ar:'الإصلاح بعد الخطأ',fr:'Se réformer après une erreur',en:'Reforming after a mistake',refs:['3:135','25:70','11:114']},
community:{ar:'الأخوة والتعاون',fr:'Fraternité et entraide',en:'Brotherhood and cooperation',refs:['49:10','5:2','3:103']},
moderation:{ar:'الاعتدال والتوازن',fr:'Modération et équilibre',en:'Moderation and balance',refs:['7:31','17:29','25:67']},
creation:{ar:'التفكر في خلق الله',fr:'Méditer sur la création',en:'Reflecting on creation',refs:['3:190','29:20','30:8']},
life:{ar:'قيمة الحياة والعمل الصالح',fr:'Valeur de la vie et bonnes œuvres',en:'Life and righteous deeds',refs:['67:2','16:97','103:1']},
charity2:{ar:'العفو وكظم الغيظ',fr:'Pardon et maîtrise de la colère',en:'Forgiveness and controlling anger',refs:['3:134','42:40','24:22']},
responsibility:{ar:'المسؤولية ومحاسبة النفس',fr:'Responsabilité et examen de conscience',en:'Responsibility and self-accountability',refs:['17:36','59:18','99:7']},
knowledge2:{ar:'التدبر والعمل بالقرآن',fr:'Méditer le Coran et le mettre en pratique',en:'Reflecting on the Quran and applying it',refs:['38:29','47:24','4:82']},
world:{ar:'الدنيا والآخرة',fr:'La vie présente et l’au-delà',en:'This world and the Hereafter',refs:['28:77','3:185','57:20']},
forbearance:{ar:'الحلم وحسن التعامل',fr:'Clémence et bonnes relations',en:'Forbearance and good conduct',refs:['41:34','23:96','3:159']}
};
const tc=document.getElementById('topic-content'),tabs=document.getElementById('topic-tabs');let selectedTopic=new URLSearchParams(location.search).get('mood')||'patience';
function topicLabel(t){return t[lang()]}
function renderTabs(){tabs.innerHTML=Object.entries(TOPICS).map(([id,t])=>`<button class="tab ${id===selectedTopic?'active':''}" data-topic="${id}">${safeText(topicLabel(t))}</button>`).join('')}
async function renderTopic(){const t=TOPICS[selectedTopic]||TOPICS.patience;document.getElementById('topic-heading').textContent=topicLabel(t);renderTabs();tc.innerHTML=`<div class="status">${tr('loading')}</div>`;try{const items=await Promise.all(t.refs.map(async ref=>api(`/ayah/${ref}/editions/quran-uthmani,${translationEdition()}`)));tc.innerHTML=items.map(d=>`<article class="card quran-card"><div class="reference">${safeText(d[0].surah.name)} · ${tr('ayah')} ${d[0].numberInSurah}</div><p class="quran-text" dir="rtl">${safeText(d[0].text)}</p><p class="translation"><strong>${lang()==='ar'?'المعنى':lang()==='fr'?'Sens':'Meaning'}:</strong> ${safeText(d[1].text)}</p></article>`).join('')}catch(e){tc.innerHTML=`<div class="status error">${tr('loadError')}</div>`}}
tabs.addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(b){selectedTopic=b.dataset.topic;history.replaceState({},'',`?mood=${selectedTopic}`);renderTopic()}});document.addEventListener('ayahbloom:language',renderTopic);renderTopic();
