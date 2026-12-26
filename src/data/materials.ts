import type { MaterialItem } from "./types";

export const MATERIALS: MaterialItem[] = [
  { id: "none", label: { en: "Nothing Needed", hi: "कुछ नहीं चाहिए" }, emoji: "✨" },
  { id: "paper", label: { en: "Paper / Notebook", hi: "कागज़ / कॉपी" }, emoji: "📄" },
  { id: "crayons", label: { en: "Crayons / Pencils", hi: "रंग / पेंसिल" }, emoji: "🖍️" },
  { id: "steel-dabba", label: { en: "Steel Dabba & Spoons", hi: "स्टील डब्बा और चम्मच" }, emoji: "🥣" },
  { id: "dal-rice", label: { en: "Raw Dal / Rice", hi: "कच्ची दाल / चावल" }, emoji: "🌾" },
  { id: "newspaper", label: { en: "Old Newspaper", hi: "पुराना अख़बार" }, emoji: "📰" },
  { id: "dupatta-cushions", label: { en: "Dupatta / Cushions", hi: "दुपट्टा / तकिए" }, emoji: "🛋️" },
  { id: "bottle-caps", label: { en: "Bottle Caps", hi: "बोतल के ढक्कन" }, emoji: "🔵" },
  { id: "leaves-twigs", label: { en: "Leaves & Twigs", hi: "पत्ते और टहनियाँ" }, emoji: "🍃" },
  { id: "chalk", label: { en: "Chalk", hi: "चॉक" }, emoji: "🖍" },
  { id: "tape-scissors", label: { en: "Tape / Kid Scissors", hi: "टेप / कैंची" }, emoji: "✂️" },
  { id: "spices-kitchen", label: { en: "Kitchen Spices", hi: "रसोई के मसाले" }, emoji: "🌿" },
  { id: "water-bowl", label: { en: "Water & Bowl", hi: "पानी और कटोरी" }, emoji: "💧" },
  { id: "cardboard", label: { en: "Cardboard Box", hi: "गत्ते का डिब्बा" }, emoji: "📦" },
];

export const MATERIAL_MAP = new Map(MATERIALS.map((m) => [m.id, m]));
