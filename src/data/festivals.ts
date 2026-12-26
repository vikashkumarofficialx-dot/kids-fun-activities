import type { FestivalPack } from "./types";

export const FESTIVALS: FestivalPack[] = [
  {
    id: "fest-diwali",
    slug: "diwali",
    name: { en: "Diwali", hi: "दीवाली" },
    season: { en: "Oct – Nov • Festival of Lights", hi: "अक्टूबर – नवंबर • रोशनी का त्योहार" },
    accent: "marigold",
    shortStory: {
      en: "Diwali celebrates light winning over darkness and kindness winning over anger. Families clean their homes, light tiny clay diyas, draw joyful rangolis, and share sweets with neighbors.",
      hi: "दीवाली अंधेरे पर उजाले और बुराई पर अच्छाई की जीत का त्योहार है। परिवार घर सजाते हैं, मिट्टी के दीये जलाते हैं, रंगोली बनाते हैं और सबके साथ मिठाई बाँटते हैं।",
    },
    ecoTip: {
      en: "Swap plastic glitter for flower petals, raw colored rice, or chalk rangoli — and celebrate with warm bells & diyas instead of loud crackers.",
      hi: "प्लास्टिक चमक की जगह फूलों की पंखुड़ियों या चॉक से रंगोली बनाएँ और पटाखों के बिना दीयों व घंटियों के साथ खुशियाँ मनाएँ।",
    },
    conversationQuestion: {
      en: "Who in our neighborhood or family made you smile this year?",
      hi: "इस साल परिवार या पड़ोस में किसने आपके चेहरे पर मुस्कान लाई?",
    },
    activitySlugs: ["chalk-rangoli-dots", "newspaper-festive-lantern", "leaf-printing-art"],
    worksheetSlugs: ["rangoli-pattern-complete", "design-your-festival-plate"],
    illustration: "diya",
  },
  {
    id: "fest-holi",
    slug: "holi",
    name: { en: "Holi", hi: "होली" },
    season: { en: "March • Festival of Colors", hi: "मार्च • रंगों का त्योहार" },
    accent: "coral",
    shortStory: {
      en: "Holi welcomes warm spring days after winter! People sing together, forgive small squabbles, and play gently with natural bright colors like yellow haldi and pink petals.",
      hi: "होली सर्दी के बाद वसंत के आने की खुशी है। लोग मिलकर गाते हैं, पुरानी नाराज़गी भूलते हैं और हल्दी व फूलों जैसे प्राकृतिक रंगों से प्यार से खेलते हैं।",
    },
    ecoTip: {
      en: "Paint with kitchen colors (haldi yellow, beetroot pink, palak green) on scrap paper to save water and protect young skin.",
      hi: "पानी बचाने और नन्ही त्वचा की रक्षा के लिए रसोई के रंगों (हल्दी, चुकंदर, पालक) से कागज़ पर पेंटिंग करें।",
    },
    conversationQuestion: {
      en: "If kindness were a color, which shade would you pick today?",
      hi: "अगर दयालुता कोई रंग होती, तो तुम आज कौन-सा रंग चुनते?",
    },
    activitySlugs: ["leaf-printing-art", "haldi-paper-flowers", "water-sink-float"],
    worksheetSlugs: ["feelings-weather-checkin", "design-your-festival-plate"],
    illustration: "colors",
  },
  {
    id: "fest-rakhi",
    slug: "raksha-bandhan",
    name: { en: "Raksha Bandhan", hi: "रक्षा बंधन" },
    season: { en: "August • Bond of Care", hi: "अगस्त • प्यार और रक्षा का बंधन" },
    accent: "plum",
    shortStory: {
      en: "Raksha Bandhan celebrates love and looking out for one another — siblings, cousins, friends, and even grandparents who always cheer for us.",
      hi: "रक्षा बंधन एक-दूसरे का ख्याल रखने और प्यार का त्योहार है — भाई-बहन, दोस्त और वे सभी जो हमेशा हमारा साथ देते हैं।",
    },
    ecoTip: {
      en: "Make a handmade thread-and-paper rakhi using yarn, cardboard circles, and tiny drawn stars — it becomes a keepsake!",
      hi: "धागे और कागज़ से अपने हाथों की राखी बनाएँ — यह हमेशा के लिए एक प्यारी याद बन जाती है!",
    },
    conversationQuestion: {
      en: "What is one kind promise you can keep for someone you love?",
      hi: "आप अपने किसी प्यारे व्यक्ति से कौन-सा एक अच्छा वादा निभाना चाहेंगे?",
    },
    activitySlugs: ["handmade-paper-rakhi", "dupatta-story-fort", "kindness-postcard"],
    worksheetSlugs: ["design-your-festival-plate", "feelings-weather-checkin"],
    illustration: "rakhi",
  },
  {
    id: "fest-national",
    slug: "independence-republic-day",
    name: { en: "National Days", hi: "राष्ट्रीय पर्व" },
    season: { en: "26 Jan & 15 Aug • Unity & Pride", hi: "26 जनवरी व 15 अगस्त • एकता और गर्व" },
    accent: "sky",
    shortStory: {
      en: "On Republic Day and Independence Day, India remembers the dream of fairness, freedom, and living happily together across many languages, foods, and songs.",
      hi: "गणतंत्र दिवस और स्वतंत्रता दिवस पर हम बराबरी, आज़ादी और अनेक भाषाओं, पकवानों व गीतों के साथ मिलकर रहने की खुशी मनाते हैं।",
    },
    ecoTip: {
      en: "Avoid plastic flags — draw or craft a paper tri-color pinwheel or leaf collage you can proudly keep indoors.",
      hi: "प्लास्टिक के झंडों की जगह कागज़ या पत्तों से तिरंगा चक्र या कोलाज बनाकर घर में सजाएँ।",
    },
    conversationQuestion: {
      en: "What makes our neighborhood or city special to you?",
      hi: "हमारे मोहल्ले या शहर की कौन-सी बात तुम्हें सबसे अच्छी लगती है?",
    },
    activitySlugs: ["tricolor-leaf-collage", "newspaper-festive-lantern", "steel-dabba-band"],
    worksheetSlugs: ["shapes-in-my-home", "kitchen-scavenger-checklist"],
    illustration: "tricolor",
  },
  {
    id: "fest-sankranti",
    slug: "makar-sankranti-pongal",
    name: { en: "Sankranti & Pongal", hi: "मकर संक्रांति और पोंगल" },
    season: { en: "January • Harvest & Kites", hi: "जनवरी • फ़सल और पतंग का मौसम" },
    accent: "teal",
    shortStory: {
      en: "Across India — Lohri, Pongal, Bihu, and Makar Sankranti — families thank the sun and farmers for fresh harvests, eat sesame sweets, and watch colorful kites glide.",
      hi: "लोहड़ी, पोंगल, बिहू और मकर संक्रांति पर परिवार सूरज और किसानों का धन्यवाद करते हैं, तिल-गुड़ खाते हैं और आसमान में रंग-बिरंगी पतंगें देखते हैं।",
    },
    ecoTip: {
      en: "Skip glass-coated manja completely! Make indoor paper diamond kites and decorate windows with safe tape.",
      hi: "खतरनाक मांझे से दूर रहें! घर के अंदर कागज़ की प्यारी पतंगें बनाकर खिड़की सजाएँ।",
    },
    conversationQuestion: {
      en: "Which vegetable or grain on your plate grew thanks to the sunshine?",
      hi: "तुम्हारी थाली की कौन-सी सब्ज़ी या अनाज धूप की मदद से बड़ा हुआ?",
    },
    activitySlugs: ["newspaper-kite-streamers", "dal-rice-sorting", "shadow-tracing-balcony"],
    worksheetSlugs: ["count-indian-fruits", "maze-to-mango-tree"],
    illustration: "kite",
  },
  {
    id: "fest-janmashtami",
    slug: "janmashtami",
    name: { en: "Janmashtami", hi: "जन्माष्टमी" },
    season: { en: "Aug – Sep • Playfulness & Music", hi: "अगस्त – सितंबर • नटखट बचपन और संगीत" },
    accent: "plum",
    shortStory: {
      en: "Janmashtami celebrates playful childhood curiosity, friendship, and music — remembered with peacock feathers, gentle flute tunes, and sharing butter with friends.",
      hi: "जन्माष्टमी नटखट बचपन, दोस्ती और संगीत का त्योहार है — जिसे मोरपंख, मीठी बाँसुरी और दोस्तों संग साझा करने की खुशी से याद किया जाता है।",
    },
    ecoTip: {
      en: "Craft a peacock-feather bookmark from painted cardboard and practice calming rhythm games together.",
      hi: "गत्ते से मोरपंख वाला बुकमार्क बनाएँ और साथ में शांत ताल-संगीत के खेल खेलें।",
    },
    conversationQuestion: {
      en: "What's one playful thing that made you laugh with your friend?",
      hi: "कौन-सी मज़ेदार बात ने तुम्हें अपने दोस्त के साथ खूब हँसाया?",
    },
    activitySlugs: ["steel-dabba-band", "paper-crown-craft", "peacock-feather-bookmark"],
    worksheetSlugs: ["rangoli-pattern-complete", "hindi-swar-trace"],
    illustration: "flute",
  },
];
