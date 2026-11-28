export interface Post {
  image: string;
  date: string;
  caption: string;   // the Arabic copy
  en: string;        // short English gist
  angles: string[];  // technique used
  video?: boolean;
  trimmed?: boolean; // contact details were left out of the caption
}

export interface Project {
  id: string;
  title: string;
  category: string;
  industry: string;
  platform: string;
  logo: string;
  summary: string;
  goal: string;
  did: string[];
  skills: string[];
  posts: Post[];
}

const img = (id: string, n: number) => `images/posts/${id}-${n}.jpg`;

export const INDUSTRIES = ['All', 'Food', 'Healthcare', 'Beauty', 'Retail', 'Automotive', 'Education'];

export const ABILITIES = [
  {
    icon: 'bi-pen-fill',
    title: 'Copywriting',
    text: 'Hooks, offers and calls to action written in Egyptian Arabic.',
  },
  {
    icon: 'bi-chat-quote-fill',
    title: 'Brand voice',
    text: 'A different tone for each client: caring for clinics, playful for food, reliable for auto parts.',
  },
  {
    icon: 'bi-journal-richtext',
    title: 'Storytelling',
    text: 'Dishes and services turned into short stories that make people want them.',
  },
  {
    icon: 'bi-lightning-charge-fill',
    title: 'Campaign ideas',
    text: 'Eid offers, summer hooks, contests and tag-a-friend posts.',
  },
];

/* TODO: add real campaign results or examples here when you have them */
export const PR_CASE = {
  role: 'PR & Influencer Manager',
  company: 'All Targeting',
  period: '2026 – Present',
  about: 'Media and marketing company',
  intro: 'I manage influencer relationships and plan PR campaigns that fit each brand’s image and target audience.',
  steps: [
    { icon: 'bi-send-fill', title: 'Outreach', text: 'Reaching the right influencers for each brand.' },
    { icon: 'bi-chat-dots-fill', title: 'Negotiation', text: 'Agreeing terms and expectations with influencers.' },
    { icon: 'bi-clipboard-check-fill', title: 'Deliverables', text: 'Coordinating every campaign deliverable.' },
    { icon: 'bi-newspaper', title: 'Media & partners', text: 'Building relationships that increase brand visibility.' },
  ],
  skills: [
    'Influencer Relations & Management',
    'PR & Media Outreach',
    'Campaign Planning & Coordination',
    'Negotiation & Communication',
    'Client Relations',
  ],
};

export const PROJECTS: Project[] = [
  /* ------------------------------------------------------------ Glowy */
  {
    id: 'glowy',
    title: 'Glowy Skin',
    category: 'Laser & beauty center',
    industry: 'Beauty',
    platform: 'Facebook',
    logo: 'images/clients/glowy.png',
    summary:
      'Created engaging, informative content for a laser and beauty center, promoting skincare treatments, laser hair removal and aesthetic services.',
    goal: 'Show the center’s professionalism and modern technology with a friendly, trustworthy tone that connects with the audience.',
    did: [
      'Wrote Facebook post copy for treatments and special offers',
      'Turned medical services into friendly problem-and-solution posts',
      'Wrote seasonal Eid offer posts',
    ],
    skills: ['Copywriting', 'Offer posts', 'Seasonal campaigns'],
    posts: [
      {
        image: img('glowy', 1),
        date: 'May 29',
        caption: `رجعي لشعرك الحيوية والجمال من غير تعب ✨
لو بتعاني من تساقط ،، فراغات أو ضعف في بصيلات الشعر جلسات البلازما هي الحل الفعال والآمن لمشكلتك 💉
علشان كده glowy عملتلك عرض علي جلسة البلازما علشان تبدأي رحلة علاجك معانا بدون قلق من التكلفة ✋

احجزي مكانك بسرعة واستعيدي ثقتك في شعرك 🌸`,
        en: 'Bring back your hair’s vitality without effort. For hair loss or weak follicles, plasma sessions are the effective, safe solution, and Glowy has a special offer so you can start without worrying about cost. Book fast.',
        angles: ['Problem → solution', 'Offer'],
      },
      {
        image: img('glowy', 2),
        date: 'May 18',
        caption: `رجلك بتوجعك ؟ طب شكل الدوالي مضايقك ؟🤔

مع دكتور محمد إيهاب أخصائي الأوعية الدموية تقدري تتخلصي من الدوالي بكل سهولة عن طريق الليزر والنتيجة بتبان من أول جلسة 😉
Glowy عملتلك عرض خاص علي جلسة الدوالي لفترة محدودة ✅

احجزي جلستك واستفيدي بالعرض ❤️🌸`,
        en: 'Legs hurting? Bothered by how varicose veins look? With Dr. Mohamed Ehab, vascular specialist, remove them easily with laser, with results from the first session. Limited-time offer.',
        angles: ['Question hook', 'Limited-time offer'],
        trimmed: true,
      },
      {
        image: img('glowy', 3),
        date: 'May 27',
        caption: `جاهزة تخطفي الأنظار في العيد✨
عروض العيد في glowy بدأت من دلوقتي ❤️😉
كل اللي هتحتاجية لجمال بشرتك في مكان واحد ✅
استعيدي للتألق مع باقتنا المميزة وعرووض ولا أروع 🔥

احجزي من دلوقتي ومتضيعيش الفرصة ❤️🌸`,
        en: 'Ready to turn heads at Eid? Eid offers at Glowy start now, with everything your skin needs in one place, in special packages. Book now and don’t miss out.',
        angles: ['Seasonal offer (Eid)', 'Urgency'],
        trimmed: true,
      },
    ],
  },

  /* ------------------------------------------------------------ Dr. Mina */
  {
    id: 'dr-mina',
    title: 'Dr. Mina Ayman',
    category: 'Oncology clinic',
    industry: 'Healthcare',
    platform: 'Facebook',
    logo: 'images/clients/dr-mina.png',
    summary:
      'Worked on content for an oncology clinic offering chemotherapy, immunotherapy and personalized follow-up care.',
    goal: 'Deliver medical information with empathy and clarity to support patients throughout their healing journey.',
    did: [
      'Wrote captions for educational medical videos',
      'Used question hooks that spark curiosity, like “Is cancer hereditary?”',
      'Kept a caring, clear tone for a sensitive topic',
    ],
    skills: ['Educational content', 'Video captions', 'Empathetic tone'],
    posts: [
      {
        image: img('dr-mina', 1),
        date: 'May 26',
        caption: `دكتور مينا أيمن أخصائي علاج الأورام معاك خطوة بخطوة في رحلة العلاج والدعم الطبي والنفسي 🌸❤️
احنا هنا علشان نساعدك تفهم حالتك ونختار العلاج المناسب ليك ✅

لو عندك أي استفسار أو محتاج استشارة احجز معانا دلوقتي ❤️`,
        en: 'Dr. Mina Ayman, oncology specialist, is with you step by step through treatment, with medical and emotional support. We help you understand your case and choose the right treatment. Book a consultation now.',
        angles: ['Empathetic tone', 'Clear call to action'],
        video: true,
        trimmed: true,
      },
      {
        image: img('dr-mina', 2),
        date: 'Jun 4',
        caption: `📌 في الفيديو ده الدكتور مينا أيمن أخصائي طب الأورام هيعرفكم يعني ايه ورم وهل كل الأورام سرطانية 🤔

تعالوو نشوووف 🌸`,
        en: 'In this video Dr. Mina explains what a tumor is and whether every tumor is cancer. Come and watch!',
        angles: ['Educational', 'Question hook'],
        video: true,
      },
      {
        image: img('dr-mina', 3),
        date: 'Jun 11',
        caption: `هل السرطان مرض وراثي 🤔
📍 ده اللي هنعرفه مع دكتور مينا أيمن أخصائي طب الأورام وأمراض الدم السرطانية ❤️`,
        en: 'Is cancer hereditary? Find out with Dr. Mina Ayman, specialist in oncology and blood cancers.',
        angles: ['Educational', 'Question hook'],
        video: true,
        trimmed: true,
      },
    ],
  },

  /* ------------------------------------------------------------ InBox */
  {
    id: 'inbox',
    title: 'InBox Restaurant',
    category: 'Pizza & fast food',
    industry: 'Food',
    platform: 'Facebook',
    logo: 'images/clients/inbox.png',
    summary: 'Simple, catchy content for a pizza and fast food page: short captions, promo posts and fun ideas.',
    goal: 'Make people hungry and excited to try the food, and help the page get more likes and orders.',
    did: [
      'Wrote short, catchy captions for food posts',
      'Created promo and seasonal posts (summer, Eid)',
      'Ran a comment-to-win contest to boost engagement',
    ],
    skills: ['Short captions', 'Promos', 'Engagement'],
    posts: [
      {
        image: img('inbox', 1),
        date: 'May 13',
        caption: `الصيف بدأ والمزاج عايز حاجة لذيذة 🤔
بيتزا سخنة مع جبنة سايحة وصوص غني بطعم يغير مودك هيكون الحل المثالي لحرارة اليوم 😋✅

اطلب دلوقتي واستمتع بطعم لا يقاوم ❤️`,
        en: 'Summer has started and your mood wants something delicious. Hot pizza with melting cheese and rich sauce is the perfect answer to today’s heat. Order now.',
        angles: ['Seasonal hook', 'Craving copy'],
      },
      {
        image: img('inbox', 2),
        date: 'Jun 5',
        caption: `🎉🐑 عيد أضحى سعيد! 🐑🎉

كل سنة وأنتم طيبين وبألف خير!
في العيد الكبير اللمة الحلوة مش بتكمل غير بالأكل الحلو في inbox 🥳
مستنييينكم عندنا علشان نفرح سوا ونقدملكم أحلي الأطباق اللي بتحبوها 🌸`,
        en: 'Happy Eid al-Adha! The Eid get-together isn’t complete without good food at InBox. We’re waiting to celebrate with you and serve your favorite dishes.',
        angles: ['Seasonal greeting (Eid)', 'Community feel'],
      },
      {
        image: img('inbox', 3),
        date: 'May 22',
        caption: `مسابقة 🥳🎊
شارك معانا بكومنت فيه صوره لوجبتك المفضلة من inbox وأكتر ٣ صور هياخدو عدد لايكات كتير هيكسبو خصم ٥٠ % علي أي وجبة يختاروها 😉🌸

انطلق و متفوتش الفرصة شارك واكسب ❤️`,
        en: 'Contest! Comment with a photo of your favorite InBox meal. The 3 photos with the most likes win 50% off any meal. Join and win.',
        angles: ['Contest', 'Engagement'],
      },
    ],
  },

  /* ------------------------------------------------------------ Metro */
  {
    id: 'metro',
    title: 'Metro Restaurant',
    category: 'Traditional grill',
    industry: 'Food',
    platform: 'Facebook',
    logo: 'images/clients/metro.png',
    summary: 'Creative copy and marketing content for a traditional grill restaurant.',
    goal: 'Tell stories that capture rich flavors, authentic recipes and a cozy dining atmosphere, turning simple meals into memorable experiences.',
    did: [
      'Wrote dish-by-dish storytelling posts',
      'Used sensory, mouth-watering descriptions',
      'Connected food with memories of home and family',
    ],
    skills: ['Storytelling', 'Sensory writing', 'Emotional copy'],
    posts: [
      {
        image: img('metro', 1),
        date: 'May 13',
        caption: `الطاجن ده بيتكلم عن نفسه ✋
طاجن بطاطس باللحمة يعني لحمة طرية وبطاطس متبلة وطعم هيفجر كل حواسك 😋
كل طبقة منه بتتحدي التوقعات وكل قضمة بتاخدك لمستوى تاني من النكهة ✅

جربه دلوقتي ومش هتندم 🔥`,
        en: 'This tagine speaks for itself: tender meat and seasoned potatoes with a taste that wakes every sense. Every layer challenges expectations. Try it now, you won’t regret it.',
        angles: ['Storytelling', 'Sensory words'],
      },
      {
        image: img('metro', 2),
        date: 'May 1',
        caption: `الأكله اللي بتصلح أي موود 😋❤️
فيه ريحه بتفتح النفس .... وريحه بتفتح الذكريات
كلنا عندنا أكله بتفكرنا بالبيت واللمه والأمان وكباب الحله هو أولهم

لو لسه مجربتش كباب الحله بتاعنا يبقي لسه معشتش طعمه الحقيقي ❤️`,
        en: 'The food that fixes any mood. Some smells open the appetite and some open memories. We all have a dish that reminds us of home and safety, and our pot kebab is first among them.',
        angles: ['Nostalgic storytelling', 'Emotional'],
      },
      {
        image: img('metro', 3),
        date: 'Apr 29',
        caption: `الكفته وصلت وقررت تسيطر ✋
نفسك في كفته آخر دلع ووجبه تفتح النفس ؟🤔

في مترو الكفته بتتبل بنفس وتتشوي بحنيه وتتقدملك سخنه تقولك اتفضل يا باشا

جرب وجبه الكفته النهارده وخلي الطعم هو الي يتكلم ❤️`,
        en: 'The kofta has arrived and decided to take over. Craving a kofta that’s the ultimate treat? At Metro it’s seasoned with care, grilled gently and served hot. Let the taste do the talking.',
        angles: ['Personification', 'Sensory words'],
      },
    ],
  },

  /* ------------------------------------------------------------ Fish House */
  {
    id: 'fish-house',
    title: 'Fish House Restaurant',
    category: 'Seafood',
    industry: 'Food',
    platform: 'Facebook',
    logo: 'images/clients/fish-house.png',
    summary: 'Helped a seafood restaurant bring its brand to life through creative storytelling and appetizing content.',
    goal: 'Highlight the freshness of the dishes, the coastal vibe and the warm dining experience that makes every meal memorable.',
    did: [
      'Wrote appetizing dish posts with a fresh, coastal feel',
      'Added engagement hooks like “tag a friend”',
      'Ended posts with clear order and delivery calls to action',
    ],
    skills: ['Brand storytelling', 'Engagement', 'Calls to action'],
    posts: [
      {
        image: img('fish-house', 1),
        date: 'May 29',
        caption: `بتحب السمك ؟🤔
طب جربته سنجاري 😌
السنجاري في فيش هاوس مش عادي ده متبل علي البارد ومشوي علي نار هادئة 😉✅

منشن لصاحبك اللي بيحب الأكلة دي وقوله إعزمني ❤️`,
        en: 'Do you like fish? Try the sinjari at Fish House, marinated cold and grilled over a gentle flame. Tag a friend who loves this dish and tell them “treat me!”',
        angles: ['Question hook', 'Tag a friend'],
      },
      {
        image: img('fish-house', 2),
        date: 'Jun 1',
        caption: `باستا سي فود؟ بس على أصولها 😉😋
فريش، كريمي، وطعم يودّيك البحر ويرجعك مبسوط 🤗

مستني إيه 🤔 جربها في فيش هاوس أو اطلبها سخنة لحد باب البيت ❤️💥`,
        en: 'Seafood pasta, done right: fresh, creamy, with a taste that takes you to the sea and back happy. Try it at Fish House or order it hot to your door.',
        angles: ['Sensory words', 'Delivery CTA'],
      },
      {
        image: img('fish-house', 3),
        date: 'May 13',
        caption: `لو بتدور علي أكلة مميزة تجمع بين الطعم الرائع والفوائد الصحية الكابوريا هي الاختيار المثالي 😋✅
كل قطعة منها مليانة فوائد رهيبة

متضيعش الوقت واطلب واستمتع بأكلة بحرية مميزة 🔥❤️`,
        en: 'Looking for a dish that mixes great taste with health benefits? Crab is the perfect choice, and every bite is full of benefits. Order a special seafood meal now.',
        angles: ['Benefit angle', 'Call to action'],
      },
    ],
  },

  /* ------------------------------------------------------------ MA Store */
  {
    id: 'ma-store',
    title: 'MA Store',
    category: 'Mobile & Apple store',
    industry: 'Retail',
    platform: 'Facebook',
    logo: 'images/clients/ma-store.png',
    summary: 'Marketing content for a mobile store specializing in Apple products and iPhones.',
    goal: 'Highlight genuine devices, the latest releases and premium accessories, with regular updates on offers, prices, warranty and after-sales support.',
    did: [
      'Wrote offer and price posts with clear urgency',
      'Created an installment (pay-in-parts) campaign post',
      'Wrote product posts for iPhones and smart watches',
    ],
    skills: ['Offer copy', 'Product posts', 'Urgency'],
    posts: [
      {
        image: img('ma-store', 1),
        date: 'May 27',
        caption: `اشتري موبايلك الجديد بكل سهولة مع خدمة التقسيط ✅
دلوقتي تقدر تشتري الموبايل اللي نفسك فيه وتقسط تمنه علي دفعات مريحة تناسب ميزانيتك 👌

خلي موبايلك الجديد بين إيديك دلوقتي وإدفع علي راحتك 🔥`,
        en: 'Buy your new phone easily with installments. Get the phone you want and pay in comfortable payments that fit your budget.',
        angles: ['Installment offer', 'Call to action'],
      },
      {
        image: img('ma-store', 2),
        date: 'May 25',
        caption: `لو بتفكر تشتري smart watch يبقي الإعلان ده ليك ⌚
Ma store وفرتلك تشكيلة كبيرة من الساعات الذكية من حلاوتهم هتحتار وكل ده بسعر خيالي 😉✅
متضيعش وقت اطلب دلوقتي واستغل الفرصة ❤️`,
        en: 'Thinking of buying a smart watch? This ad is for you. MA Store has a big range, so many you’ll struggle to choose, all at a dreamy price. Order now.',
        angles: ['Product range', 'Direct address'],
        video: true,
      },
      {
        image: img('ma-store', 3),
        date: 'May 6',
        caption: `ايفون حلمك ؟ 🤔 Ma store هتحققه ✅
العرض اللي مستنيه كل عشاق Apple وصل ✋
دلوقتي هتقدر تمسك ايفون أصلي ومضمون وبسعر خرافي 👌
الكمية محدودة والعرض لفترة قصيرة

اطلب دلوقتي أو زور أحد فروعنا ❤️`,
        en: 'Your dream iPhone? MA Store will make it happen. The offer Apple fans were waiting for is here: a genuine, guaranteed iPhone at a crazy price. Limited quantity and time.',
        angles: ['Question hook', 'Limited offer'],
      },
    ],
  },

  /* ------------------------------------------------------------ Hakim */
  {
    id: 'hakim',
    title: 'Hakim Motorcycle Spare Parts',
    category: 'Motorcycle parts',
    industry: 'Automotive',
    platform: 'Facebook',
    logo: 'images/clients/hakim.png',
    summary: 'Creative, customer-focused content for a motorcycle spare parts page.',
    goal: 'Make technical products feel approachable and exciting for riders while building trust around quality, reliability and value.',
    did: [
      'Wrote trust-building posts about genuine parts',
      'Used icon-led benefit lists: performance, delivery, price',
      'Wrote a Q&A style post answering “why buy from Hakim?”',
    ],
    skills: ['Product copy', 'Trust & quality', 'Q&A format'],
    posts: [
      {
        image: img('hakim', 1),
        date: 'Jun 2',
        caption: `مش أي قطعة تنفع موتوسكل اسكوتر 😉✋

محتاج قطع غيار أصلية تديك قوة ،، أمان وثقة في كل لحظة علي الطريق 💥✅
مع حكيم كل قطعة غيار بتوصلك بجودة عالية وسعر خياااالي 💯

جودة وأمان في كل قطعة .. اطلب دلوقتي 🌸`,
        en: 'Not every part suits a scooter. You need genuine parts that give you power, safety and confidence on the road. With Hakim every part arrives in high quality at a dreamy price. Order now.',
        angles: ['Trust & quality', 'Call to action'],
      },
      {
        image: img('hakim', 2),
        date: 'Jun 10',
        caption: `مش أي قطعة هتيدك الثقة والأمان اللي بتدور عليها ✨

مع حكيم هتلاقي القطع الأصلية اللي تضمنلك رحلة أمان وقوة طول الطريق ✅
⚙️ أداء متميز وثقة دائمة
🚚 توصيل سريع لحد عندك
💰 أسعار تنافسية تناسب ميزانيتك

خليك دايمًا قدوة علي الطريق واطلب القطع الأصلية دلوقتي 🌸`,
        en: 'Not every part gives you the trust and safety you’re looking for. With Hakim, genuine parts guarantee a safe, strong ride: great performance, fast delivery and competitive prices.',
        angles: ['Benefit list', 'Call to action'],
        video: true,
      },
      {
        image: img('hakim', 3),
        date: 'May 8',
        caption: `ليه تشتري قطع غيار دايون ٦ من حكيم ؟🤔
علشان حكيم بيوفرلك كل قطع الغيار الأصلية وكمان بيساعدك في اختيار الأنسب ليك 👌
طب والأسعار ؟ مفيش زيها ✅
الجودة ؟ ملهاش منافس ✅
التوصيل ؟ بنوصل لأي مكان في مصر لحد باب البيت ✅

مستني إيه ! إطلب وخلي موتوسكلك يرجع جديد من تاني ❤️`,
        en: 'Why buy Dayun 6 parts from Hakim? All genuine parts, plus help choosing the right one. Prices: unbeatable. Quality: no competition. Delivery: anywhere in Egypt, to your door.',
        angles: ['Q&A format', 'Question hook'],
        trimmed: true,
      },
    ],
  },

  /* ------------------------------------------------------------ Driving academy */
  {
    id: 'driving-academy',
    title: 'International Academy for Driving Education',
    category: 'Driving academy',
    industry: 'Education',
    platform: 'Facebook',
    logo: 'images/clients/driving-academy.png',
    summary: 'Marketing content for a driving academy focused on building confident and responsible drivers.',
    goal: 'Highlight the academy’s expert instructors, modern training methods and commitment to road safety.',
    did: [
      'Wrote Eid and discount offer posts',
      'Wrote benefit-list posts: trainers, flexible times, a safe atmosphere',
      'Used messaging aimed at women learners',
    ],
    skills: ['Offer copy', 'Benefit lists', 'Audience targeting'],
    posts: [
      {
        image: img('driving-academy', 1),
        date: 'Jun 4',
        caption: `بمناسبة عيد الأضحى الأكاديمية الدولية لتعليم قيادة السيارات بتقدملك عروض العيد ❤️✨

مستنينك علشان تاخد أول خطوة وتعيش إحساس القيادة الحقيقي

مع الأكاديمية الدولية لتعليم قيادة السيارات الموضوع مختلف تمامًا!
هنخليك تتعلم بسرعة من غير ضغط نفسي ❤️

إحنا مش بس بنعلم قيادة، إحنا بنبني تجربة تفتخر بيها، وهتحس دايمًا إنك في أيد أمينة ومكان فاهمك كويس.

مستنى ايه اسأل دلوقتي على تفاصيل العرض ❤️🌸`,
        en: 'For Eid al-Adha the academy offers Eid deals. Take your first step and feel real driving, with no pressure. “We don’t just teach driving, we build an experience you’ll be proud of.” Ask about the offer now.',
        angles: ['Seasonal offer (Eid)', 'Reassuring tone'],
      },
      {
        image: img('driving-academy', 2),
        date: 'May 21',
        caption: `مشوارك خلاص بقي في إيدك مش في إيد حد تاني 😉
مش لازم كل مرة تستني حد يوصلك ولا كل مشوار يكون معتمد علي غيرك ✋
مع الأكاديمية الدولية لتعليم قيادة السيارات هتتعلمي تسوقي براحتك بدون توتر ومع دعم حقيقي من أول لحظة كمان بنقدملك :-

- مدربات سيدات محترفين
- تعليم عملي ونظري
- مواعيد مرنة تناسبك
- جو مريح وآمن

احجزي مكانك دلوقتي وابدأي مشوارك ❤️`,
        en: 'Your journey is in your hands now, not someone else’s. Learn to drive comfortably with real support: professional female trainers, practical and theory lessons, flexible times and a relaxed, safe atmosphere. Book your spot.',
        angles: ['Audience targeting (women)', 'Benefit list'],
      },
      {
        image: img('driving-academy', 3),
        date: 'May 28',
        caption: `عرررووض وخصومات تصل الى ٣٠٪ علي الرحلات والسفر بين المحافظات 😉🎊
بتجهز لرحلة انت وصحابك ومحتاج مواصلة آمنه ومريحة 🤔✨
الأكاديمية الدولية لتعليم قيادة السيارات ✅😎
- خدمات توصيل سريعة وآمنه لكل المحافظات
- رحلات خاصة ومشاوير لأي مكان في مصر
- دعم كامل وتواصل مستمر مع العملاء
كل ده وبسعر خرااافي ده غير الأمان والإلتزام الكامل ✅✅

لو عايز تعرف أكتر كلمنا وهنبعتلك التفاصيل ❤️`,
        en: 'Up to 30% off trips and travel between cities. Planning a trip with friends and need safe, comfortable transport? Fast, safe delivery to every governorate, private trips anywhere in Egypt and full support, at a crazy price.',
        angles: ['Discount offer', 'Benefit list'],
        trimmed: true,
      },
    ],
  },
];