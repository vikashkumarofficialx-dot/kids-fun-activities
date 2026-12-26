import type { BridgeChallenge } from "./types";

export const BRIDGES: BridgeChallenge[] = [
  {
    id: "bridge-varnamala",
    slug: "kitchen-letter-hunt",
    screenTrigger: {
      en: "Finished Varnamala & Phonics Match",
      hi: "वर्णमाला और ध्वनि खेल पूरा किया",
    },
    title: {
      en: "Kitchen Sound & Letter Hunt",
      hi: "रसोई में अक्षर और आवाज़ की खोज",
    },
    offlineMission: {
      en: "Walk to the kitchen and find 3 safe items starting with the same sound you just matched (like चम्मच, कटोरी, or Spoon, Bowl).",
      hi: "रसोई में जाकर 3 सुरक्षित चीज़ें ढूँढें जिनका नाम उसी अक्षर से शुरू होता है जो अभी आपने मिलाया।",
    },
    durationMinutes: 10,
    ages: ["4-5", "5-6", "6-8"],
    materials: ["none"],
    steps: [
      {
        en: "Pick one favorite letter or Hindi swar from the game (e.g. अ, क, म or B, S, P).",
        hi: "खेल से अपना एक पसंदीदा अक्षर चुनें (जैसे अ, क, म या B, S, P)।",
      },
      {
        en: "Walk around the room together and spot 3 things starting with that sound.",
        hi: "कमरे में साथ घूमकर उस आवाज़ से शुरू होने वाली 3 चीज़ें ढूँढें।",
      },
      {
        en: "Place them gently on the table and tap each one like a proud presenter!",
        hi: "उन्हें मेज़ पर रखें और हर चीज़ का नाम ज़ोर से बोलकर सुनाएँ!",
      },
    ],
    transitionTip: {
      en: "“You unlocked the Sound Detective level! Phone goes to sleep while we hunt for real clues.”",
      hi: "“तुमने आवाज़ जासूस लेवल खोल लिया! अब फ़ोन आराम करेगा और हम असली सुराग ढूँढेंगे।”",
    },
    linkedGameSlug: "varnamala-match",
    pillar: "learn",
  },
  {
    id: "bridge-ginti",
    slug: "home-bazaar-count",
    screenTrigger: {
      en: "Finished Ginti Bazaar",
      hi: "गिनती बाज़ार खेल पूरा किया",
    },
    title: {
      en: "Real Mini Sabzi / Snack Shop",
      hi: "घर का असली मिनी सब्ज़ी / नाश्ता बाज़ार",
    },
    offlineMission: {
      en: "Set up a 5-minute shop with 5 real spoons, fruits, or biscuits and 'buy' them by counting out loud in English and Hindi.",
      hi: "5 चम्मच, फल या बिस्कुट के साथ 5 मिनट की दुकान लगाएँ और हिंदी व अंग्रेज़ी में गिनकर ख़रीददारी करें।",
    },
    durationMinutes: 10,
    ages: ["4-5", "5-6", "6-8"],
    materials: ["steel-dabba"],
    steps: [
      {
        en: "Arrange 3 to 5 kitchen items (spoons, cups, onions, or apples) in a neat row.",
        hi: "रसोई की 3 से 5 चीज़ें (चम्मच, कप, प्याज़ या सेब) एक कतार में सजाएँ।",
      },
      {
        en: "Use bottle caps or small paper circles as 'play coins'.",
        hi: "बोतल के ढक्कन या कागज़ के छोटे गोल टुकड़े 'नकली सिक्के' बनाएँ।",
      },
      {
        en: "Take turns being shopkeeper and customer — count slowly: एक, दो, तीन!",
        hi: "बारी-बारी से दुकानदार और ग्राहक बनें — धीरे-धीरे गिनें: एक, दो, तीन!",
      },
    ],
    transitionTip: {
      en: "“Your digital basket is full! Let's open our real kitchen shop for 10 minutes.”",
      hi: "“तुम्हारी डिजिटल टोकरी भर गई! चलो अब 10 मिनट के लिए असली रसोई की दुकान खोलते हैं।”",
    },
    linkedGameSlug: "ginti-bazaar",
    pillar: "play",
  },
  {
    id: "bridge-rangoli",
    slug: "floor-pattern-builder",
    screenTrigger: {
      en: "Finished Rangoli Pattern & Symmetry",
      hi: "रंगोली पैटर्न और समरूपता खेल पूरा किया",
    },
    title: {
      en: "Living Room Rangoli Pattern",
      hi: "कमरे में चीज़ों की रंगोली पैटर्न",
    },
    offlineMission: {
      en: "Make a repeating real-world pattern on the floor using spoons, bangles, leaves, or bottle caps!",
      hi: "फ़र्श पर चम्मच, चूड़ियों, पत्तों या ढक्कनों से एक दोहराता हुआ सुंदर पैटर्न बनाएँ!",
    },
    durationMinutes: 12,
    ages: ["4-5", "5-6", "6-8"],
    materials: ["bottle-caps", "leaves-twigs"],
    steps: [
      {
        en: "Gather two kinds of safe objects (e.g., 5 spoons + 5 lids, or red + green caps).",
        hi: "दो तरह की सुरक्षित चीज़ें इकट्ठी करें (जैसे 5 चम्मच + 5 ढक्कन)।",
      },
      {
        en: "Start a simple pattern: spoon, lid, spoon, lid — let your child continue it.",
        hi: "आसान पैटर्न शुरू करें: चम्मच, ढक्कन, चम्मच, ढक्कन — अब बच्चा इसे आगे बढ़ाएगा।",
      },
      {
        en: "Try a circle 'rangoli' radiating from one central cup or flower!",
        hi: "बीच में एक कप या फूल रखकर चारों ओर गोल 'रंगोली' बनाएँ!",
      },
    ],
    transitionTip: {
      en: "“Let's see if our floor rangoli looks even prettier than the screen!”",
      hi: "“देखते हैं कि हमारी फ़र्श वाली रंगोली स्क्रीन से भी ज़्यादा सुंदर बनती है या नहीं!”",
    },
    linkedGameSlug: "rangoli-symmetry",
    pillar: "create",
  },
  {
    id: "bridge-jungle",
    slug: "animal-walk-parade",
    screenTrigger: {
      en: "Finished Jungle Memory Match",
      hi: "जंगल मेमोरी मैच खेल पूरा किया",
    },
    title: {
      en: "Indian Animal Walk Parade",
      hi: "भारतीय जानवरों की मज़ेदार चाल परेड",
    },
    offlineMission: {
      en: "Act out 4 animals from the game: slow elephant stomp, proud peacock dance, leaping tiger, and quiet monkey freeze!",
      hi: "खेल के 4 जानवरों की नकल करें: हाथी की चाल, मोर का नाच, बाघ की छलांग और बंदर की मस्ती!",
    },
    durationMinutes: 8,
    ages: ["4-5", "5-6", "6-8"],
    materials: ["none"],
    steps: [
      {
        en: "Clear a small safe walking lane across the living room or hallway.",
        hi: "कमरे या गलियारे में चलने के लिए थोड़ी खुली जगह बनाएँ।",
      },
      {
        en: "Call out an animal name in Hindi or English — your child moves like it.",
        hi: "हिंदी या अंग्रेज़ी में एक जानवर का नाम बोलें — बच्चा उसकी तरह चलेगा।",
      },
      {
        en: "Finish with a calm 'sleeping lion' stretch and 3 slow deep breaths!",
        hi: "अंत में शांत 'सोते हुए शेर' की तरह 3 गहरी साँसें लेकर समाप्त करें!",
      },
    ],
    transitionTip: {
      en: "“You remembered every animal pair! Now wake up your legs and show me the peacock walk!”",
      hi: "“तुम्हें हर जानवर की जोड़ी याद थी! अब उठकर मोर की चाल दिखाओ!”",
    },
    linkedGameSlug: "jungle-memory",
    pillar: "explore",
  },
  {
    id: "bridge-cartoon",
    slug: "act-the-ending",
    screenTrigger: {
      en: "After watching a 15-min cartoon",
      hi: "15 मिनट का कार्टून देखने के बाद",
    },
    title: {
      en: "Invent a New Cartoon Ending",
      hi: "कार्टून का नया अंत बनाओ और निभाओ",
    },
    offlineMission: {
      en: "Put the screen down and draw or act out what happened 5 minutes AFTER the cartoon ended.",
      hi: "स्क्रीन रखकर बताएँ या चित्र बनाएँ कि कार्टून खत्म होने के 5 मिनट बाद क्या हुआ।",
    },
    durationMinutes: 10,
    ages: ["4-5", "5-6", "6-8"],
    materials: ["paper", "crayons"],
    steps: [
      {
        en: "Ask: 'What do you think the hero ate for dinner right after?'",
        hi: "पूछें: 'कार्टून खत्म होने के बाद हीरो ने खाने में क्या खाया होगा?'",
      },
      {
        en: "Sketch a quick 1-page comic frame together or act it out with pillows.",
        hi: "साथ में एक पन्ने का कॉमिक चित्र बनाएँ या तकियों के साथ अभिनय करें।",
      },
      {
        en: "Stick it on the fridge or share the silly ending at dinner!",
        hi: "इसे फ़्रिज पर लगाएँ या रात के खाने पर सबको सुनाएँ!",
      },
    ],
    transitionTip: {
      en: "“That episode paused — now you are the director of Episode 2!”",
      hi: "“यह एपिसोड पूरा हुआ — अब तुम अगले एपिसोड के निर्देशक हो!”",
    },
    pillar: "create",
  },
  {
    id: "bridge-music",
    slug: "kitchen-rhythm-echo",
    screenTrigger: {
      en: "After watching a kids song / rhyme",
      hi: "बच्चों का गाना या कविता सुनने के बाद",
    },
    title: {
      en: "Steel Dabba Rhythm Echo",
      hi: "स्टील डब्बा ताल दोहराव",
    },
    offlineMission: {
      en: "Turn off the video and tap the song's beat softly on two steel dabbas using wooden spoons or fingers.",
      hi: "वीडियो बंद करें और स्टील के दो डब्बों पर हल्के हाथों से उस गाने की ताल बजाएँ।",
    },
    durationMinutes: 8,
    ages: ["4-5", "5-6"],
    materials: ["steel-dabba"],
    steps: [
      {
        en: "Tap a simple 3-beat pattern (tap-tap-pause) with your fingertips.",
        hi: "अपनी उंगलियों से एक सरल 3-ताल पैटर्न बजाएँ (टक-टक-रुकें)।",
      },
      {
        en: "Your child echoes it back immediately.",
        hi: "बच्चा तुरंत वही ताल दोहराएगा।",
      },
      {
        en: "Swap roles — let your child invent the beat for you to copy!",
        hi: "अब बारी बदलें — बच्चा ताल बनाएगा और आप नकल करेंगे!",
      },
    ],
    transitionTip: {
      en: "“Our ears heard the rhythm — now let's make it with our own hands!”",
      hi: "“कानों ने ताल सुन ली — अब अपने हाथों से वही धुन बनाते हैं!”",
    },
    pillar: "play",
  },
  {
    id: "bridge-science",
    slug: "balcony-weather-watch",
    screenTrigger: {
      en: "After a science / nature clip",
      hi: "विज्ञान या प्रकृति का वीडियो देखने के बाद",
    },
    title: {
      en: "Balcony Sky & Wind Check",
      hi: "बालकनी से आसमान और हवा की जाँच",
    },
    offlineMission: {
      en: "Step to the window or balcony for 5 minutes: count clouds, feel wind direction, and name 2 sounds outside.",
      hi: "5 मिनट बालकनी या खिड़की पर खड़े होकर बादल गिनें, हवा की दिशा पहचानें और बाहर की 2 आवाज़ें सुनें।",
    },
    durationMinutes: 10,
    ages: ["4-5", "5-6", "6-8"],
    materials: ["none"],
    steps: [
      {
        en: "Stand near a breezy window or balcony safely with a parent.",
        hi: "माता-पिता के साथ सुरक्षित तरीके से खिड़की या बालकनी के पास खड़े हों।",
      },
      {
        en: "Close eyes for 20 seconds and count every sound (bird, horn, breeze, bell).",
        hi: "20 सेकंड आँखें बंद करके हर आवाज़ गिनें (पक्षी, हॉर्न, हवा, घंटी)।",
      },
      {
        en: "Look at one cloud and give it a funny animal name!",
        hi: "एक बादल को देखें और उसे किसी मज़ेदार जानवर का नाम दें!",
      },
    ],
    transitionTip: {
      en: "“Real scientists check outside! Let's look at today's sky together.”",
      hi: "“असली वैज्ञानिक बाहर देखकर जाँचते हैं! चलो आज का आसमान देखते हैं।”",
    },
    pillar: "explore",
  },
  {
    id: "bridge-story",
    slug: "sock-puppet-retell",
    screenTrigger: {
      en: "After reading a digital story or video",
      hi: "डिजिटल कहानी देखने या सुनने के बाद",
    },
    title: {
      en: "Hand-Shadow Story Retell",
      hi: "हाथ की परछाई से कहानी सुनाओ",
    },
    offlineMission: {
      en: "Dim one room light, use a torch against a blank wall, and retell the story with hand shadows or stuffed toys.",
      hi: "हल्की रोशनी में दीवार पर टॉर्च डालकर हाथों की परछाई से वही कहानी अपने शब्दों में सुनाएँ।",
    },
    durationMinutes: 12,
    ages: ["5-6", "6-8"],
    materials: ["none"],
    steps: [
      {
        en: "Shine a phone flashlight (or lamp) safely away from eyes onto a wall.",
        hi: "टॉर्च या लैंप को आँखों से दूर रखते हुए सादी दीवार पर चमकाएँ।",
      },
      {
        en: "Make a bird flap or dog bark shadow with two hands.",
        hi: "दोनों हाथों से उड़ती चिड़िया या कुत्ते की परछाई बनाएँ।",
      },
      {
        en: "Ask your child to narrate one funny line in Hindi or English!",
        hi: "बच्चे से हिंदी या अंग्रेज़ी में कहानी की एक मज़ेदार लाइन बोलने को कहें!",
      },
    ],
    transitionTip: {
      en: "“Screen stories are cool, wait till you see your giant shadow on the wall!”",
      hi: "“स्क्रीन की कहानी अच्छी थी, अब दीवार पर अपनी बड़ी परछाई देखो!”",
    },
    pillar: "play",
  },
];
