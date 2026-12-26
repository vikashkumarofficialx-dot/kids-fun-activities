import type { MiniGameMeta } from "./types";

export const MINI_GAMES: MiniGameMeta[] = [
  {
    id: "game-varnamala",
    slug: "varnamala-match",
    title: {
      en: "Varnamala & Phonics Match",
      hi: "वर्णमाला और ध्वनि मिलान",
    },
    subtitle: {
      en: "Match Hindi swar & English letters to familiar Indian objects.",
      hi: "हिंदी स्वर और अंग्रेज़ी अक्षरों को परिचित भारतीय वस्तुओं से मिलाएँ।",
    },
    ages: ["4-5", "5-6", "6-8"],
    durationMinutes: 4,
    skillTag: { en: "Bilingual Literacy", hi: "द्विभाषी भाषा ज्ञान" },
    accent: "coral",
    bridgeSlug: "kitchen-letter-hunt",
    parentGoal: {
      en: "Strengthens early sound-to-letter connection in both Hindi and English without flashy rush.",
      hi: "बिना जल्दबाज़ी के हिंदी और अंग्रेज़ी दोनों में अक्षर-ध्वनि की समझ मज़बूत करता है।",
    },
  },
  {
    id: "game-ginti",
    slug: "ginti-bazaar",
    title: {
      en: "Ginti Bazaar",
      hi: "गिनती बाज़ार",
    },
    subtitle: {
      en: "Pack the right number of mangoes, laddoos, kites, and diyas into the basket.",
      hi: "टोकरी में सही संख्या में आम, लड्डू, पतंग और दीये रखें।",
    },
    ages: ["4-5", "5-6", "6-8"],
    durationMinutes: 4,
    skillTag: { en: "Counting & Number Sense", hi: "गिनती और संख्या समझ" },
    accent: "marigold",
    bridgeSlug: "home-bazaar-count",
    parentGoal: {
      en: "Builds tactile one-to-one counting and simple addition using joyful Indian market objects.",
      hi: "परिचित भारतीय वस्तुओं से एक-एक कर गिनने और आसान जोड़ का अभ्यास।",
    },
  },
  {
    id: "game-rangoli",
    slug: "rangoli-symmetry",
    title: {
      en: "Rangoli Pattern Studio",
      hi: "रंगोली पैटर्न स्टूडियो",
    },
    subtitle: {
      en: "Spot the rhythm and finish the repeating rangoli row calmly.",
      hi: "पैटर्न की लय समझें और अधूरी रंगोली पंक्ति पूरी करें।",
    },
    ages: ["4-5", "5-6", "6-8"],
    durationMinutes: 5,
    skillTag: { en: "Logic & Visual Patterns", hi: "तर्क और दृश्य पैटर्न" },
    accent: "plum",
    bridgeSlug: "floor-pattern-builder",
    parentGoal: {
      en: "Sharpens early algebraic pattern recognition and calm visual focus.",
      hi: "पैटर्न पहचानने की क्षमता और शांत एकाग्रता बढ़ाता है।",
    },
  },
  {
    id: "game-jungle",
    slug: "jungle-memory",
    title: {
      en: "Indian Jungle Memory",
      hi: "भारतीय जंगल मेमोरी",
    },
    subtitle: {
      en: "Flip calm cards to pair peacock, elephant, lotus, tiger, mango & banyan.",
      hi: "मोर, हाथी, कमल, बाघ, आम और बरगद की जोड़ियाँ खोजें।",
    },
    ages: ["4-5", "5-6", "6-8"],
    durationMinutes: 5,
    skillTag: { en: "Working Memory & Focus", hi: "स्मृति और ध्यान" },
    accent: "teal",
    bridgeSlug: "animal-walk-parade",
    parentGoal: {
      en: "Trains working memory, turn-taking, and bilingual nature vocabulary.",
      hi: "याददाश्त, धैर्य और हिंदी-अंग्रेज़ी प्रकृति शब्दावली को निखारता है।",
    },
  },
];
