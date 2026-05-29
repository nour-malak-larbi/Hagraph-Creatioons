/* ============================================================
   HaGraph Creations — catalogue & contenu
   ============================================================ */

const CATEGORIES = [
  { id: 'all',        fr: 'Tout',            en: 'All',          ar: 'الكل' },
  { id: 'planners',   fr: 'Planners',        en: 'Planners',     ar: 'أجندات' },
  { id: 'carnets',    fr: 'Carnets',         en: 'Notebooks',    ar: 'دفاتر' },
  { id: 'calendriers',fr: 'Calendriers',     en: 'Calendars',    ar: 'تقاويم' },
  { id: 'adhkar',     fr: 'Adhkar & Duas',   en: 'Adhkar & Duas',ar: 'أذكار وأدعية' },
  { id: 'coffrets',   fr: 'Coffrets',        en: 'Gift boxes',   ar: 'علب هدايا' },
  { id: 'accessoires',fr: 'Accessoires',     en: 'Accessories',  ar: 'إكسسوارات' },
  { id: 'perso',      fr: 'Personnalisé',    en: 'Personalized', ar: 'حسب الطلب' },
];

const PRODUCTS = [
  {
    id:'planner-2026', name:'Planner 2026 · Blush', cat:'planners', price:1800, badge:'Best-seller',
    img:'assets/planner-blush.jpg', rating:4.9, reviews:128,
    tag:'Le rituel de vos journées',
    desc:"Un planner relié à spirale, couverture gingham blush parsemée de nœuds et de marguerites. 160 pages crème pour planifier vos semaines avec douceur.",
    story:"Pensé pour celles qui aiment commencer la journée par une intention. Chaque page laisse respirer vos idées — to-do, gratitude, petits objectifs.",
    specs:['Format A5 · 14,8 × 21 cm','160 pages papier crème 100g','Reliure spirale métal blanc','Couverture plastifiée douce'],
    gallery:['assets/planner-blush.jpg','assets/flatlay-collection.jpg','assets/nb-pinkdaisy.jpg']
  },
  {
    id:'simple-year', name:'Coffret « Simple Year 2026 »', cat:'coffrets', price:4500, badge:'Édition limitée',
    img:'assets/giftbox-simpleyear.jpg', rating:5.0, reviews:64,
    tag:'Small steps create big changes',
    desc:"Le coffret signature : planner 2026, calendrier de bureau, cartes d'adhkar, marque-page et stickers, réunis dans une boîte rose à offrir.",
    story:"Notre coffret le plus aimé pour bien commencer l'année. Emballé à la main, prêt à être offert — ou à s'offrir.",
    specs:['Planner 2026 inclus','Calendrier de bureau','Cartes Adhkar & marque-page','Planche de stickers','Boîte cadeau rose'],
    gallery:['assets/giftbox-simpleyear.jpg','assets/flatlay-collection.jpg','assets/flatlay-personalized.jpg']
  },
  {
    id:'carnet-cerises', name:'Carnet Cerises & Nœuds', cat:'carnets', price:1000, badge:'Nouveau',
    img:'assets/nb-cherry.jpg', rating:4.8, reviews:41,
    tag:'Doux comme un dimanche',
    desc:"Carnet à spirale, motif cerises et petits nœuds roses sur fond crème. Idéal pour les notes, listes et pensées du jour.",
    story:"Un imprimé tendre et gourmand, dessiné à la main dans notre atelier.",
    specs:['Format A6 · 10,5 × 14,8 cm','100 pages lignées','Reliure spirale','Marque-page assorti offert'],
    gallery:['assets/nb-cherry.jpg','assets/grid-notebooks.jpg']
  },
  {
    id:'carnet-softdays', name:'Carnet « Soft Days »', cat:'carnets', price:1000,
    img:'assets/nb-softdays.jpg', rating:4.7, reviews:33,
    tag:'Soft days, gentle thoughts',
    desc:"Carnet floral aux teintes poudrées, couverture « Soft Days, Gentle Thoughts ». Pour écrire en douceur.",
    story:"Inspiré des matins calmes et des fleurs séchées.",
    specs:['Format A6','100 pages lignées','Reliure spirale'],
    gallery:['assets/nb-softdays.jpg','assets/grid-notebooks.jpg']
  },
  {
    id:'carnet-lavande', name:'Carnet Lavande', cat:'carnets', price:1000,
    img:'assets/nb-lavender.jpg', rating:4.8, reviews:27,
    tag:'Une bouffée de calme',
    desc:"Carnet gingham lavande aux petites tulipes. Une couleur apaisante pour vos notes du quotidien.",
    story:"Le préféré des amoureuses du violet doux.",
    specs:['Format A6','100 pages lignées','Reliure spirale'],
    gallery:['assets/nb-lavender.jpg','assets/grid-notebooks.jpg']
  },
  {
    id:'carnet-marguerites', name:'Carnet Marguerites', cat:'carnets', price:1000,
    img:'assets/nb-daisy-yellow.jpg', rating:4.6, reviews:22,
    tag:'Ensoleillé',
    desc:"Carnet gingham jaune tendre semé de marguerites. Lumineux et joyeux.",
    story:"Comme un petit rayon de soleil sur le bureau.",
    specs:['Format A6','100 pages lignées','Reliure spirale'],
    gallery:['assets/nb-daisy-yellow.jpg','assets/grid-notebooks.jpg']
  },
  {
    id:'carnet-coeurs', name:'Carnet Cœurs Bleus', cat:'carnets', price:1000,
    img:'assets/nb-bluehearts.jpg', rating:4.7, reviews:19,
    tag:'Tout en tendresse',
    desc:"Carnet bleu poudré aux petits cœurs. Une touche fraîche dans la collection.",
    story:"Pour celles qui aiment sortir un peu du rose.",
    specs:['Format A6','100 pages lignées','Reliure spirale'],
    gallery:['assets/nb-bluehearts.jpg','assets/grid-notebooks.jpg']
  },
  {
    id:'carnet-ocean', name:'Carnet Océan', cat:'carnets', price:1100, badge:'Nouveau',
    img:'assets/nb-seaturtle.jpg', rating:4.9, reviews:15,
    tag:'Évasion',
    desc:"Carnet à couverture artistique : tortue marine et hibiscus dans une eau turquoise. Une pièce qui sort du lot.",
    story:"Une illustration vibrante pour les rêveuses d'ailleurs.",
    specs:['Format A5','120 pages lignées','Reliure spirale','Couverture plastifiée'],
    gallery:['assets/nb-seaturtle.jpg']
  },
  {
    id:'calendrier-2026', name:'Calendrier de bureau 2026', cat:'calendriers', price:1200,
    img:'assets/calendar-2026.jpg', rating:4.8, reviews:52,
    tag:'Sur votre bureau',
    desc:"Petit calendrier de bureau à chevalet, motif floral et nœuds. Discret et élégant toute l'année.",
    story:"Le compagnon parfait du planner.",
    specs:['Chevalet à spirale','12 mois · 2026','Format compact 9 × 11 cm'],
    gallery:['assets/calendar-2026.jpg','assets/flatlay-collection.jpg']
  },
  {
    id:'cartes-adhkar', name:'Cartes Adhkar & Duas', cat:'adhkar', price:600, badge:'Best-seller',
    img:'assets/adhkar-cards.jpg', rating:5.0, reviews:96,
    tag:'أذكار وأدعية',
    desc:"Jeu de cartes d'adhkar et de duas, reliées par un anneau, à garder près de soi. Joliment illustrées.",
    story:"Un petit rappel doux à emporter partout, dans le sac ou sur la table de chevet.",
    specs:['Cartes plastifiées','Anneau métal + pompon','Texte arabe + translittération'],
    gallery:['assets/adhkar-cards.jpg','assets/flatlay-collection.jpg']
  },
  {
    id:'marque-page', name:'Marque-page « Make yourself proud »', cat:'accessoires', price:300,
    img:'assets/bookmark-proud.jpg', rating:4.9, reviews:73,
    tag:'by becoming your best version',
    desc:"Marque-page plastifié, motif gingham et fleurs, message inspirant. Parfait pour accompagner vos lectures.",
    story:"Un petit mot d'encouragement glissé entre deux pages.",
    specs:['Plastifié résistant','5 × 16 cm','Message inspirant'],
    gallery:['assets/bookmark-proud.jpg']
  },
  {
    id:'stickers', name:'Planche de Stickers', cat:'accessoires', price:250,
    img:'assets/stickers.jpg', rating:4.6, reviews:38,
    tag:'À coller partout',
    desc:"Planche de stickers mignons : journaux, cœurs, fleurs. Pour personnaliser carnets et agendas.",
    story:"Le petit plus qui rend chaque page unique.",
    specs:['Stickers découpés','Planche format carte','Adhésif doux'],
    gallery:['assets/stickers.jpg']
  },
  {
    id:'porte-cles', name:'Porte-clés à pompon', cat:'accessoires', price:400,
    img:'assets/keychain.jpg', rating:4.7, reviews:29,
    tag:'Une touche de douceur',
    desc:"Porte-clés doré orné d'un pompon en ruban et d'une petite carte illustrée.",
    story:"À accrocher au sac ou aux clés pour un détail tendre.",
    specs:['Anneau doré','Pompon ruban','Carte illustrée'],
    gallery:['assets/keychain.jpg']
  },
  {
    id:'planner-perso', name:'Planner Personnalisé', cat:'perso', price:2500, badge:'Sur mesure',
    img:'assets/flatlay-personalized.jpg', rating:5.0, reviews:47,
    tag:'À votre prénom',
    desc:"Votre planner sur mesure : prénom, couleurs et univers de votre choix. Pensé et dessiné rien que pour vous.",
    story:"Médecins, avocates, étudiantes, futures mariées — chaque planner raconte une histoire. Dites-nous la vôtre.",
    specs:['Couverture personnalisée','Prénom + dorure au choix','Délai de 5 à 7 jours','Échange WhatsApp avec l\'atelier'],
    gallery:['assets/flatlay-personalized.jpg','assets/flatlay-collection.jpg']
  },
  {
    id:'notebook-notes', name:'Carnet « Notes » Gingham', cat:'carnets', price:900,
    img:'assets/notebook-notes.jpg', rating:4.7, reviews:34,
    tag:'L\'essentiel',
    desc:"Petit carnet à spirale gingham blush « Notes ». Léger, à glisser partout.",
    story:"Le carnet de tous les jours.",
    specs:['Format A6','80 pages','Reliure spirale'],
    gallery:['assets/notebook-notes.jpg','assets/flatlay-collection.jpg']
  },
  {
    id:'carnet-pinkdaisy', name:'Carnet Marguerites Rose', cat:'carnets', price:1000,
    img:'assets/nb-pinkdaisy.jpg', rating:4.8, reviews:25,
    tag:'Romantique',
    desc:"Carnet gingham rose aux marguerites blanches. Doux et romantique.",
    story:"Un classique de la maison.",
    specs:['Format A6','100 pages lignées','Reliure spirale'],
    gallery:['assets/nb-pinkdaisy.jpg','assets/grid-notebooks.jpg']
  },
];

const TESTIMONIALS = [
  { name:'Lina B.', city:'Alger', text:"Le coffret Simple Year est encore plus beau en vrai. L'emballage soigné, les petits détails… on sent que c'est fait avec amour.", rating:5 },
  { name:'Soumeya M.', city:'Oran', text:"Mon planner personnalisé à mon prénom est devenu mon objet préféré. Qualité au top et échange adorable sur WhatsApp.", rating:5 },
  { name:'Ines H.', city:'Constantine', text:"Les cartes d'adhkar me suivent partout. Douces, élégantes et utiles au quotidien. Merci HaGraph !", rating:5 },
  { name:'Maria K.', city:'Annaba', text:"Livraison rapide partout en Algérie et paiement à la livraison. Les carnets sont d'une finesse incroyable.", rating:5 },
];

const INSTA = ['assets/nb-cherry.jpg','assets/flatlay-personalized.jpg','assets/giftbox-simpleyear.jpg','assets/nb-seaturtle.jpg','assets/nb-lavender.jpg','assets/flatlay-collection.jpg'];

function getProduct(id){ return PRODUCTS.find(p => p.id === id); }

/* ---------- Arabic translations ---------- */
const BADGE_AR = { 'Best-seller':'الأكثر مبيعًا', 'Nouveau':'جديد', 'Édition limitée':'إصدار محدود', 'Sur mesure':'حسب الطلب' };
const AR = {
  'planner-2026':{ n:'أجندة 2026 · بلاش', d:'أجندة بغلاف من قماش الڤينغهام الوردي مزيّن بالعقد والأقحوان. 160 صفحة كريمية لتنظيم أسابيعك بلطف.', s:'صُمّمت لمن تحبّ أن تبدأ يومها بنيّة. كل صفحة تترك مساحة لأفكارك — المهام، الامتنان، أهدافك الصغيرة.' },
  'simple-year':{ n:'علبة «Simple Year 2026»', d:'العلبة المميّزة: أجندة 2026، تقويم مكتبي، بطاقات أذكار، فاصل كتاب وملصقات، في علبة وردية جاهزة للإهداء.', s:'أحبّ علبنا لبداية سنة جميلة. مغلّفة يدويًا، جاهزة لتُهدى — أو لتُهديها لنفسك.' },
  'carnet-cerises':{ n:'دفتر الكرز والعقد', d:'دفتر بحلزون، نقشة كرز وعقد وردية على خلفية كريمية. مثالي للملاحظات والقوائم وخواطر اليوم.', s:'نقشة رقيقة وشهيّة، مرسومة يدويًا في ورشتنا.' },
  'carnet-softdays':{ n:'دفتر «Soft Days»', d:'دفتر بنقشات زهرية بألوان باهتة، غلاف «Soft Days, Gentle Thoughts». للكتابة بهدوء.', s:'مستوحى من الصباحات الهادئة والزهور المجفّفة.' },
  'carnet-lavande':{ n:'دفتر اللافندر', d:'دفتر ڤينغهام لافندري بزهور التوليب الصغيرة. لون مهدّئ لملاحظاتك اليومية.', s:'المفضّل لدى عاشقات البنفسجي الناعم.' },
  'carnet-marguerites':{ n:'دفتر الأقحوان', d:'دفتر ڤينغهام أصفر ناعم منثور بالأقحوان. مشرق ومبهج.', s:'كشعاع شمس صغير على المكتب.' },
  'carnet-coeurs':{ n:'دفتر القلوب الزرقاء', d:'دفتر أزرق باهت بقلوب صغيرة. لمسة منعشة في المجموعة.', s:'لمن تحبّ الخروج قليلًا عن الوردي.' },
  'carnet-ocean':{ n:'دفتر المحيط', d:'دفتر بغلاف فنّي: سلحفاة بحرية وزهور الكركديه في ماء فيروزي. قطعة تلفت الأنظار.', s:'رسمة نابضة بالحياة للحالمات بالأماكن البعيدة.' },
  'calendrier-2026':{ n:'تقويم مكتبي 2026', d:'تقويم مكتبي صغير بحامل، نقشة زهرية وعقد. أنيق ومتناسق طوال السنة.', s:'الرفيق المثالي للأجندة.' },
  'cartes-adhkar':{ n:'بطاقات أذكار وأدعية', d:'مجموعة بطاقات أذكار وأدعية مربوطة بحلقة، لتبقى قريبة منك. مزيّنة بأناقة.', s:'تذكير لطيف صغير ترافقك أينما كنت، في الحقيبة أو على الطاولة.' },
  'marque-page':{ n:'فاصل كتاب «Make yourself proud»', d:'فاصل كتاب مغلّف، نقشة ڤينغهام وزهور، رسالة ملهمة. يرافق قراءاتك بلطف.', s:'كلمة تشجيع صغيرة بين صفحتين.' },
  'stickers':{ n:'لوحة ملصقات', d:'لوحة ملصقات لطيفة: مفكرات، قلوب، زهور. لتزيين دفاترك وأجنداتك.', s:'اللمسة الصغيرة التي تجعل كل صفحة مميّزة.' },
  'porte-cles':{ n:'ميدالية مفاتيح بشرّابة', d:'ميدالية مفاتيح ذهبية بشرّابة من الشريط وبطاقة مرسومة صغيرة.', s:'لتعليقها على الحقيبة أو المفاتيح كتفصيلة رقيقة.' },
  'planner-perso':{ n:'أجندة مخصّصة', d:'أجندتك حسب الطلب: الاسم والألوان والعالم الذي تختارينه. مصمّمة ومرسومة لك وحدك.', s:'طبيبات، محاميات، طالبات، عرائس المستقبل — كل أجندة تحكي قصة. أخبرينا قصتك.' },
  'notebook-notes':{ n:'دفتر «Notes» مربعات', d:'دفتر صغير بحلزون، ڤينغهام وردي «Notes». خفيف، يُحمل في كل مكان.', s:'دفتر كل يوم.' },
  'carnet-pinkdaisy':{ n:'دفتر الأقحوان الوردي', d:'دفتر ڤينغهام وردي بأقحوان أبيض. ناعم ورومانسي.', s:'كلاسيكي من كلاسيكيات الدار.' },
};
PRODUCTS.forEach(p=>{ const a=AR[p.id]; if(a){ p.name_ar=a.n; p.desc_ar=a.d; p.story_ar=a.s; } if(p.badge) p.badge_ar=BADGE_AR[p.badge]||p.badge; });

TESTIMONIALS[0].text_ar = "علبة Simple Year أجمل على الواقع. التغليف المتقن والتفاصيل الصغيرة… تشعرين أنها مصنوعة بحب.";
TESTIMONIALS[1].text_ar = "أجندتي المخصّصة باسمي أصبحت قطعتي المفضّلة. جودة رائعة وتعامل لطيف عبر واتساب.";
TESTIMONIALS[2].text_ar = "بطاقات الأذكار ترافقني في كل مكان. ناعمة وأنيقة ومفيدة كل يوم. شكرًا HaGraph!";
TESTIMONIALS[3].text_ar = "توصيل سريع لكل ولايات الجزائر والدفع عند الاستلام. الدفاتر بدقّة لا تُصدّق.";

function catName(id, lang){ const c = CATEGORIES.find(c=>c.id===id); if(!c) return id; return c[lang] || c.fr; }
