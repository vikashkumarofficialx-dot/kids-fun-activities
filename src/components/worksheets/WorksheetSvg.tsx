"use client";

import type { Worksheet } from "@/data/types";

export type SheetLangMode = "en" | "hi" | "both";

function getLabel(en: string, hi: string, mode: SheetLangMode) {
  if (mode === "en") return en;
  if (mode === "hi") return hi;
  return `${en} / ${hi}`;
}

/**
 * Generates clean, ink-saver, vector-crisp A4 SVG worksheets dynamically in EN / हिंदी / Bilingual.
 * Crisp at any print DPI with zero giant static PDF downloads.
 */
export function WorksheetSvg({
  worksheet,
  mode,
  svgId,
}: {
  worksheet: Worksheet;
  mode: SheetLangMode;
  svgId?: string;
}) {
  const title = getLabel(worksheet.title.en, worksheet.title.hi, mode);
  const titleFontSize = mode === "both" && title.length > 34 ? 22 : 28;
  const subtitle =
    mode === "en"
      ? `Ages ${worksheet.ages.join(", ")} • Name: ___________________   Date: ___________`
      : mode === "hi"
      ? `उम्र ${worksheet.ages.join(", ")} • नाम: ___________________   तारीख: ___________`
      : `Ages ${worksheet.ages.join(", ")}  •  Name / नाम: ______________  Date / तारीख: ________`;

  return (
    <svg
      id={svgId}
      viewBox="0 0 794 1123"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto block bg-white"
      role="img"
      aria-label={title}
    >
      {/* Crisp ink-saver A4 border */}
      <rect x="28" y="28" width="738" height="1067" rx="18" fill="#FFFFFF" stroke="#1C2336" strokeWidth="3" />
      <rect x="42" y="42" width="710" height="1039" rx="12" fill="none" stroke="#1C2336" strokeWidth="1" strokeDasharray="6 6" />

      {/* Header */}
      <text x="397" y="96" textAnchor="middle" fill="#1C2336" fontSize={titleFontSize} fontWeight="700" fontFamily="sans-serif">
        {title}
      </text>
      <text x="397" y="132" textAnchor="middle" fill="#525B70" fontSize={mode === "both" ? 13 : 14} fontFamily="sans-serif">
        {subtitle}
      </text>
      <line x1="68" y1="154" x2="726" y2="154" stroke="#1C2336" strokeWidth="2" />

      {/* Body by worksheet kind */}
      {worksheet.kind === "swar-trace" && (
        <g>
          {[
            { ch: "अ", hint: getLabel("Anar (Pomegranate)", "अनार", mode) },
            { ch: "आ", hint: getLabel("Aam (Mango)", "आम", mode) },
            { ch: "इ", hint: getLabel("Imli (Tamarind)", "इमली", mode) },
            { ch: "ई", hint: getLabel("Eekh (Sugarcane)", "ईख", mode) },
            { ch: "उ", hint: getLabel("Ullu (Owl)", "उल्लू", mode) },
            { ch: "ऊ", hint: getLabel("Oon (Wool)", "ऊन", mode) },
          ].map((row, idx) => {
            const y = 215 + idx * 135;
            return (
              <g key={row.ch}>
                <rect x="74" y={y - 42} width="646" height="108" rx="14" fill="none" stroke="#CBD2DF" strokeWidth="1.5" />
                <text x="128" y={y + 30} textAnchor="middle" fill="#1C2336" fontSize="62" fontWeight="700">{row.ch}</text>
                <text x="235" y={y + 30} textAnchor="middle" fill="none" stroke="#8F98AA" strokeWidth="2" strokeDasharray="4 4" fontSize="62" fontWeight="700">{row.ch}</text>
                <text x="342" y={y + 30} textAnchor="middle" fill="none" stroke="#B6BDCB" strokeWidth="1.8" strokeDasharray="4 4" fontSize="62" fontWeight="700">{row.ch}</text>
                <text x="449" y={y + 30} textAnchor="middle" fill="none" stroke="#B6BDCB" strokeWidth="1.8" strokeDasharray="4 4" fontSize="62" fontWeight="700">{row.ch}</text>
                <line x1="518" y1={y + 34} x2="690" y2={y + 34} stroke="#9AA3B5" strokeWidth="1.5" />
                <text x="604" y={y + 56} textAnchor="middle" fill="#525B70" fontSize="13">{row.hint}</text>
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "alphabet-match" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Draw a line from each letter to the matching word!", "हर अक्षर को सही शब्द से रेखा खींचकर मिलाएँ!", mode)}
          </text>
          {[
            { letter: "A", right: getLabel("Matka (Pot)", "मटका", mode) },
            { letter: "B", right: getLabel("Kite (Patang)", "पतंग", mode) },
            { letter: "K", right: getLabel("Aam (Mango)", "आम", mode) },
            { letter: "M", right: getLabel("Topi (Cap)", "टोपी", mode) },
            { letter: "T", right: getLabel("Bangle (Chudi)", "चूड़ी", mode) },
          ].map((item, idx) => {
            const y = 290 + idx * 140;
            return (
              <g key={item.letter}>
                <circle cx="150" cy={y} r="44" fill="none" stroke="#1C2336" strokeWidth="2.5" />
                <text x="150" y={y + 15} textAnchor="middle" fill="#1C2336" fontSize="40" fontWeight="700">{item.letter}</text>
                <circle cx="220" cy={y} r="7" fill="#1C2336" />
                <circle cx="480" cy={y} r="7" fill="#1C2336" />
                <rect x="500" y={y - 34} width="208" height="68" rx="14" fill="none" stroke="#1C2336" strokeWidth="2" />
                <text x="604" y={y + 7} textAnchor="middle" fill="#1C2336" fontSize="20" fontWeight="600">{item.right}</text>
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "fruit-count" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Count the shapes in each box and circle the right number!", "हर बॉक्स के फल गिनें और सही संख्या पर गोला लगाएँ!", mode)}
          </text>
          {[
            { label: getLabel("Mangoes", "आम", mode), count: 4, opts: [3, 4, 5], shape: "mango" },
            { label: getLabel("Laddoos", "लड्डू", mode), count: 6, opts: [5, 6, 7], shape: "circle" },
            { label: getLabel("Kites", "पतंग", mode), count: 3, opts: [2, 3, 4], shape: "kite" },
            { label: getLabel("Stars", "तारे", mode), count: 5, opts: [4, 5, 6], shape: "star" },
            { label: getLabel("Apples", "सेब", mode), count: 7, opts: [6, 7, 8], shape: "circle" },
          ].map((row, rIdx) => {
            const y = 240 + rIdx * 155;
            return (
              <g key={row.label}>
                <rect x="70" y={y} width="654" height="130" rx="16" fill="none" stroke="#1C2336" strokeWidth="2" />
                <text x="92" y={y + 30} fill="#525B70" fontSize="15" fontWeight="700">{row.label}</text>
                {Array.from({ length: row.count }).map((_, i) => {
                  const cx = 112 + i * 54;
                  const cy = y + 76;
                  if (row.shape === "kite") {
                    return <path key={i} d={`M${cx} ${cy - 20} L${cx + 18} ${cy} L${cx} ${cy + 24} L${cx - 18} ${cy} Z`} fill="none" stroke="#1C2336" strokeWidth="2.5" />;
                  }
                  if (row.shape === "mango") {
                    return <ellipse key={i} cx={cx} cy={cy} rx="18" ry="22" transform={`rotate(-18 ${cx} ${cy})`} fill="none" stroke="#1C2336" strokeWidth="2.5" />;
                  }
                  if (row.shape === "star") {
                    return <path key={i} d={`M${cx} ${cy - 20} L${cx + 6} ${cy - 6} L${cx + 20} ${cy - 4} L${cx + 10} ${cy + 6} L${cx + 12} ${cy + 20} L${cx} ${cy + 12} L${cx - 12} ${cy + 20} L${cx - 10} ${cy + 6} L${cx - 20} ${cy - 4} L${cx - 6} ${cy - 6} Z`} fill="none" stroke="#1C2336" strokeWidth="2" />;
                  }
                  return <circle key={i} cx={cx} cy={cy} r="19" fill="none" stroke="#1C2336" strokeWidth="2.5" />;
                })}
                {row.opts.map((opt, oi) => (
                  <g key={opt}>
                    <circle cx={550 + oi * 62} cy={y + 72} r="23" fill="none" stroke="#8F98AA" strokeWidth="2" strokeDasharray="4 3" />
                    <text x={550 + oi * 62} y={y + 80} textAnchor="middle" fill="#1C2336" fontSize="22" fontWeight="700">{opt}</text>
                  </g>
                ))}
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "rangoli-pattern" && (
        <g>
          <text x="397" y="198" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Draw the missing shape at the end of each Rangoli row!", "हर पंक्ति के अंत में छूटा हुआ रंगोली आकार बनाएँ!", mode)}
          </text>
          {[0, 1, 2, 3, 4].map((row) => {
            const y = 290 + row * 145;
            return (
              <g key={row}>
                <line x1="74" y1={y + 52} x2="720" y2={y + 52} stroke="#DCE1EC" strokeWidth="1.5" />
                {[0, 1, 2, 3, 4].map((col) => {
                  const cx = 132 + col * 130;
                  const isBlank = col === 4;
                  const shape = (col + row) % (row % 2 === 0 ? 2 : 3);
                  if (isBlank) {
                    return <rect key={col} x={cx - 38} y={y - 38} width="76" height="76" rx="12" fill="none" stroke="#1C2336" strokeWidth="2.5" strokeDasharray="6 6" />;
                  }
                  if (shape === 0) return <circle key={col} cx={cx} cy={y} r="32" fill="none" stroke="#1C2336" strokeWidth="3" />;
                  if (shape === 1) return <path key={col} d={`M${cx} ${y - 34} L${cx + 34} ${y} L${cx} ${y + 34} L${cx - 34} ${y} Z`} fill="none" stroke="#1C2336" strokeWidth="3" />;
                  return <path key={col} d={`M${cx} ${y - 34} L${cx + 34} ${y + 28} L${cx - 34} ${y + 28} Z`} fill="none" stroke="#1C2336" strokeWidth="3" />;
                })}
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "home-shapes" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Spot each shape in your home and sketch one real object inside!", "घर में इन आकारों जैसी चीज़ ढूँढें और बॉक्स में उसका चित्र बनाएँ!", mode)}
          </text>
          {[
            { x: 76, y: 235, label: getLabel("Circle (Roti, Clock)", "गोला (रोटी, घड़ी)", mode), type: "circle" },
            { x: 412, y: 235, label: getLabel("Square (Carrom, Tile)", "चौकोर (कैरम, टाइल)", mode), type: "square" },
            { x: 76, y: 635, label: getLabel("Triangle (Paratha, Roof)", "त्रिकोण (पराठा, छत)", mode), type: "triangle" },
            { x: 412, y: 635, label: getLabel("Rectangle (Door, Book)", "आयत (दरवाज़ा, किताब)", mode), type: "rect" },
          ].map((box) => (
            <g key={box.type}>
              <rect x={box.x} y={box.y} width="306" height="360" rx="18" fill="none" stroke="#1C2336" strokeWidth="2.5" />
              {box.type === "circle" && <circle cx={box.x + 153} cy={box.y + 62} r="32" fill="none" stroke="#1C2336" strokeWidth="3" />}
              {box.type === "square" && <rect x={box.x + 123} y={box.y + 32} width="60" height="60" fill="none" stroke="#1C2336" strokeWidth="3" />}
              {box.type === "triangle" && <path d={`M${box.x + 153} ${box.y + 30} L${box.x + 188} ${box.y + 92} L${box.x + 118} ${box.y + 92} Z`} fill="none" stroke="#1C2336" strokeWidth="3" />}
              {box.type === "rect" && <rect x={box.x + 108} y={box.y + 38} width="90" height="48" fill="none" stroke="#1C2336" strokeWidth="3" />}
              <text x={box.x + 153} y={box.y + 128} textAnchor="middle" fill="#1C2336" fontSize="16" fontWeight="700">{box.label}</text>
              <line x1={box.x + 28} y1={box.y + 148} x2={box.x + 278} y2={box.y + 148} stroke="#CBD2DF" strokeDasharray="5 5" />
            </g>
          ))}
        </g>
      )}

      {worksheet.kind === "mango-maze" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Guide the parrot from START to the Mango Tree!", "नन्हे तोते को शुरू से आम के पेड़ तक पहुँचाएँ!", mode)}
          </text>
          <text x="115" y="250" fill="#1C2336" fontSize="18" fontWeight="700">{getLabel("START", "शुरू", mode)}</text>
          <rect x="85" y="270" width="624" height="624" fill="none" stroke="#1C2336" strokeWidth="4" />
          {/* Clean solvable hand-crafted maze walls */}
          <path
            d="M189 270 V478 M293 374 V582 M397 270 V478 M501 374 V686 M605 270 V582
               M85 582 H293 M189 686 H397 M397 582 H501 M293 790 H605 M501 790 V894
               M189 790 V894 M605 686 H709 M85 374 H189"
            fill="none"
            stroke="#1C2336"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="137" cy="322" r="18" fill="none" stroke="#1C2336" strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="655" y="932" textAnchor="middle" fill="#1C2336" fontSize="18" fontWeight="700">{getLabel("MANGO TREE", "आम का पेड़", mode)}</text>
        </g>
      )}

      {worksheet.kind === "shadow-match" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Draw a line matching each outline to its dark shadow!", "हर आकार को उसकी सही काली परछाई से मिलाएँ!", mode)}
          </text>
          {/* Left outlines */}
          <circle cx="180" cy="320" r="46" fill="none" stroke="#1C2336" strokeWidth="3.5" />
          <path d="M180 436 L228 524 L132 524 Z" fill="none" stroke="#1C2336" strokeWidth="3.5" />
          <rect x="134" y="596" width="92" height="92" rx="14" fill="none" stroke="#1C2336" strokeWidth="3.5" />
          <path d="M180 760 L226 812 L180 874 L134 812 Z" fill="none" stroke="#1C2336" strokeWidth="3.5" />
          {/* Right shuffled shadows */}
          <rect x="568" y="274" width="92" height="92" rx="14" fill="#1C2336" />
          <path d="M614 432 L660 484 L614 546 L568 484 Z" fill="#1C2336" />
          <circle cx="614" cy="642" r="46" fill="#1C2336" />
          <path d="M614 764 L662 852 L566 852 Z" fill="#1C2336" />
          {/* Dots */}
          {[320, 480, 642, 814].map((y) => (
            <g key={y}>
              <circle cx="268" cy={y} r="7" fill="#1C2336" />
              <circle cx="526" cy={y} r="7" fill="#1C2336" />
            </g>
          ))}
        </g>
      )}

      {worksheet.kind === "festival-plate" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Decorate your festive thali with diyas, sweets, flowers, or rakhi!", "दीयों, मिठाई, फूलों या राखी से अपनी त्योहार की थाली सजाएँ!", mode)}
          </text>
          <circle cx="397" cy="560" r="285" fill="none" stroke="#1C2336" strokeWidth="4" />
          <circle cx="397" cy="560" r="250" fill="none" stroke="#1C2336" strokeWidth="1.8" strokeDasharray="8 8" />
          <circle cx="397" cy="560" r="78" fill="none" stroke="#8F98AA" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="245" cy="445" r="50" fill="none" stroke="#8F98AA" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="549" cy="445" r="50" fill="none" stroke="#8F98AA" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="397" cy="740" r="46" fill="none" stroke="#8F98AA" strokeWidth="2" strokeDasharray="5 5" />
          <text x="397" y="925" textAnchor="middle" fill="#525B70" fontSize="15">
            {getLabel("Who would you love to share this plate with? ______________________", "आप यह थाली किसके साथ बाँटना चाहेंगे? ______________________", mode)}
          </text>
        </g>
      )}

      {worksheet.kind === "stepping-numbers" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Fill in the missing numbers from 1 to 20!", "1 से 20 तक छूटी हुई संख्याएँ पत्थरों में लिखें!", mode)}
          </text>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((num, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const cx = 148 + col * 166;
            const cy = 290 + row * 142;
            const missing = [2, 4, 7, 9, 11, 14, 16, 18, 19].includes(num);
            return (
              <g key={num}>
                <ellipse cx={cx} cy={cy} rx="62" ry="44" fill="none" stroke="#1C2336" strokeWidth={missing ? 2.5 : 3} strokeDasharray={missing ? "6 5" : undefined} />
                {!missing && (
                  <text x={cx} y={cy + 12} textAnchor="middle" fill="#1C2336" fontSize="34" fontWeight="700">{num}</text>
                )}
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "kitchen-hunt" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Walk safely around home and tick every item you spot!", "घर में सुरक्षित घूमते हुए जो चीज़ दिखे उस पर ✓ लगाएँ!", mode)}
          </text>
          {[
            getLabel("A round steel bowl (Katori)", "गोल स्टील की कटोरी", mode),
            getLabel("Something bright yellow", "पीले रंग की कोई चीज़", mode),
            getLabel("A soft dupatta or towel", "नरम दुपट्टा या तौलिया", mode),
            getLabel("A wooden or steel spoon", "लकड़ी या स्टील का चम्मच", mode),
            getLabel("A clock ticking on the wall", "दीवार पर चलती घड़ी", mode),
            getLabel("Something that smells nice", "अच्छी खुशबू वाली चीज़", mode),
            getLabel("A plant or green leaf", "पौधा या हरा पत्ता", mode),
            getLabel("A favorite storybook", "मनपसंद कहानी की किताब", mode),
          ].map((item, idx) => {
            const y = 250 + idx * 92;
            return (
              <g key={idx}>
                <rect x="86" y={y} width="44" height="44" rx="10" fill="none" stroke="#1C2336" strokeWidth="2.5" />
                <text x="158" y={y + 30} fill="#1C2336" fontSize="22" fontWeight="600">{item}</text>
                <line x1="86" y1={y + 68} x2="708" y2={y + 68} stroke="#DCE1EC" strokeWidth="1.5" />
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "hindi-two-letter" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Join the two Hindi letters to read and write the word!", "दोनों हिंदी अक्षर जोड़ें, शब्द पढ़ें और नीचे लिखें!", mode)}
          </text>
          {[
            ["घ", "र", "घर", "Home"],
            ["फ", "ल", "फल", "Fruit"],
            ["न", "ल", "नल", "Tap"],
            ["ब", "स", "बस", "Bus"],
            ["ज", "ल", "जल", "Water"],
            ["क", "प", "कप", "Cup"],
          ].map(([a, b, word, eng], idx) => {
            const y = 255 + idx * 124;
            return (
              <g key={word}>
                <rect x="74" y={y - 20} width="646" height="96" rx="14" fill="none" stroke="#CBD2DF" strokeWidth="1.8" />
                <text x="145" y={y + 42} textAnchor="middle" fill="#1C2336" fontSize="42" fontWeight="700">{a}</text>
                <text x="215" y={y + 40} textAnchor="middle" fill="#525B70" fontSize="34">+</text>
                <text x="285" y={y + 42} textAnchor="middle" fill="#1C2336" fontSize="42" fontWeight="700">{b}</text>
                <text x="355" y={y + 40} textAnchor="middle" fill="#525B70" fontSize="34">=</text>
                <text x="455" y={y + 42} textAnchor="middle" fill="none" stroke="#8F98AA" strokeWidth="1.8" strokeDasharray="4 3" fontSize="42" fontWeight="700">{word}</text>
                <line x1="540" y1={y + 48} x2="690" y2={y + 48} stroke="#1C2336" strokeWidth="1.8" />
                <text x="615" y={y + 68} textAnchor="middle" fill="#525B70" fontSize="13">{eng}</text>
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "feelings-weather" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Circle how your heart feels today!", "आज आपका मन कैसा मौसम महसूस कर रहा है? गोला लगाएँ!", mode)}
          </text>
          {[
            { x: 220, y: 340, label: getLabel("Sunny / Happy", "धूप / खुश", mode), type: "sun" },
            { x: 574, y: 340, label: getLabel("Rainy / Sad", "बारिश / उदास", mode), type: "rain" },
            { x: 220, y: 560, label: getLabel("Cloudy / Tired", "बादल / थका हुआ", mode), type: "cloud" },
            { x: 574, y: 560, label: getLabel("Rainbow / Proud", "इंद्रधनुष / गर्वित", mode), type: "rainbow" },
          ].map((item) => (
            <g key={item.type}>
              <rect x={item.x - 135} y={item.y - 88} width="270" height="176" rx="20" fill="none" stroke="#1C2336" strokeWidth="2.5" strokeDasharray="6 4" />
              {item.type === "sun" && <circle cx={item.x} cy={item.y - 16} r="32" fill="none" stroke="#1C2336" strokeWidth="3" />}
              {item.type === "rain" && (
                <g>
                  <path d={`M${item.x - 36} ${item.y - 10} C${item.x - 46} ${item.y - 44} ${item.x + 12} ${item.y - 54} ${item.x + 16} ${item.y - 34} C${item.x + 48} ${item.y - 38} ${item.x + 48} ${item.y - 10} ${item.x + 28} ${item.y - 10} Z`} fill="none" stroke="#1C2336" strokeWidth="3" />
                  <line x1={item.x - 14} y1={item.y + 4} x2={item.x - 20} y2={item.y + 20} stroke="#1C2336" strokeWidth="2.5" />
                  <line x1={item.x + 10} y1={item.y + 4} x2={item.x + 4} y2={item.y + 20} stroke="#1C2336" strokeWidth="2.5" />
                </g>
              )}
              {item.type === "cloud" && <path d={`M${item.x - 38} ${item.y - 2} C${item.x - 50} ${item.y - 38} ${item.x + 12} ${item.y - 50} ${item.x + 18} ${item.y - 26} C${item.x + 48} ${item.y - 28} ${item.x + 48} ${item.y - 2} ${item.x + 28} ${item.y - 2} Z`} fill="none" stroke="#1C2336" strokeWidth="3" />}
              {item.type === "rainbow" && (
                <g>
                  <path d={`M${item.x - 46} ${item.y + 8} A46 46 0 0 1 ${item.x + 46} ${item.y + 8}`} fill="none" stroke="#1C2336" strokeWidth="3" />
                  <path d={`M${item.x - 32} ${item.y + 8} A32 32 0 0 1 ${item.x + 32} ${item.y + 8}`} fill="none" stroke="#1C2336" strokeWidth="2.5" />
                </g>
              )}
              <text x={item.x} y={item.y + 58} textAnchor="middle" fill="#1C2336" fontSize="19" fontWeight="700">{item.label}</text>
            </g>
          ))}
          <rect x="85" y="700" width="624" height="270" rx="18" fill="none" stroke="#1C2336" strokeWidth="2" />
          <text x="110" y="736" fill="#525B70" fontSize="16" fontWeight="700">
            {getLabel("Draw or write one thing that made you feel this way:", "एक चीज़ बनाएँ या लिखें जिसकी वजह से आपको ऐसा लगा:", mode)}
          </text>
        </g>
      )}

      {worksheet.kind === "line-tracing" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Trace slowly from the left dot to the right star!", "बाईं बिंदु से दाएँ तारे तक धीरे-धीरे रेखा बनाएँ!", mode)}
          </text>
          {[
            { y: 270, d: "M130 270 H650" },
            { y: 390, d: "M130 390 Q195 340 260 390 T390 390 T520 390 T650 390" },
            { y: 515, d: "M130 535 L215 475 L300 535 L385 475 L470 535 L555 475 L650 535" },
            { y: 650, d: "M130 650 C190 590 250 710 310 650 C370 590 430 710 490 650 C550 590 610 650 650 650" },
            { y: 785, d: "M130 765 H230 V805 H330 V765 H430 V805 H530 V765 H650" },
            { y: 910, d: "M130 925 Q260 855 390 925 T650 925" },
          ].map((row, i) => (
            <g key={i}>
              <circle cx="110" cy={row.y} r="14" fill="none" stroke="#1C2336" strokeWidth="2.5" />
              <circle cx="110" cy={row.y} r="5" fill="#1C2336" />
              <path d={row.d} fill="none" stroke="#6E768B" strokeWidth="3.5" strokeDasharray="8 9" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M676 ${row.y - 14} L681 ${row.y - 4} L692 ${row.y - 3} L684 ${row.y + 5} L686 ${row.y + 15} L676 ${row.y + 10} L666 ${row.y + 15} L668 ${row.y + 5} L660 ${row.y - 3} L671 ${row.y - 4} Z`} fill="none" stroke="#1C2336" strokeWidth="2" />
            </g>
          ))}
        </g>
      )}

      {worksheet.kind === "hindi-vyanjan-trace" && (
        <g>
          {[
            { ch: "क", hint: getLabel("Kamal (Lotus)", "कमल", mode) },
            { ch: "ख", hint: getLabel("Khargosh (Rabbit)", "खरगोश", mode) },
            { ch: "ग", hint: getLabel("Gamla (Pot)", "गमला", mode) },
            { ch: "घ", hint: getLabel("Ghar (House)", "घर", mode) },
            { ch: "च", hint: getLabel("Chammach (Spoon)", "चम्मच", mode) },
          ].map((row, idx) => {
            const y = 230 + idx * 156;
            return (
              <g key={row.ch}>
                <rect x="74" y={y - 46} width="646" height="122" rx="14" fill="none" stroke="#CBD2DF" strokeWidth="1.5" />
                <text x="128" y={y + 34} textAnchor="middle" fill="#1C2336" fontSize="64" fontWeight="700">{row.ch}</text>
                <text x="242" y={y + 34} textAnchor="middle" fill="none" stroke="#8F98AA" strokeWidth="2" strokeDasharray="4 4" fontSize="64" fontWeight="700">{row.ch}</text>
                <text x="356" y={y + 34} textAnchor="middle" fill="none" stroke="#B6BDCB" strokeWidth="1.8" strokeDasharray="4 4" fontSize="64" fontWeight="700">{row.ch}</text>
                <text x="470" y={y + 34} textAnchor="middle" fill="none" stroke="#B6BDCB" strokeWidth="1.8" strokeDasharray="4 4" fontSize="64" fontWeight="700">{row.ch}</text>
                <line x1="534" y1={y + 38} x2="694" y2={y + 38} stroke="#9AA3B5" strokeWidth="1.5" />
                <text x="614" y={y + 62} textAnchor="middle" fill="#525B70" fontSize="14">{row.hint}</text>
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "vowel-sounds" && (
        <g>
          <text x="397" y="194" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Word Bank:   a    e    i    o    u", "सही स्वर चुनें:   a    e    i    o    u", mode)}
          </text>
          <rect x="200" y="210" width="394" height="44" rx="10" fill="none" stroke="#1C2336" strokeWidth="2" />
          <text x="397" y="239" textAnchor="middle" fill="#1C2336" fontSize="22" fontWeight="700" letterSpacing="12">a   e   i   o   u</text>
          {[
            { a: "c", b: "t", hint: getLabel("Meow pet", "बिल्ली", mode) },
            { a: "p", b: "n", hint: getLabel("Writing tool", "कलम", mode) },
            { a: "p", b: "g", hint: getLabel("Pink farm animal", "सुअर", mode) },
            { a: "d", b: "g", hint: getLabel("Friendly pet", "कुत्ता", mode) },
            { a: "s", b: "n", hint: getLabel("Bright sky ball", "सूरज", mode) },
            { a: "h", b: "t", hint: getLabel("Worn on head", "टोपी", mode) },
          ].map((item, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = 84 + col * 324;
            const y = 300 + row * 225;
            return (
              <g key={item.a + item.b}>
                <rect x={x} y={y} width="300" height="190" rx="16" fill="none" stroke="#1C2336" strokeWidth="2" />
                <text x={x + 68} y={y + 106} textAnchor="middle" fill="#1C2336" fontSize="64" fontWeight="700">{item.a}</text>
                <rect x={x + 114} y={y + 52} width="72" height="68" rx="10" fill="none" stroke="#1C2336" strokeWidth="2.5" strokeDasharray="5 5" />
                <text x={x + 232} y={y + 106} textAnchor="middle" fill="#1C2336" fontSize="64" fontWeight="700">{item.b}</text>
                <text x={x + 150} y={y + 158} textAnchor="middle" fill="#525B70" fontSize="16" fontWeight="600">{item.hint}</text>
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "sentence-build" && (
        <g>
          <text x="397" y="192" textAnchor="middle" fill="#525B70" fontSize="15">
            {getLabel("Fill each blank using the Word Bank below:", "नीचे दिए शब्दों से सही वाक्य पूरा करें:", mode)}
          </text>
          <rect x="86" y="210" width="622" height="58" rx="12" fill="none" stroke="#1C2336" strokeWidth="2" />
          <text x="397" y="246" textAnchor="middle" fill="#1C2336" fontSize="20" fontWeight="700">
            mango  •  books  •  sunny  •  home  •  kind
          </text>
          {[
            "1. I love my warm _____________________ .",
            "2. The sky looks bright and _____________________ today.",
            "3. My favorite summer fruit is a sweet _____________________ .",
            "4. I keep my _____________________ neatly on the shelf.",
            "5. It feels good to be _____________________ to friends.",
          ].map((line, i) => (
            <g key={i}>
              <text x="86" y={346 + i * 102} fill="#1C2336" fontSize="21" fontWeight="600">{line}</text>
              <line x1="86" y1={382 + i * 102} x2="708" y2={382 + i * 102} stroke="#DCE1EC" strokeWidth="1.5" strokeDasharray="4 4" />
            </g>
          ))}
          <rect x="86" y="810" width="622" height="170" rx="14" fill="none" stroke="#1C2336" strokeWidth="2" strokeDasharray="6 4" />
          <text x="110" y="846" fill="#525B70" fontSize="16" fontWeight="700">
            {getLabel("Write 1 sentence of your own & draw it here:", "अपना 1 छोटा वाक्य लिखें और चित्र बनाएँ:", mode)}
          </text>
          <line x1="110" y1="896" x2="684" y2="896" stroke="#9AA3B5" strokeWidth="1.5" />
        </g>
      )}

      {worksheet.kind === "hindi-ginti" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Match each Hindi number word to its digit!", "हर हिंदी संख्या शब्द को सही अंक से मिलाएँ!", mode)}
          </text>
          {[
            { word: "एक (1)", digit: "४  (4)" },
            { word: "दो (2)", digit: "१  (1)" },
            { word: "तीन (3)", digit: "५  (5)" },
            { word: "चार (4)", digit: "३  (3)" },
            { word: "पाँच (5)", digit: "२  (2)" },
            { word: "छह (6)", digit: "८  (8)" },
            { word: "सात (7)", digit: "६  (6)" },
            { word: "आठ (8)", digit: "७  (7)" },
          ].map((row, idx) => {
            const y = 248 + idx * 92;
            return (
              <g key={row.word}>
                <rect x="86" y={y - 22} width="210" height="58" rx="12" fill="none" stroke="#1C2336" strokeWidth="2" />
                <text x="191" y={y + 15} textAnchor="middle" fill="#1C2336" fontSize="22" fontWeight="700">{row.word}</text>
                <circle cx="322" cy={y + 7} r="6" fill="#1C2336" />
                <circle cx="472" cy={y + 7} r="6" fill="#1C2336" />
                <rect x="498" y={y - 22} width="210" height="58" rx="12" fill="none" stroke="#1C2336" strokeWidth="2" />
                <text x="603" y={y + 15} textAnchor="middle" fill="#1C2336" fontSize="24" fontWeight="700">{row.digit}</text>
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "hindi-matra-aa" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Add 'ा' (aa matra) and write the word cleanly!", "'ा' की मात्रा जोड़कर सुंदर शब्द लिखें!", mode)}
          </text>
          {[
            ["अ", "ा + म", "आम", "Mango"],
            ["क", "ा + न", "कान", "Ear"],
            ["न", "ा + म", "नाम", "Name"],
            ["ह", "ा + थ", "हाथ", "Hand"],
            ["त", "ा + ला", "ताला", "Lock"],
            ["म", "ा + ला", "माला", "Garland"],
          ].map(([a, b, word, eng], idx) => {
            const y = 250 + idx * 124;
            return (
              <g key={word}>
                <rect x="74" y={y - 18} width="646" height="96" rx="14" fill="none" stroke="#CBD2DF" strokeWidth="1.8" />
                <text x="140" y={y + 42} textAnchor="middle" fill="#1C2336" fontSize="38" fontWeight="700">{a}</text>
                <text x="200" y={y + 40} textAnchor="middle" fill="#525B70" fontSize="28">+</text>
                <text x="275" y={y + 42} textAnchor="middle" fill="#1C2336" fontSize="34" fontWeight="700">{b}</text>
                <text x="355" y={y + 40} textAnchor="middle" fill="#525B70" fontSize="28">=</text>
                <text x="455" y={y + 42} textAnchor="middle" fill="none" stroke="#8F98AA" strokeWidth="1.8" strokeDasharray="4 3" fontSize="40" fontWeight="700">{word}</text>
                <line x1="538" y1={y + 48} x2="692" y2={y + 48} stroke="#1C2336" strokeWidth="1.8" />
                <text x="615" y={y + 68} textAnchor="middle" fill="#525B70" fontSize="13">{eng}</text>
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "compare-more-less" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Count both sides and write  >   <   or   =  in the middle box!", "दोनों तरफ़ के बिंदु गिनें और बीच के बॉक्स में  >   <   या   =  लिखें!", mode)}
          </text>
          {[
            [3, 5],
            [6, 4],
            [4, 4],
            [2, 5],
            [7, 3],
          ].map(([left, right], idx) => {
            const y = 245 + idx * 148;
            return (
              <g key={idx}>
                <rect x="74" y={y} width="246" height="118" rx="14" fill="none" stroke="#1C2336" strokeWidth="2" />
                {Array.from({ length: left }).map((_, i) => (
                  <circle key={i} cx={112 + (i % 4) * 52} cy={y + 38 + Math.floor(i / 4) * 44} r="16" fill="none" stroke="#1C2336" strokeWidth="2.5" />
                ))}
                <rect x="357" y={y + 22} width="80" height="74" rx="12" fill="none" stroke="#1C2336" strokeWidth="2.5" strokeDasharray="5 4" />
                <rect x="474" y={y} width="246" height="118" rx="14" fill="none" stroke="#1C2336" strokeWidth="2" />
                {Array.from({ length: right }).map((_, i) => (
                  <circle key={i} cx={512 + (i % 4) * 52} cy={y + 38 + Math.floor(i / 4) * 44} r="16" fill="none" stroke="#1C2336" strokeWidth="2.5" />
                ))}
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "single-addition" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Count both groups together and write the total!", "दोनों समूहों को मिलाकर गिनें और कुल जोड़ लिखें!", mode)}
          </text>
          {[
            [2, 1],
            [3, 2],
            [4, 3],
            [2, 4],
            [5, 4],
          ].map(([a, b], idx) => {
            const y = 245 + idx * 148;
            return (
              <g key={idx}>
                <rect x="74" y={y} width="220" height="114" rx="14" fill="none" stroke="#1C2336" strokeWidth="2" />
                {Array.from({ length: a }).map((_, i) => (
                  <circle key={i} cx={108 + (i % 4) * 46} cy={y + 38 + Math.floor(i / 4) * 42} r="15" fill="none" stroke="#1C2336" strokeWidth="2.5" />
                ))}
                <text x="322" y={y + 68} textAnchor="middle" fill="#1C2336" fontSize="42" fontWeight="700">+</text>
                <rect x="350" y={y} width="220" height="114" rx="14" fill="none" stroke="#1C2336" strokeWidth="2" />
                {Array.from({ length: b }).map((_, i) => (
                  <circle key={i} cx={384 + (i % 4) * 46} cy={y + 38 + Math.floor(i / 4) * 42} r="15" fill="none" stroke="#1C2336" strokeWidth="2.5" />
                ))}
                <text x="598" y={y + 68} textAnchor="middle" fill="#1C2336" fontSize="38" fontWeight="700">=</text>
                <rect x="626" y={y + 18} width="92" height="78" rx="12" fill="none" stroke="#1C2336" strokeWidth="2.5" strokeDasharray="5 4" />
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "simple-subtraction" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Cross out (X) the circles taken away, then count what is left!", "घटाई गई संख्या के बराबर गोलों पर X लगाएँ और बचे हुए गिनें!", mode)}
          </text>
          {[
            [4, 1],
            [5, 2],
            [6, 3],
            [7, 2],
            [8, 4],
          ].map(([total, minus], idx) => {
            const y = 245 + idx * 148;
            return (
              <g key={idx}>
                <rect x="74" y={y} width="646" height="116" rx="14" fill="none" stroke="#1C2336" strokeWidth="2" />
                <text x="108" y={y + 42} fill="#1C2336" fontSize="26" fontWeight="700">{total} − {minus} =</text>
                <rect x="218" y={y + 12} width="72" height="46" rx="8" fill="none" stroke="#1C2336" strokeWidth="2" strokeDasharray="4 4" />
                {Array.from({ length: total }).map((_, i) => (
                  <circle key={i} cx={120 + i * 68} cy={y + 84} r="20" fill="none" stroke="#1C2336" strokeWidth="2.5" />
                ))}
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "clock-time" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Read the hour (short) and minute (long) hands. Write the time!", "छोटी और बड़ी सुई देखकर सही समय नीचे लिखें!", mode)}
          </text>
          {[
            { h: 3, m: 0 },
            { h: 7, m: 0 },
            { h: 9, m: 30 },
            { h: 5, m: 30 },
          ].map((clk, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const cx = 232 + col * 330;
            const cy = 370 + row * 340;
            const minuteAngle = (clk.m / 60) * 2 * Math.PI - Math.PI / 2;
            const hourAngle = ((clk.h + clk.m / 60) / 12) * 2 * Math.PI - Math.PI / 2;
            return (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="102" fill="none" stroke="#1C2336" strokeWidth="3.5" />
                {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n, ni) => {
                  const a = (ni / 12) * 2 * Math.PI - Math.PI / 2;
                  return (
                    <text key={n} x={cx + Math.cos(a) * 80} y={cy + Math.sin(a) * 80 + 6} textAnchor="middle" fill="#1C2336" fontSize="17" fontWeight="700">
                      {n}
                    </text>
                  );
                })}
                <line x1={cx} y1={cy} x2={cx + Math.cos(hourAngle) * 48} y2={cy + Math.sin(hourAngle) * 48} stroke="#1C2336" strokeWidth="6" strokeLinecap="round" />
                <line x1={cx} y1={cy} x2={cx + Math.cos(minuteAngle) * 68} y2={cy + Math.sin(minuteAngle) * 68} stroke="#1C2336" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx={cx} cy={cy} r="6" fill="#1C2336" />
                <rect x={cx - 72} y={cy + 124} width="144" height="44" rx="8" fill="none" stroke="#1C2336" strokeWidth="2" strokeDasharray="5 4" />
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "odd-one-out" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Circle the ONE shape that is different in each row!", "हर पंक्ति में जो एक आकार अलग है उस पर गोला लगाएँ!", mode)}
          </text>
          {[
            ["circle", "circle", "triangle", "circle"],
            ["square", "circle", "square", "square"],
            ["diamond", "diamond", "diamond", "star"],
            ["triangle", "triangle", "square", "triangle"],
            ["star", "circle", "star", "star"],
          ].map((row, ri) => {
            const y = 290 + ri * 145;
            return (
              <g key={ri}>
                <line x1="74" y1={y + 56} x2="720" y2={y + 56} stroke="#DCE1EC" strokeWidth="1.5" />
                {row.map((s, ci) => {
                  const cx = 148 + ci * 166;
                  if (s === "circle") return <circle key={ci} cx={cx} cy={y} r="32" fill="none" stroke="#1C2336" strokeWidth="3" />;
                  if (s === "square") return <rect key={ci} x={cx - 30} y={y - 30} width="60" height="60" rx="6" fill="none" stroke="#1C2336" strokeWidth="3" />;
                  if (s === "triangle") return <path key={ci} d={`M${cx} ${y - 34} L${cx + 34} ${y + 28} L${cx - 34} ${y + 28} Z`} fill="none" stroke="#1C2336" strokeWidth="3" />;
                  if (s === "diamond") return <path key={ci} d={`M${cx} ${y - 34} L${cx + 32} ${y} L${cx} ${y + 34} L${cx - 32} ${y} Z`} fill="none" stroke="#1C2336" strokeWidth="3" />;
                  return <path key={ci} d={`M${cx} ${y - 34} L${cx + 10} ${y - 10} L${cx + 34} ${y - 8} L${cx + 16} ${y + 9} L${cx + 21} ${y + 32} L${cx} ${y + 19} L${cx - 21} ${y + 32} L${cx - 16} ${y + 9} L${cx - 34} ${y - 8} L${cx - 10} ${y - 10} Z`} fill="none" stroke="#1C2336" strokeWidth="2.8" />;
                })}
              </g>
            );
          })}
        </g>
      )}

      {worksheet.kind === "india-seasons-evs" && (
        <g>
          <text x="397" y="196" textAnchor="middle" fill="#525B70" fontSize="16">
            {getLabel("Match each Indian season to what we use or enjoy!", "भारत के हर मौसम को सही वस्तु या आनंद से मिलाएँ!", mode)}
          </text>
          {[
            { left: getLabel("Summer (गर्मी)", "गर्मी (Summer)", mode), right: getLabel("Umbrella & Raincoat", "छाता और रेनकोट", mode) },
            { left: getLabel("Monsoon (बारिश)", "बारिश (Monsoon)", mode), right: getLabel("Woolen Sweater & Cap", "ऊनी स्वेटर और टोपी", mode) },
            { left: getLabel("Winter (सर्दी)", "सर्दी (Winter)", mode), right: getLabel("Mango & Cotton Clothes", "आम और सूती कपड़े", mode) },
          ].map((row, idx) => {
            const y = 310 + idx * 168;
            return (
              <g key={row.left}>
                <rect x="82" y={y - 42} width="248" height="84" rx="14" fill="none" stroke="#1C2336" strokeWidth="2.5" />
                <text x="206" y={y + 8} textAnchor="middle" fill="#1C2336" fontSize="21" fontWeight="700">{row.left}</text>
                <circle cx="352" cy={y} r="7" fill="#1C2336" />
                <circle cx="442" cy={y} r="7" fill="#1C2336" />
                <rect x="464" y={y - 42} width="248" height="84" rx="14" fill="none" stroke="#1C2336" strokeWidth="2.5" />
                <text x="588" y={y + 8} textAnchor="middle" fill="#1C2336" fontSize="18" fontWeight="700">{row.right}</text>
              </g>
            );
          })}
          <rect x="82" y="756" width="630" height="220" rx="16" fill="none" stroke="#1C2336" strokeWidth="2" strokeDasharray="6 4" />
          <text x="108" y="794" fill="#525B70" fontSize="16" fontWeight="700">
            {getLabel("Draw your favorite season and what you love eating in it:", "अपना पसंदीदा मौसम और उस मौसम का पसंदीदा खाना बनाएँ:", mode)}
          </text>
        </g>
      )}

      {/* Footer */}
      <line x1="68" y1="1018" x2="726" y2="1018" stroke="#CBD2DF" strokeWidth="1.5" />
      <text x="397" y="1050" textAnchor="middle" fill="#525B70" fontSize="13" fontFamily="sans-serif">
        Kids Fun Activities • Play • Learn • Create • Explore • हर दिन कुछ नया सीखो, खेलो और बनाओ!
      </text>
    </svg>
  );
}
