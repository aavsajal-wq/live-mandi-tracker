/* ==========================================================================
   लाइव मंडी भाव ट्रैकर (Live Mandi Price Tracker) - Vanilla JS Core
   Includes: 23 Languages (English + 22 Scheduled Indian Languages),
   Mandi Tracker, Crop Symptom Checker, Fertilizer Calculator, AI Kisan Mitra
   ========================================================================== */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. 23 LANGUAGES SUPPORT (English + 22 Indian Scheduled Languages)
  // --------------------------------------------------------------------------
  const LANGUAGES = [
    { code: "hi", name: "हिन्दी (Hindi)", dir: "ltr" },
    { code: "en", name: "English", dir: "ltr" },
    { code: "bn", name: "বাংলা (Bengali)", dir: "ltr" },
    { code: "te", name: "తెలుగు (Telugu)", dir: "ltr" },
    { code: "mr", name: "मराठी (Marathi)", dir: "ltr" },
    { code: "ta", name: "தமிழ் (Tamil)", dir: "ltr" },
    { code: "ur", name: "اردو (Urdu)", dir: "rtl" },
    { code: "gu", name: "ગુજરાતી (Gujarati)", dir: "ltr" },
    { code: "kn", name: "ಕನ್ನಡ (Kannada)", dir: "ltr" },
    { code: "or", name: "ଓଡ଼ିଆ (Odia)", dir: "ltr" },
    { code: "ml", name: "മലയാളം (Malayalam)", dir: "ltr" },
    { code: "pa", name: "ਪੰਜਾਬੀ (Punjabi)", dir: "ltr" },
    { code: "as", name: "অসমীয়া (Assamese)", dir: "ltr" },
    { code: "mai", name: "मैथिली (Maithili)", dir: "ltr" },
    { code: "sat", name: "ᱥᱟᱱᱛᱟᱲᱤ (Santali)", dir: "ltr" },
    { code: "ks", name: "कॉशुर / كٲشُر (Kashmiri)", dir: "ltr" },
    { code: "ne", name: "नेपाली (Nepali)", dir: "ltr" },
    { code: "kok", name: "कोंकणी (Konkani)", dir: "ltr" },
    { code: "sd", name: "सिन्धी / سنڌي (Sindhi)", dir: "ltr" },
    { code: "doi", name: "डोगरी (Dogri)", dir: "ltr" },
    { code: "mni", name: "মৈতৈলোন্ (Manipuri)", dir: "ltr" },
    { code: "brx", name: "बर' (Bodo)", dir: "ltr" },
    { code: "sa", name: "संस्कृतम् (Sanskrit)", dir: "ltr" }
  ];

  const I18N = {
    hi: {
      liveTickerLabel: "मंडी अपडेट",
      appTitle: "लाइव मंडी भाव ट्रैकर",
      appSubtitle: "किसान स्मार्ट पोर्टल • भाव, फसल डॉक्टर, खाद कैलकुलेटर और AI मित्र",
      aiSettingsBtn: "AI / लाइव सेटिंग",
      tabMandi: "लाइव मंडी भाव",
      tabDoctor: "स्मार्ट फसल डॉक्टर",
      tabCalc: "खाद व सिंचाई कैलकुलेटर",
      tabAI: "AI कृषि सलाहकार",
      statCrops: "प्रमुख फसलें",
      statLangs: "भारतीय भाषाएँ + English",
      statMode: "ऑफलाइन + लाइव लिंक मोड",
      mandiHeading: "आज का लाइव मंडी भाव खोजें",
      mandiSubheading: "फसल और राज्य/शहर का नाम डालें और ताज़ा भाव व आधिकारिक सोर्स लिंक देखें",
      labelCrop: "फसल का नाम (Crop)",
      labelState: "राज्य (State)",
      labelCity: "मंडी / शहर (Mandi / City)",
      btnSearchPrice: "भाव देखें",
      popularCrops: "लोकप्रिय खोज:",
      allMandisTitle: "प्रमुख मंडियों के ताज़ा भाव (संदर्भ तालिका)",
      allMandisSub: "किसी भी फसल पर क्लिक करके उसका पूरा विश्लेषण और सोर्स लिंक देखें",
      colCrop: "फसल",
      colMandi: "मंडी / राज्य",
      colMin: "न्यूनतम (₹/क्विं.)",
      colMax: "अधिकतम (₹/क्विं.)",
      colModal: "मॉडल भाव (₹/क्विं.)",
      colTrend: "बदलाव",
      colAction: "विवरण",
      doctorHeading: "स्मार्ट फसल डॉक्टर (Crop Symptom Checker)",
      doctorSubheading: "पत्ती के रंग, धब्बों और लक्षणों को चुनकर तुरंत रोग पहचानें",
      docSelectCrop: "1. फसल चुनें",
      docSelectPart: "2. प्रभावित हिस्सा चुनें",
      docSelectColor: "3. पत्ती का रंग या मुख्य धब्बा पहचानें",
      btnDiagnose: "रोग की जांच करें",
      calcHeading: "खाद और सिंचाई कैलकुलेटर",
      calcSubheading: "बीघा या एकड़ के अनुसार सटीक खाद (NPK), बैग और पानी की गणना",
      calcSelectCrop: "फसल चुनें",
      calcArea: "खेत का क्षेत्रफल",
      calcUnit: "इकाई (Unit)",
      calcSoil: "मिट्टी की उर्वरता",
      calcIrrigation: "सिंचाई प्रणाली",
      btnCalculate: "खाद व पानी की गणना करें",
      aiHeading: "AI कृषि सलाहकार (किसान मित्र)",
      aiSubheading: "खेती, MSP, मौसम, बीज, कीट और सरकारी योजनाओं से जुड़ा कोई भी सवाल पूछें",
      btnSend: "पूछें",
      footerNote: "नोट: ऑफलाइन मोड में संदर्भ मंडी भाव दिखाए जाते हैं। ताज़ा सरकारी मंडी भाव के लिए प्रत्येक परिणाम के साथ दिए गए Agmarknet / e-NAM लाइव लिंक का उपयोग करें।",
      modalHeading: "लाइव AI वेब सर्च सेटिंग (वैकल्पिक)"
    },
    en: {
      liveTickerLabel: "MANDI PULSE",
      appTitle: "Live Mandi Price Tracker",
      appSubtitle: "Smart Kisan Portal • Live Rates, Crop Doctor, Fertilizer Calculator & AI Mitra",
      aiSettingsBtn: "AI / Live Setup",
      tabMandi: "Live Mandi Rates",
      tabDoctor: "Smart Crop Doctor",
      tabCalc: "Fertilizer & Water Calc",
      tabAI: "AI Kisan Mitra",
      statCrops: "Major Crops",
      statLangs: "22 Indian Languages + EN",
      statMode: "Offline + Live Links",
      mandiHeading: "Search Today's Mandi Prices",
      mandiSubheading: "Enter crop & state/city to view market rates and verified government source links",
      labelCrop: "Crop Name",
      labelState: "State",
      labelCity: "Mandi / City",
      btnSearchPrice: "Check Price",
      popularCrops: "Popular Searches:",
      allMandisTitle: "Major Mandis Reference Board",
      allMandisSub: "Click any row to view price range analysis and live Agmarknet / e-NAM links",
      colCrop: "Crop",
      colMandi: "Mandi / State",
      colMin: "Min (₹/Qtl)",
      colMax: "Max (₹/Qtl)",
      colModal: "Modal (₹/Qtl)",
      colTrend: "Trend",
      colAction: "Action",
      doctorHeading: "Smart Crop Doctor (Symptom Checker)",
      doctorSubheading: "Diagnose plant diseases by leaf color, spots, and plant part without external tools",
      docSelectCrop: "1. Select Crop",
      docSelectPart: "2. Select Affected Part",
      docSelectColor: "3. Select Leaf Color / Symptom Pattern",
      btnDiagnose: "Diagnose Disease",
      calcHeading: "Fertilizer & Irrigation Calculator",
      calcSubheading: "Calculate exact Urea, DAP, MOP bags, water requirement & yield by Acre or Bigha",
      calcSelectCrop: "Select Crop",
      calcArea: "Land Area",
      calcUnit: "Unit",
      calcSoil: "Soil Fertility",
      calcIrrigation: "Irrigation Method",
      btnCalculate: "Calculate Dose & Water",
      aiHeading: "AI Kisan Mitra (Agri Advisor)",
      aiSubheading: "Ask any question about farming, MSP, pests, seeds, or government schemes",
      btnSend: "Ask",
      footerNote: "Note: Offline mode shows reference mandi rates. Use the Agmarknet / e-NAM live links provided with each result for real-time official rates.",
      modalHeading: "Live AI Web Search Settings (Optional)"
    },
    bn: {
      liveTickerLabel: "মান্ডি আপডেট",
      appTitle: "লাইভ মান্ডি দাম ট্র্যাকার",
      appSubtitle: "স্মার্ট কৃষক পোর্টাল • বাজার দর, ফসল ডাক্তার, সার ক্যালকুলেটর ও AI মিত্র",
      aiSettingsBtn: "AI / লাইভ সেটিংস",
      tabMandi: "লাইভ মান্ডি দর",
      tabDoctor: "স্মার্ট ফসল ডাক্তার",
      tabCalc: "সার ও সেচ ক্যালকুলেটর",
      tabAI: "AI কৃষি পরামর্শদাতা",
      mandiHeading: "আজকের মান্ডি বাজার দর খুঁজুন",
      btnSearchPrice: "দাম দেখুন",
      doctorHeading: "স্মার্ট ফসল ডাক্তার",
      btnDiagnose: "রোগ পরীক্ষা করুন",
      calcHeading: "সার ও সেচ ক্যালকুলেটর",
      btnCalculate: "হিসাব করুন",
      aiHeading: "AI কৃষি পরামর্শদাতা",
      btnSend: "জিজ্ঞাসা করুন"
    },
    te: {
      liveTickerLabel: "మండి అప్డేట్",
      appTitle: "లైవ్ మండి ధరల ట్రాకర్",
      appSubtitle: "రైతు స్మార్ట్ పోర్టల్ • మార్కెట్ ధరలు, పంట డాక్టర్, ఎరువుల కాలిక్యులేటర్",
      aiSettingsBtn: "AI / లైవ్ సెట్టింగ్",
      tabMandi: "లైవ్ మండి ధరలు",
      tabDoctor: "స్మార్ట్ పంట డాక్టర్",
      tabCalc: "ఎరువు & నీటి కాలిక్యులేటర్",
      tabAI: "AI వ్యవసాయ సలహాదారు",
      mandiHeading: "నేటి మండి ధరలను వెతకండి",
      btnSearchPrice: "ధర చూడండి",
      doctorHeading: "స్మార్ట్ పంట డాక్టర్",
      btnDiagnose: "వ్యాధిని గుర్తించండి",
      calcHeading: "ఎరువు మరియు నీటిపారుదల కాలిక్యులేటర్",
      btnCalculate: "లెక్కించండి",
      aiHeading: "AI కిసాన్ మిత్ర",
      btnSend: "అడగండి"
    },
    mr: {
      liveTickerLabel: "बाजारभाव अपडेट",
      appTitle: "लाईव्ह मंडी भाव ट्रॅकर",
      appSubtitle: "शेतकरी स्मार्ट पोर्टल • बाजारभाव, पीक डॉक्टर, खत कॅल्क्युलेटर आणि AI मित्र",
      aiSettingsBtn: "AI / लाईव्ह सेटिंग",
      tabMandi: "लाईव्ह मंडी भाव",
      tabDoctor: "स्मार्ट पीक डॉक्टर",
      tabCalc: "खत व सिंचन कॅल्क्युलेटर",
      tabAI: "AI कृषी सल्लागार",
      mandiHeading: "आजचे ताजे बाजारभाव शोधा",
      btnSearchPrice: "भाव पहा",
      doctorHeading: "स्मार्ट पीक डॉक्टर",
      btnDiagnose: "रोगाची तपासणी करा",
      calcHeading: "खत आणि सिंचन कॅल्क्युलेटर",
      btnCalculate: "गणना करा",
      aiHeading: "AI कृषी सल्लागार",
      btnSend: "विचारा"
    },
    ta: {
      liveTickerLabel: "மண்டி தகவல்",
      appTitle: "நேரடி மண்டி விலை கண்காணிப்பி",
      appSubtitle: "உழவர் ஸ்மார்ட் தளம் • சந்தை விலை, பயிர் மருத்துவர், உரக் கணிப்பான்",
      aiSettingsBtn: "AI அமைப்பு",
      tabMandi: "நேரடி மண்டி விலை",
      tabDoctor: "பயிர் மருத்துவர்",
      tabCalc: "உரம் & நீர் கணிப்பான்",
      tabAI: "AI உழவர் நண்பன்",
      mandiHeading: "இன்றைய மண்டி விலையைத் தேடுங்கள்",
      btnSearchPrice: "விலை பார்க்க",
      doctorHeading: "ஸ்மார்ட் பயிர் மருத்துவர்",
      btnDiagnose: "நோய் கண்டறியவும்",
      calcHeading: "உரம் மற்றும் பாசனக் கணிப்பான்",
      btnCalculate: "கணக்கிடு",
      aiHeading: "AI வேளாண் ஆலோசகர்",
      btnSend: "கேட்கவும்"
    },
    ur: {
      liveTickerLabel: "منڈی اپڈیٹ",
      appTitle: "لائیو منڈی بھاؤ ٹریکر",
      appSubtitle: "کسان اسمارٹ پورٹل • تازہ منڈی ریٹ، فصل ڈاکٹر، کھاد کیلکولیٹر اور AI مشیر",
      aiSettingsBtn: "AI سیٹنگز",
      tabMandi: "لائیو منڈی بھاؤ",
      tabDoctor: "اسمارٹ فصل ڈاکٹر",
      tabCalc: "کھاد اور آبپاشی کیلکولیٹر",
      tabAI: "AI زرعی مشیر",
      mandiHeading: "آج کے منڈی نرخ تلاش کریں",
      btnSearchPrice: "ریٹ دیکھیں",
      doctorHeading: "اسمارٹ فصل ڈاکٹر",
      btnDiagnose: "بیماری کی جانچ کریں",
      calcHeading: "کھاد اور آبپاشی کیلکولیٹر",
      btnCalculate: "حساب لگائیں",
      aiHeading: "AI کسان دوست",
      btnSend: "پوچھیں"
    },
    gu: {
      liveTickerLabel: "મંડી અપડેટ",
      appTitle: "લાઈવ મંડી ભાવ ટ્રેકર",
      appSubtitle: "કિસાન સ્માર્ટ પોર્ટલ • બજાર ભાવ, પાક ડૉક્ટર, ખાતર કેલ્ક્યુલેટર",
      aiSettingsBtn: "AI / લાઈવ સેટિંગ",
      tabMandi: "લાઈવ મંડી ભાવ",
      tabDoctor: "સ્માર્ટ પાક ડૉક્ટર",
      tabCalc: "ખાતર અને સિંચાઈ કેલ્ક્યુલેટર",
      tabAI: "AI કૃષિ સલાહકાર",
      mandiHeading: "આજના મંડી બજાર ભાવ શોધો",
      btnSearchPrice: "ભાવ જુઓ",
      doctorHeading: "સ્માર્ટ પાક ડૉક્ટર",
      btnDiagnose: "રોગની તપાસ કરો",
      calcHeading: "ખાતર અને સિંચાઈ કેલ્ક્યુલેટર",
      btnCalculate: "ગણતરી કરો",
      aiHeading: "AI કિસાન મિત્ર",
      btnSend: "પૂછો"
    },
    kn: {
      liveTickerLabel: "ಮಂಡಿ ಅಪ್‌ಡೇಟ್",
      appTitle: "ಲೈವ್ ಮಂಡಿ ಬೆಲೆ ಟ್ರ್ಯಾಕರ್",
      appSubtitle: "ರೈತ ಸ್ಮಾರ್ಟ್ ಪೋರ್ಟಲ್ • ಮಾರುಕಟ್ಟೆ ದರ, ಬೆಳೆ ವೈದ್ಯ, ಗೊಬ್ಬರ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
      aiSettingsBtn: "AI ಸೆಟ್ಟಿಂಗ್",
      tabMandi: "ಲೈವ್ ಮಂಡಿ ದರ",
      tabDoctor: "ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ವೈದ್ಯ",
      tabCalc: "ಗೊಬ್ಬರ ಮತ್ತು ನೀರಾವರಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
      tabAI: "AI ಕೃಷಿ ಸಲಹೆಗಾರ",
      mandiHeading: "ಇಂದಿನ ಮಂಡಿ ದರವನ್ನು ಹುಡುಕಿ",
      btnSearchPrice: "ದರ ನೋಡಿ",
      doctorHeading: "ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ವೈದ್ಯ",
      btnDiagnose: "ರೋಗ ಪತ್ತೆಹಚ್ಚಿ",
      calcHeading: "ಗೊಬ್ಬರ ಮತ್ತು ನೀರಾವರಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
      btnCalculate: "ಲೆಕ್ಕ ಹಾಕಿ",
      aiHeading: "AI ಕಿಸಾನ್ ಮಿತ್ರ",
      btnSend: "ಕೇಳಿ"
    },
    or: {
      liveTickerLabel: "ମଣ୍ଡି ଅପଡେଟ୍",
      appTitle: "ଲାଇଭ୍ ମଣ୍ଡି ଦର ଟ୍ରାକର୍",
      appSubtitle: "କୃଷକ ସ୍ମାର୍ଟ ପୋର୍ଟାଲ୍ • ବଜାର ଦର, ଫସଲ ଡାକ୍ତର, ସାର କ୍ୟାଲକୁଲେଟର୍",
      aiSettingsBtn: "AI ସେଟିଂ",
      tabMandi: "ଲାଇଭ୍ ମଣ୍ଡି ଦର",
      tabDoctor: "ସ୍ମାର୍ଟ ଫସଲ ଡାକ୍ତର",
      tabCalc: "ସାର ଓ ଜଳସେଚନ କ୍ୟାଲକୁଲେଟର୍",
      tabAI: "AI କୃଷି ପରାମର୍ଶଦାତା",
      mandiHeading: "ଆଜିର ମଣ୍ଡି ଦର ଖୋଜନ୍ତୁ",
      btnSearchPrice: "ଦର ଦେଖନ୍ତୁ",
      doctorHeading: "ସ୍ମାର୍ଟ ଫସଲ ଡାକ୍ତର",
      btnDiagnose: "ରୋଗ ପରୀକ୍ଷା କରନ୍ତୁ",
      calcHeading: "ସାର ଓ ଜଳସେଚନ କ୍ୟାଲକୁଲେଟର୍",
      btnCalculate: "ହିସାବ କରନ୍ତୁ",
      aiHeading: "AI କିସାନ ମିତ୍ର",
      btnSend: "ପଚାରନ୍ତୁ"
    },
    ml: {
      liveTickerLabel: "മണ്ടി വിവരങ്ങൾ",
      appTitle: "ലൈവ് മണ്ടി വില ട്രാക്കർ",
      appSubtitle: "കർഷക സ്മാർട്ട് പോർട്ടൽ • വിപണി വില, വിള ഡോക്ടർ, വളം കാൽക്കുലേറ്റർ",
      aiSettingsBtn: "AI ക്രമീകരണം",
      tabMandi: "ലൈവ് മണ്ടി വില",
      tabDoctor: "സ്മാർട്ട് വിള ഡോക്ടർ",
      tabCalc: "വളം & ജലസേചന കാൽക്കുലേറ്റർ",
      tabAI: "AI കൃഷി ഉപദേശകൻ",
      mandiHeading: "ഇന്നത്തെ മണ്ടി വില തിരയുക",
      btnSearchPrice: "വില കാണുക",
      doctorHeading: "സ്മാർട്ട് വിള ഡോക്ടർ",
      btnDiagnose: "രോഗം പരിശോധിക്കുക",
      calcHeading: "വളം & ജലസേചന കാൽക്കുലേറ്റർ",
      btnCalculate: "കണക്കാക്കുക",
      aiHeading: "AI കിസാൻ മിത്ര",
      btnSend: "ചോദിക്കുക"
    },
    pa: {
      liveTickerLabel: "ਮੰਡੀ ਅੱਪਡੇਟ",
      appTitle: "ਲਾਈਵ ਮੰਡੀ ਭਾਅ ਟਰੈਕਰ",
      appSubtitle: "ਕਿਸਾਨ ਸਮਾਰਟ ਪੋਰਟਲ • ਤਾਜ਼ਾ ਮੰਡੀ ਰੇਟ, ਫ਼ਸਲ ਡਾਕਟਰ, ਖਾਦ ਕੈਲਕੁਲੇਟਰ",
      aiSettingsBtn: "AI ਸੈਟਿੰਗ",
      tabMandi: "ਲਾਈਵ ਮੰਡੀ ਭਾਅ",
      tabDoctor: "ਸਮਾਰਟ ਫ਼ਸਲ ਡਾਕਟਰ",
      tabCalc: "ਖਾਦ ਅਤੇ ਸਿੰਚਾਈ ਕੈਲਕੁਲੇਟਰ",
      tabAI: "AI ਖੇਤੀਬਾੜੀ ਸਲਾਹਕਾਰ",
      mandiHeading: "ਅੱਜ ਦਾ ਮੰਡੀ ਭਾਅ ਖੋਜੋ",
      btnSearchPrice: "ਭਾਅ ਵੇਖੋ",
      doctorHeading: "ਸਮਾਰਟ ਫ਼ਸਲ ਡਾਕਟਰ",
      btnDiagnose: "ਬਿਮਾਰੀ ਦੀ ਜਾਂਚ ਕਰੋ",
      calcHeading: "ਖਾਦ ਅਤੇ ਸਿੰਚਾਈ ਕੈਲਕੁਲੇਟਰ",
      btnCalculate: "ਹਿਸਾਬ ਲਗਾਓ",
      aiHeading: "AI ਕਿਸਾਨ ਮਿੱਤਰ",
      btnSend: "ਪੁੱਛੋ"
    },
    as: {
      liveTickerLabel: "মণ্ডী আপডেট",
      appTitle: "লাইভ মণ্ডী দাম ট্ৰেকাৰ",
      appSubtitle: "কৃষক স্মাৰ্ট পৰ্টেল • বজাৰ দাম, শস্য চিকিৎসক, সাৰ কেলকুলেটৰ",
      aiSettingsBtn: "AI ছেটিংছ",
      tabMandi: "লাইভ মণ্ডী দাম",
      tabDoctor: "স্মাৰ্ট শস্য চিকিৎসক",
      tabCalc: "সাৰ আৰু জলসিঞ্চন কেলকুলেটৰ",
      tabAI: "AI কৃষি পৰামৰ্শদাতা",
      mandiHeading: "আজিৰ মণ্ডী দাম বিচাৰক",
      btnSearchPrice: "দাম চাওক",
      btnDiagnose: "ৰোগ পৰীক্ষা কৰক",
      btnCalculate: "হিচাপ কৰক",
      btnSend: "সোধক"
    },
    mai: {
      liveTickerLabel: "मंडी अपडेट",
      appTitle: "लाइव मंडी भाव ट्रैकर",
      appSubtitle: "किसान स्मार्ट पोर्टल • मंडी दर, फसल डॉक्टर, खाद कैलकुलेटर आ AI मित्र",
      tabMandi: "लाइव मंडी भाव",
      tabDoctor: "स्मार्ट फसल डॉक्टर",
      tabCalc: "खाद आ सिंचाई कैलकुलेटर",
      tabAI: "AI कृषि सलाहकार",
      mandiHeading: "आइ के मंडी भाव खोजू",
      btnSearchPrice: "भाव देखू",
      btnDiagnose: "रोगक जांच करू",
      btnCalculate: "गणना करू",
      btnSend: "पूछू"
    },
    sat: {
      liveTickerLabel: "ᱢᱟᱱᱰᱤ ᱠᱷᱚᱵᱚᱨ",
      appTitle: "ᱞᱟᱭᱤᱵᱷ ᱢᱟᱱᱰᱤ ᱫᱟᱢ ᱴᱨᱮᱠᱟᱨ",
      appSubtitle: "ᱪᱟᱹᱥᱤ ᱥᱢᱟᱨᱴ ᱯᱚᱨᱴᱟᱞ • ᱵᱟᱡᱟᱨ ᱫᱟᱢ, ᱪᱟᱥ ᱰᱟᱠᱛᱚᱨ, ᱥᱟᱨ ᱦᱤᱥᱟᱹᱵᱽ",
      tabMandi: "ᱞᱟᱭᱤᱵᱷ ᱢᱟᱱᱰᱤ ᱫᱟᱢ",
      tabDoctor: "ᱥᱢᱟᱨᱴ ᱪᱟᱥ ᱰᱟᱠᱛᱚᱨ",
      tabCalc: "ᱥᱟᱨ ᱟᱨ ᱫᱟᱜ ᱠᱮᱞᱠᱩᱞᱮᱴᱟᱨ",
      tabAI: "AI ᱪᱟᱥ ᱜᱚᱲᱚ",
      btnSearchPrice: "ᱫᱟᱢ ᱧᱮᱞ",
      btnDiagnose: "ᱟᱡᱟᱨ ᱛᱩᱱᱠᱷᱤ",
      btnCalculate: "ᱦᱤᱥᱟᱹᱵᱽ",
      btnSend: "ᱠᱩᱞᱤ"
    },
    ks: {
      liveTickerLabel: "منڈی خبر",
      appTitle: "لائیو منڈی نرخ ٹریکر",
      appSubtitle: "کسان اسمارٹ پورٹل • بازار نرخ، فصل ڈاکٹر، کھاد کیلکولیٹر",
      tabMandi: "لائیو منڈی نرخ",
      tabDoctor: "فصل ڈاکٹر",
      tabCalc: "کھاد کیلکولیٹر",
      tabAI: "AI زرعی مشیر",
      btnSearchPrice: "نرخ وچھو",
      btnSend: "پژھو"
    },
    ne: {
      liveTickerLabel: "मन्डी अपडेट",
      appTitle: "लाइभ मन्डी भाउ ट्र्याकर",
      appSubtitle: "किसान स्मार्ट पोर्टल • बजार भाउ, बाली डाक्टर, मल क्यालकुलेटर र AI मित्र",
      tabMandi: "लाइभ मन्डी भाउ",
      tabDoctor: "स्मार्ट बाली डाक्टर",
      tabCalc: "मल र सिंचाइ क्यालकुलेटर",
      tabAI: "AI कृषि सल्लाहकार",
      mandiHeading: "आजको मन्डी भाउ खोज्नुहोस्",
      btnSearchPrice: "भाउ हेर्नुहोस्",
      btnDiagnose: "रोग जाँच गर्नुहोस्",
      btnCalculate: "गणना गर्नुहोस्",
      btnSend: "सोध्नुहोस्"
    },
    kok: {
      liveTickerLabel: "मंडी अपडेट",
      appTitle: "लायव्ह मंडी दर ट्रॅकर",
      appSubtitle: "शेतकरी स्मार्ट पोर्टल • बाजार भाव, पीक डॉक्टर, सारें कॅल्क्युलेटर",
      tabMandi: "लायव्ह मंडी दर",
      tabDoctor: "स्मार्ट पीक डॉक्टर",
      tabCalc: "सारें आनी शिंपण कॅल्क्युलेटर",
      tabAI: "AI कृषी सल्लागार",
      btnSearchPrice: "दर पळयात",
      btnSend: "विचारात"
    },
    sd: {
      liveTickerLabel: "منڊي اپڊيٽ",
      appTitle: "لائيو منڊي اگهه ٽريڪر",
      appSubtitle: "هاري اسمارٽ پورٽل • منڊي ريٽ، فصل ڊاڪٽر، ڀاڻ ڪيلڪيوليٽر",
      tabMandi: "لائيو منڊي اگهه",
      tabDoctor: "فصل ڊاڪٽر",
      tabCalc: "ڀاڻ ۽ آبپاشي",
      tabAI: "AI زرعي صلاحڪار",
      btnSearchPrice: "اگهه ڏسو",
      btnSend: "پڇو"
    },
    doi: {
      liveTickerLabel: "मंडी अपडेट",
      appTitle: "लाइव मंडी भाव ट्रैकर",
      appSubtitle: "करसान स्मार्ट पोर्टल • मंडी भाव, फसल डॉक्टर, खाद कैलकुलेटर",
      tabMandi: "लाइव मंडी भाव",
      tabDoctor: "स्मार्ट फसल डॉक्टर",
      tabCalc: "खाद ते सिंचाई कैलकुलेटर",
      tabAI: "AI कृषि सलाहकार",
      btnSearchPrice: "भाव दिक्खो",
      btnSend: "पुच्छो"
    },
    mni: {
      liveTickerLabel: "মন্দি আপদেট",
      appTitle: "লাইভ মন্দি মমল ত্রেকর",
      appSubtitle: "লৌমী স্মার্ত পোর্তেল • বাজার মমল, মহৈ-মরোং ডাক্তর, হার কেলকুলেতর",
      tabMandi: "লাইভ মন্দি মমল",
      tabDoctor: "স্মার্ত মহৈ ডাক্তর",
      tabCalc: "হার অমসুং ঈশিং কেলকুলেতর",
      tabAI: "AI লৌউ-শিংউ মীহুৎ",
      btnSearchPrice: "মমল য়েংউ",
      btnSend: "হংউ"
    },
    brx: {
      liveTickerLabel: "हाथाय खौरां",
      appTitle: "लाइभ मन्डी बेसेन ट्रेकार",
      appSubtitle: "आबादारी स्मार्ट पर्टेल • हाथाय बेसेन, फसल डाक्टर, हासार हिसाब",
      tabMandi: "लाइभ मन्डी बेसेन",
      tabDoctor: "स्मार्ट फसल डाक्टर",
      tabCalc: "हासार आरो दै केलकुलेटर",
      tabAI: "AI आबाद मददगार",
      btnSearchPrice: "बेसेन नाय",
      btnSend: "सों"
    },
    sa: {
      liveTickerLabel: "विपणिः वार्ता",
      appTitle: "सजीव विपणिः मूल्य दर्शकः",
      appSubtitle: "कृषक स्मार्ट पोर्टल • आपणमूल्यम्, सस्यवैद्यः, उर्वरकगणकः, AI मित्रम्",
      tabMandi: "सजीव विपणिमूल्यम्",
      tabDoctor: "चतुर सस्यवैद्यः",
      tabCalc: "उर्वरक-सिञ्चन गणकः",
      tabAI: "AI कृषि परामर्शदाता",
      mandiHeading: "अद्यतनं विपणिमूल्यं अन्विष्यताम्",
      btnSearchPrice: "मूल्यं पश्यतु",
      btnDiagnose: "रोगं परीक्षताम्",
      btnCalculate: "गणनां करोतु",
      btnSend: "पृच्छतु"
    }
  };

  // --------------------------------------------------------------------------
  // 2. MANDI DATASET (Comprehensive Realistic Reference Rates + Dynamic Lookup)
  // --------------------------------------------------------------------------
  const MANDI_DATA = [
    { crop: "गेहूँ (Wheat)", keys: ["wheat", "gehu", "गेहूं", "गेहूँ"], mandi: "इंदौर", state: "मध्य प्रदेश", min: 2380, max: 2740, modal: 2560, trend: "+45", up: true, grade: "शरबती / लोकवन" },
    { crop: "गेहूँ (Wheat)", keys: ["wheat", "gehu", "गेहूं", "गेहूँ"], mandi: "कानपुर", state: "उत्तर प्रदेश", min: 2290, max: 2520, modal: 2435, trend: "+20", up: true, grade: "दड़ा FAQ" },
    { crop: "धान (Paddy Basmati)", keys: ["rice", "paddy", "dhan", "धान", "चावल"], mandi: "लुधियाना", state: "पंजाब", min: 3150, max: 3780, modal: 3520, trend: "+80", up: true, grade: "1121 बासमती" },
    { crop: "धान (Paddy Common)", keys: ["rice", "paddy", "dhan", "धान"], mandi: "रायपुर", state: "छत्तीसगढ़", min: 2280, max: 2460, modal: 2370, trend: "+15", up: true, grade: "सामान्य / स्वर्णा" },
    { crop: "प्याज (Onion)", keys: ["onion", "pyaj", "pyaz", "प्याज", "कांदा"], mandi: "लासलगांव (नासिक)", state: "महाराष्ट्र", min: 1650, max: 2680, modal: 2240, trend: "+140", up: true, grade: "लाल प्याज उन्हाळ" },
    { crop: "प्याज (Onion)", keys: ["onion", "pyaj", "प्याज"], mandi: "आजादपुर", state: "दिल्ली", min: 1800, max: 2850, modal: 2390, trend: "+90", up: true, grade: "नासिक / एमपी" },
    { crop: "टमाटर (Tomato)", keys: ["tomato", "tamatar", "टमाटर"], mandi: "कोलार", state: "कर्नाटक", min: 1100, max: 2150, modal: 1720, trend: "-65", up: false, grade: "हाइब्रिड A-ग्रेड" },
    { crop: "आलू (Potato)", keys: ["potato", "aloo", "aalu", "आलू"], mandi: "आगरा", state: "उत्तर प्रदेश", min: 1180, max: 1690, modal: 1460, trend: "+35", up: true, grade: "चिपसोना / 3797" },
    { crop: "सोयाबीन (Soybean)", keys: ["soybean", "soya", "सोयाबीन"], mandi: "उज्जैन", state: "मध्य प्रदेश", min: 4320, max: 4780, modal: 4590, trend: "+55", up: true, grade: "पीला सोयाबीन" },
    { crop: "सरसों (Mustard)", keys: ["mustard", "sarson", "सरसों", "राई"], mandi: "जयपुर", state: "राजस्थान", min: 5350, max: 5920, modal: 5680, trend: "+70", up: true, grade: "42% तेल कंडीशन" },
    { crop: "चना (Gram / Chana)", keys: ["gram", "chana", "चना"], mandi: "बीकानेर", state: "राजस्थान", min: 5600, max: 6250, modal: 5940, trend: "-30", up: false, grade: "देसी चना" },
    { crop: "कपास (Cotton)", keys: ["cotton", "kapas", "कपास", "नरमा"], mandi: "राजकोट", state: "गुजरात", min: 6850, max: 7640, modal: 7290, trend: "+110", up: true, grade: "शंकर-6" },
    { crop: "मक्का (Maize)", keys: ["maize", "makka", "corn", "मक्का"], mandi: "गुलाबबाग (पूर्णिया)", state: "बिहार", min: 2120, max: 2450, modal: 2295, trend: "+25", up: true, grade: "पीली मक्का" },
    { crop: "लहसुन (Garlic)", keys: ["garlic", "lahsun", "लहसुन"], mandi: "नीमच", state: "मध्य प्रदेश", min: 6500, max: 12800, modal: 9400, trend: "+220", up: true, grade: "ऊटी / देसी" },
    { crop: "मूंगफली (Groundnut)", keys: ["groundnut", "moongfali", "मूंगफली"], mandi: "जूनागढ़", state: "गुजरात", min: 5800, max: 6650, modal: 6220, trend: "-40", up: false, grade: "जी-20 बोल्ड" },
    { crop: "अरहर / तुअर (Tur)", keys: ["tur", "arhar", "अरहर", "तुअर"], mandi: "लातूर", state: "महाराष्ट्र", min: 8900, max: 10200, modal: 9650, trend: "+95", up: true, grade: "लाल तुअर" }
  ];

  // --------------------------------------------------------------------------
  // 3. CROP SYMPTOM CHECKER DATABASE (No external libraries)
  // --------------------------------------------------------------------------
  const DISEASE_DB = {
    yellow_uniform: {
      name: "नाइट्रोजन की कमी या पीला मोज़ेक (Nitrogen Deficiency / Yellowing)",
      severity: "मध्यम (Medium)",
      badgeClass: "badge-amber",
      cause: "मिट्टी में नाइट्रोजन / जिंक की कमी, अधिक जलभराव या रस चूसक कीट (सफेद मक्खी) द्वारा वायरस संक्रमण।",
      organic: [
        "15 लीटर पानी में 75 ग्राम नीम का तेल + 100 ग्राम वर्मीवाश मिलाकर छिड़काव करें।",
        "जीवामृत या गोबर की सड़ी खाद जड़ों के पास डालें और खेत से अतिरिक्त पानी निकालें।"
      ],
      chemical: [
        "नाइट्रोजन कमी के लिए: यूरिया 2% घोल (20 ग्राम/लीटर पानी) या NPK 19:19:19 का पत्तियों पर छिड़काव।",
        "जिंक की कमी दिखने पर: जिंक सल्फेट (0.5%) + बुझा चूना (0.25%) का स्प्रे करें।",
        "पीला मोज़ेक वायरस (सफेद मक्खी) के लिए: इमिडाक्लोप्रिड 17.8% SL (0.5 मिली/लीटर) का छिड़काव करें।"
      ]
    },
    rust_orange: {
      name: "रतुआ / गेरुआ रोग (Leaf / Yellow / Brown Rust)",
      severity: "गंभीर (High)",
      badgeClass: "badge-red",
      cause: "Puccinia नामक फफूंद, जो ठंडे और नमी वाले मौसम में पत्तियों पर नारंगी-भूरे पाउडर जैसे धब्बे बनाती है।",
      organic: [
        "रोगग्रस्त पत्तियों को तोड़कर नष्ट करें और खेत में खट्टी छाछ (500 मिली प्रति 15 लीटर पानी) का छिड़काव करें।",
        "ट्राइकोडर्मा विरिडी का शुरुआती अवस्था में छिड़काव करें।"
      ],
      chemical: [
        "प्रोपिकोनाज़ोल 25% EC (1 मिली प्रति लीटर पानी) या टेबुकोनाज़ोल का तुरंत छिड़काव करें।",
        "आवश्यकतानुसार 12–15 दिन बाद दूसरा छिड़काव दोहराएँ।"
      ]
    },
    black_brown_spots: {
      name: "अगेती / पछेती झुलसा रोग (Early / Late Blight / Leaf Spot)",
      severity: "अति गंभीर (High Alert)",
      badgeClass: "badge-red",
      cause: "Alternaria या Phytophthora फफूंद। कोहरे, बदली और लगातार नमी में 48–72 घंटे में तेज़ी से फैलता है।",
      organic: [
        "ताम्रयुक्त जैविक घोल या स्यूडोमोनास फ्लोरोसेंस (10 ग्राम/लीटर) का छिड़काव करें।",
        "शाम के समय सिंचाई न करें ताकि पत्तियों पर रात भर नमी न रहे।"
      ],
      chemical: [
        "मैंकोज़ेब 75% WP (2.5 ग्राम/लीटर) या एज़ोक्सीस्ट्रोबिन + डिफेनोकोनाज़ोल (1 मिली/लीटर) का छिड़काव करें।",
        "प्रकोप अधिक होने पर मेटालैक्सिल + मैंकोज़ेब (2 ग्राम/लीटर) उपयोग करें।"
      ]
    },
    white_powder: {
      name: "चूर्णिल आसिता / भभूतिया रोग (Powdery Mildew)",
      severity: "मध्यम से उच्च",
      badgeClass: "badge-amber",
      cause: "Erysiphe फफूंद जो सूखे व हल्के गर्म मौसम में पत्तियों की ऊपरी सतह पर सफेद आटे जैसा पाउडर बनाती है।",
      organic: [
        "कच्चे दूध + पानी (1:9 अनुपात) या बेकिंग सोडा (5 ग्राम/लीटर) + नीम तेल का छिड़काव करें।",
        "गंधक (सल्फर डस्ट) का हल्का छिड़काव सुबह के समय करें।"
      ],
      chemical: [
        "घुलनशील सल्फर 80% WP (2.5 ग्राम/लीटर) या हेक्साकोनाज़ोल 5% EC (1.5 मिली/लीटर) का स्प्रे करें।"
      ]
    },
    curl_mosaic: {
      name: "पर्ण कुंचन / लीफ कर्ल वायरस (Leaf Curl & Thrips/Whitefly)",
      severity: "गंभीर (High)",
      badgeClass: "badge-red",
      cause: "सफेद मक्खी, थ्रिप्स या माहू (Aphids) के रस चूसने से पत्ती ऊपर/नीचे मुड़ जाती है और वायरस फैलता है।",
      organic: [
        "खेत में पीले और नीले चिपचिपे ट्रैप (Sticky Traps - 10 प्रति एकड़) लगाएँ।",
        "नीमास्त्र या नीम तेल 1500 PPM (3 मिली/लीटर) हर 7 दिन में स्प्रे करें।"
      ],
      chemical: [
        "थियामेथोक्सम 25% WG (0.5 ग्राम/लीटर) या फिप्रोनिल 5% SC (1.5 मिली/लीटर) का छिड़काव करें।",
        "सिंथेटिक पाइरेथ्रॉइड के अधिक उपयोग से बचें वरना माइट्स बढ़ सकती हैं।"
      ]
    },
    holes_chewed: {
      name: "पत्ती काटने वाली इल्ली / सुंडी (Leaf Caterpillars / Stem Borer)",
      severity: "मध्यम (Medium)",
      badgeClass: "badge-amber",
      cause: "तना छेदक, तम्बाकू इल्ली (Spodoptera) या टिड्डों द्वारा पत्तियों और फलों को कुतरना।",
      organic: [
        "खेत में प्रति एकड़ 6–8 फेरोमोन ट्रैप लगाएँ और पक्षियों के बैठने के लिए 'T' आकार के बर्ड पर्च लगाएँ।",
        "BT (Bacillus thuringiensis) या ब्रह्मास्त्र जैविक कीटनाशक का शाम को छिड़काव करें।"
      ],
      chemical: [
        "इमामेक्टिन बेंजोएट 5% SG (0.4 ग्राम/लीटर) या क्लोरेंट्रानिलिप्रोल 18.5% SC (0.3 मिली/लीटर) का स्प्रे करें।"
      ]
    },
    wilting_rot: {
      name: "उकठा रोग / जड़ गलन (Fusarium Wilt / Root Rot)",
      severity: "गंभीर (High)",
      badgeClass: "badge-red",
      cause: "मिट्टी जनित फफूंद (Fusarium/Rhizoctonia), जड़ों में पानी रुकना या दीमक/निमेटोड का प्रकोप।",
      organic: [
        "100 किलो सड़ी गोबर खाद में 2 किलो ट्राइकोडर्मा मिलाकर जड़ों के पास डालें।",
        "पानी का भराव तुरंत रोकें और सूखे पौधों को खेत से बाहर निकाल दें।"
      ],
      chemical: [
        "कार्बेन्डाजिम 50% WP (2 ग्राम/लीटर) या कॉपर ऑक्सीक्लोराइड (3 ग्राम/लीटर) से जड़ों के पास ड्रेंचिंग (Drenching) करें।",
        "यदि दीमक दिखे तो क्लोरपायरीफॉस सिंचाई के पानी के साथ दें।"
      ]
    },
    tip_burn: {
      name: "पोटाश की कमी या लवण/गर्मी का झटका (Potassium Deficiency / Tip Burn)",
      severity: "हल्का से मध्यम",
      badgeClass: "badge-amber",
      cause: "पौधे में पोटैशियम (K) की कमी, सिंचाई के पानी में खारापन या तेज़ गर्म हवा (लू)।",
      organic: [
        "केले के छिलके से बनी तरल खाद या लकड़ी की राख का सीमित मात्रा में मिट्टी में प्रयोग।",
        "खेत में हल्की सिंचाई करके नमी बनाए रखें और मल्चिंग (पलवार) करें।"
      ],
      chemical: [
        "NPK 00:00:50 (पोटैशियम सल्फेट) 5 ग्राम प्रति लीटर पानी की दर से पत्तियों पर छिड़काव करें।",
        "म्यूरेट ऑफ पोटाश (MOP) की अनुशंसित मात्रा जड़ों में दें।"
      ]
    }
  };

  // --------------------------------------------------------------------------
  // 4. FERTILIZER & IRRIGATION CALCULATOR DATA (Per Acre Baseline)
  // --------------------------------------------------------------------------
  const CALC_CROPS = {
    wheat: { name: "गेहूँ (Wheat)", n: 50, p: 24, k: 16, waterMm: 420, irrigations: "4–6 सिंचाई", yieldPerAcre: "18–22 क्विंटल" },
    rice: { name: "धान (Paddy)", n: 48, p: 24, k: 20, waterMm: 1100, irrigations: "नियमित नमी / 10–12 बार", yieldPerAcre: "22–28 क्विंटल" },
    maize: { name: "मक्का (Maize)", n: 52, p: 26, k: 20, waterMm: 480, irrigations: "5–6 सिंचाई", yieldPerAcre: "20–26 क्विंटल" },
    mustard: { name: "सरसों (Mustard)", n: 32, p: 16, k: 12, waterMm: 260, irrigations: "2–3 सिंचाई", yieldPerAcre: "8–11 क्विंटल" },
    cotton: { name: "कपास (Cotton)", n: 45, p: 22, k: 22, waterMm: 620, irrigations: "6–8 सिंचाई", yieldPerAcre: "10–14 क्विंटल" },
    sugarcane: { name: "गन्ना (Sugarcane)", n: 100, p: 36, k: 36, waterMm: 1450, irrigations: "14–18 सिंचाई", yieldPerAcre: "350–450 क्विंटल" },
    soybean: { name: "सोयाबीन (Soybean)", n: 12, p: 32, k: 16, waterMm: 380, irrigations: "वर्षा आधारित / 2–3", yieldPerAcre: "8–12 क्विंटल" },
    potato: { name: "आलू (Potato)", n: 65, p: 40, k: 48, waterMm: 520, irrigations: "7–9 हल्की सिंचाई", yieldPerAcre: "100–130 क्विंटल" },
    tomato: { name: "टमाटर (Tomato)", n: 55, p: 35, k: 40, waterMm: 560, irrigations: "हर 5–7 दिन में", yieldPerAcre: "140–190 क्विंटल" },
    onion: { name: "प्याज (Onion)", n: 44, p: 24, k: 28, waterMm: 500, irrigations: "8–10 हल्की सिंचाई", yieldPerAcre: "100–135 क्विंटल" }
  };

  // --------------------------------------------------------------------------
  // 5. DOM REFERENCES & STATE
  // --------------------------------------------------------------------------
  let currentLang = localStorage.getItem("mandi_lang") || "hi";
  let geminiApiKey = localStorage.getItem("mandi_gemini_key") || "";

  const els = {
    langSelect: document.getElementById("languageSelect"),
    tickerTrack: document.getElementById("tickerTrack"),
    navTabs: document.querySelectorAll(".nav-tab"),
    tabPanels: document.querySelectorAll(".tab-panel"),
    mandiSearchForm: document.getElementById("mandiSearchForm"),
    cropInput: document.getElementById("cropInput"),
    stateInput: document.getElementById("stateInput"),
    cityInput: document.getElementById("cityInput"),
    cropSuggestions: document.getElementById("cropSuggestions"),
    stateSuggestions: document.getElementById("stateSuggestions"),
    mandiResultArea: document.getElementById("mandiResultArea"),
    mandiTableBody: document.getElementById("mandiTableBody"),
    filterStateSelect: document.getElementById("filterStateSelect"),
    lastUpdatedTime: document.getElementById("lastUpdatedTime"),
    doctorForm: document.getElementById("doctorForm"),
    diagnosisResult: document.getElementById("diagnosisResult"),
    calcForm: document.getElementById("calcForm"),
    calcResult: document.getElementById("calcResult"),
    chatForm: document.getElementById("chatForm"),
    chatInput: document.getElementById("chatInput"),
    chatMessages: document.getElementById("chatMessages"),
    aiStatusBadge: document.getElementById("aiStatusBadge"),
    chatModeLabel: document.getElementById("chatModeLabel"),
    apiModal: document.getElementById("apiModal"),
    openApiModalBtn: document.getElementById("openApiModalBtn"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    saveApiBtn: document.getElementById("saveApiBtn"),
    clearApiBtn: document.getElementById("clearApiBtn"),
    geminiKeyInput: document.getElementById("geminiKeyInput")
  };

  // --------------------------------------------------------------------------
  // 6. INITIALIZATION
  // --------------------------------------------------------------------------
  function init() {
    populateLanguages();
    applyTranslations(currentLang);
    populateDatalists();
    renderTicker();
    renderMandiTable("all");
    showMandiCard(MANDI_DATA[0]);
    runDiagnosis();
    runCalculator();
    initChatWelcome();
    updateAiModeBadges();
    bindEvents();
  }

  function populateLanguages() {
    els.langSelect.innerHTML = LANGUAGES.map(
      (l) => `<option value="${l.code}">${l.name}</option>`
    ).join("");
    els.langSelect.value = currentLang;
  }

  function applyTranslations(langCode) {
    const langObj = LANGUAGES.find((l) => l.code === langCode) || LANGUAGES[0];
    document.documentElement.lang = langCode;
    document.documentElement.dir = langObj.dir || "ltr";

    const dict = { ...I18N.hi, ...(I18N[langCode] || {}) };
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });

    const now = new Date();
    els.lastUpdatedTime.textContent = `अपडेट: ${now.toLocaleDateString("hi-IN")} • ${now.toLocaleTimeString("hi-IN", { hour: "2-digit", minute: "2-digit" })}`;
  }

  function populateDatalists() {
    const uniqueCrops = [...new Set(MANDI_DATA.map((d) => d.crop))];
    const uniqueStates = [...new Set(MANDI_DATA.map((d) => d.state))];

    els.cropSuggestions.innerHTML = uniqueCrops.map((c) => `<option value="${c}">`).join("");
    els.stateSuggestions.innerHTML = uniqueStates.map((s) => `<option value="${s}">`).join("");

    els.filterStateSelect.innerHTML =
      `<option value="all">सभी राज्य (All States)</option>` +
      uniqueStates.map((s) => `<option value="${s}">${s}</option>`).join("");
  }

  function renderTicker() {
    const itemsHtml = MANDI_DATA.slice(0, 10)
      .map(
        (d) => `
      <span class="ticker-item">
        <strong>${d.crop.split(" ")[0]}</strong> (${d.mandi}):
        ₹${d.modal}/क्विं.
        <span class="${d.up ? "ticker-up" : "ticker-down"}">${d.up ? "▲" : "▼"} ${d.trend}</span>
      </span>`
      )
      .join("");
    els.tickerTrack.innerHTML = itemsHtml + itemsHtml; // Seamless loop
  }

  function updateAiModeBadges() {
    if (geminiApiKey) {
      els.aiStatusBadge.textContent = "Live Gemini AI";
      els.chatModeLabel.textContent = "Live Gemini AI + Web";
    } else {
      els.aiStatusBadge.textContent = "Offline Ready";
      els.chatModeLabel.textContent = "Smart Offline + Live Links";
    }
  }

  // --------------------------------------------------------------------------
  // 7. EVENT BINDINGS
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Language Switch
    els.langSelect.addEventListener("change", (e) => {
      currentLang = e.target.value;
      localStorage.setItem("mandi_lang", currentLang);
      applyTranslations(currentLang);
    });

    // Tab Navigation
    els.navTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        els.navTabs.forEach((b) => b.classList.remove("active"));
        els.tabPanels.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`tab-${target}`).classList.add("active");
      });
    });

    // Mandi Form Search
    els.mandiSearchForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await handleMandiSearch();
    });

    // Quick Search Chips
    document.querySelectorAll(".quick-chips .chip").forEach((chip) => {
      chip.addEventListener("click", async () => {
        els.cropInput.value = chip.dataset.crop || "";
        els.stateInput.value = chip.dataset.state || "";
        els.cityInput.value = chip.dataset.city || "";
        await handleMandiSearch();
      });
    });

    // Filter State Table
    els.filterStateSelect.addEventListener("change", (e) => {
      renderMandiTable(e.target.value);
    });

    // Crop Doctor Radio Highlighting & Submit
    document.querySelectorAll('#partSelector input[type="radio"]').forEach((r) => {
      r.addEventListener("change", () => {
        document.querySelectorAll("#partSelector .radio-card").forEach((c) => c.classList.remove("active"));
        r.closest(".radio-card").classList.add("active");
      });
    });

    document.querySelectorAll('#symptomColorGrid input[type="radio"]').forEach((r) => {
      r.addEventListener("change", () => {
        document.querySelectorAll("#symptomColorGrid .symptom-tile").forEach((t) => t.classList.remove("active"));
        r.closest(".symptom-tile").classList.add("active");
      });
    });

    els.doctorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runDiagnosis();
    });

    // Calculator Form
    els.calcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCalculator();
    });

    // Chat Form & Quick Questions
    els.chatForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = els.chatInput.value.trim();
      if (!q) return;
      els.chatInput.value = "";
      await handleChatQuestion(q);
    });

    document.querySelectorAll(".chat-q").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await handleChatQuestion(btn.dataset.q);
      });
    });

    // API Modal
    els.openApiModalBtn.addEventListener("click", () => {
      els.geminiKeyInput.value = geminiApiKey;
      els.apiModal.classList.remove("hidden");
    });

    els.closeModalBtn.addEventListener("click", () => {
      els.apiModal.classList.add("hidden");
    });

    els.saveApiBtn.addEventListener("click", () => {
      geminiApiKey = els.geminiKeyInput.value.trim();
      localStorage.setItem("mandi_gemini_key", geminiApiKey);
      updateAiModeBadges();
      els.apiModal.classList.add("hidden");
    });

    els.clearApiBtn.addEventListener("click", () => {
      geminiApiKey = "";
      els.geminiKeyInput.value = "";
      localStorage.removeItem("mandi_gemini_key");
      updateAiModeBadges();
      els.apiModal.classList.add("hidden");
    });
  }

  // --------------------------------------------------------------------------
  // 8. MANDI TRACKER LOGIC
  // --------------------------------------------------------------------------
  async function handleMandiSearch() {
    const cropQuery = els.cropInput.value.trim();
    const stateQuery = els.stateInput.value.trim();
    const cityQuery = els.cityInput.value.trim();

    if (!cropQuery) return;

    // 1. Check local dataset match
    const qLower = cropQuery.toLowerCase();
    const sLower = stateQuery.toLowerCase();
    const cLower = cityQuery.toLowerCase();

    let matches = MANDI_DATA.filter((item) => {
      const cropMatch =
        item.crop.toLowerCase().includes(qLower) ||
        item.keys.some((k) => qLower.includes(k) || k.includes(qLower));
      const stateMatch = !sLower || item.state.toLowerCase().includes(sLower);
      const cityMatch = !cLower || item.mandi.toLowerCase().includes(cLower);
      return cropMatch && stateMatch && cityMatch;
    });

    if (matches.length === 0) {
      matches = MANDI_DATA.filter(
        (item) =>
          item.crop.toLowerCase().includes(qLower) ||
          item.keys.some((k) => qLower.includes(k) || k.includes(qLower))
      );
    }

    // 2. If Gemini API Key is set & browser is online, fetch live grounded AI insight
    let aiLiveText = "";
    if (geminiApiKey && navigator.onLine) {
      els.mandiResultArea.innerHTML = `<div class="card"><p>🔄 इंटरनेट से लाइव मंडी भाव खोजा जा रहा है...</p></div>`;
      aiLiveText = await queryGeminiLive(
        `Find today's latest mandi bhav (market price in INR per quintal) in India for crop "${cropQuery}" in state "${stateQuery || "India"}" city/mandi "${cityQuery || "major mandi"}". Respond in simple Hindi/English with min, max, modal price and official source names like Agmarknet/eNAM.`
      );
    }

    if (matches.length > 0) {
      const selected = { ...matches[0] };
      if (cityQuery) selected.mandi = cityQuery;
      if (stateQuery) selected.state = stateQuery;
      showMandiCard(selected, aiLiveText);
    } else {
      // Custom query card with estimated regional range + direct live search links
      const customEntry = {
        crop: cropQuery,
        mandi: cityQuery || "प्रमुख नजदीकी मंडी",
        state: stateQuery || "भारत",
        min: 2100,
        max: 3250,
        modal: 2680,
        trend: "+30",
        up: true,
        grade: "FAQ / सामान्य ग्रेड (अनुमानित संदर्भ)",
        isCustom: true
      };
      showMandiCard(customEntry, aiLiveText);
    }
  }

  function showMandiCard(item, aiLiveText = "") {
    const searchQuery = encodeURIComponent(`${item.crop} mandi bhav today ${item.mandi} ${item.state}`);
    const agmarknetUrl = `https://agmarknet.gov.in/SearchCmmMgt.aspx`;
    const enamUrl = `https://enam.gov.in/web/dashboard/trade-data`;
    const googleNewsUrl = `https://www.google.com/search?q=${searchQuery}`;

    const spreadPercent = Math.min(
      95,
      Math.max(15, Math.round(((item.modal - item.min) / Math.max(1, item.max - item.min)) * 100))
    );

    els.mandiResultArea.innerHTML = `
      <div class="price-hero">
        <div class="price-hero-top">
          <div>
            <span class="badge ${item.isCustom ? "badge-amber" : "badge-green"}">
              ${item.isCustom ? "संदर्भ अनुमान + लाइव सोर्स" : "सत्यापित मंडी डेटा"} • ${item.grade}
            </span>
            <h3 class="price-crop-title mt-12">${escapeHtml(item.crop)}</h3>
            <p class="muted">📍 मंडी: <strong>${escapeHtml(item.mandi)}</strong>, ${escapeHtml(item.state)}</p>
          </div>
          <div style="text-align:right">
            <span class="badge ${item.up ? "badge-green" : "badge-red"}">
              ${item.up ? "▲ तेजी" : "▼ मंदी"} (${item.trend} ₹/क्विं.)
            </span>
          </div>
        </div>

        <div class="price-cards-row">
          <div class="price-box">
            <div class="price-box-label">न्यूनतम भाव (Min)</div>
            <div class="price-box-value">₹${item.min}</div>
          </div>
          <div class="price-box highlight">
            <div class="price-box-label">औसत / मॉडल भाव (Modal)</div>
            <div class="price-box-value">₹${item.modal} <small style="font-size:0.78rem">/क्विं.</small></div>
          </div>
          <div class="price-box">
            <div class="price-box-label">अधिकतम भाव (Max)</div>
            <div class="price-box-value">₹${item.max}</div>
          </div>
        </div>

        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:#475569; font-weight:700;">
            <span>कम: ₹${item.min}</span>
            <span>मॉडल स्थिति (${spreadPercent}%)</span>
            <span>उच्च: ₹${item.max}</span>
          </div>
          <div class="price-range-bar">
            <div class="price-range-fill" style="width:${spreadPercent}%"></div>
          </div>
        </div>

        ${
          aiLiveText
            ? `<div class="diag-box">
                 <strong>🤖 लाइव AI वेब रिपोर्ट:</strong>
                 <p style="margin-top:6px; white-space:pre-line;">${escapeHtml(aiLiveText)}</p>
               </div>`
            : ""
        }

        <div class="source-links">
          <strong style="font-size:0.84rem; align-self:center; color:#14532d;">🔗 लाइव सोर्स लिंक:</strong>
          <a href="${agmarknetUrl}" target="_blank" rel="noopener" class="source-btn">🏛️ Agmarknet (सरकारी पोर्टल)</a>
          <a href="${enamUrl}" target="_blank" rel="noopener" class="source-btn">🛒 e-NAM लाइव ट्रेड</a>
          <a href="${googleNewsUrl}" target="_blank" rel="noopener" class="source-btn">🌐 Google पर आज का ताज़ा भाव</a>
        </div>
      </div>
    `;
  }

  function renderMandiTable(stateFilter) {
    const rows =
      stateFilter === "all"
        ? MANDI_DATA
        : MANDI_DATA.filter((d) => d.state === stateFilter);

    els.mandiTableBody.innerHTML = rows
      .map(
        (d, idx) => `
      <tr>
        <td><strong>${d.crop}</strong></td>
        <td>${d.mandi}, <span class="muted">${d.state}</span></td>
        <td>₹${d.min}</td>
        <td>₹${d.max}</td>
        <td><strong>₹${d.modal}</strong></td>
        <td class="${d.up ? "trend-up" : "trend-down"}">${d.up ? "▲" : "▼"} ${d.trend}</td>
        <td>
          <button type="button" class="chip table-view-btn" data-index="${MANDI_DATA.indexOf(d)}">देखें</button>
        </td>
      </tr>`
      )
      .join("");

    document.querySelectorAll(".table-view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = MANDI_DATA[Number(btn.dataset.index)];
        showMandiCard(item);
        window.scrollTo({ top: 180, behavior: "smooth" });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 9. SMART CROP SYMPTOM CHECKER
  // --------------------------------------------------------------------------
  function runDiagnosis() {
    const crop = document.getElementById("docCrop").value;
    const part = document.querySelector('input[name="plantPart"]:checked').value;
    const symptom = document.querySelector('input[name="symptomColor"]:checked').value;

    const info = DISEASE_DB[symptom] || DISEASE_DB.yellow_uniform;
    const partLabel = part === "leaf" ? "पत्ती" : part === "stem" ? "तना / जड़" : "फल / बाली";

    els.diagnosisResult.innerHTML = `
      <div class="card-header" style="margin-bottom:8px;">
        <div>
          <span class="badge ${info.badgeClass}">गंभीरता: ${info.severity}</span>
          <h3 style="margin-top:8px;">${info.name}</h3>
          <p class="muted">प्रभावित हिस्सा: ${partLabel} • फसल श्रेणी: ${crop.toUpperCase()}</p>
        </div>
      </div>

      <div class="diag-box warn">
        <strong>🔍 संभावित कारण:</strong>
        <p style="margin-top:4px; font-size:0.9rem;">${info.cause}</p>
      </div>

      <div class="diag-box">
        <strong>🌿 जैविक व देसी उपचार (Organic Control):</strong>
        <ul class="diag-list">
          ${info.organic.map((step) => `<li>${step}</li>`).join("")}
        </ul>
      </div>

      <div class="diag-box" style="border-left-color:#0284c7; background:#f0f9ff;">
        <strong>🧪 अनुशंसित वैज्ञानिक उपचार (Chemical Control):</strong>
        <ul class="diag-list">
          ${info.chemical.map((step) => `<li>${step}</li>`).join("")}
        </ul>
      </div>

      <p class="muted mt-12" style="font-size:0.8rem;">
        ⚠️ सलाह: किसी भी रासायनिक दवा का छिड़काव सुबह या शाम के समय करें और नजदीकी कृषि विज्ञान केंद्र (KVK) से मात्रा की पुष्टि अवश्य करें।
      </p>
    `;
  }

  // --------------------------------------------------------------------------
  // 10. FERTILIZER & IRRIGATION CALCULATOR
  // --------------------------------------------------------------------------
  function runCalculator() {
    const cropKey = document.getElementById("calcCrop").value;
    const areaVal = Math.max(0.1, parseFloat(document.getElementById("calcArea").value) || 1);
    const unit = document.getElementById("calcUnit").value;
    const soil = document.getElementById("calcSoil").value;
    const irrigation = document.getElementById("calcIrrigation").value;

    // Convert input area to Acres
    let acres = areaVal;
    let unitLabel = "एकड़";
    if (unit === "bigha_up") {
      acres = areaVal / 1.6;
      unitLabel = "बीघा (UP/MP/राज.)";
    } else if (unit === "bigha_east") {
      acres = areaVal / 3.0;
      unitLabel = "बीघा (बिहार/बंगाल)";
    } else if (unit === "hectare") {
      acres = areaVal * 2.471;
      unitLabel = "हेक्टेयर";
    }

    const soilMult = soil === "low" ? 1.2 : soil === "high" ? 0.85 : 1.0;
    const waterMult = irrigation === "drip" ? 0.6 : irrigation === "sprinkler" ? 0.75 : 1.0;

    const crop = CALC_CROPS[cropKey];
    const reqN = crop.n * acres * soilMult;
    const reqP = crop.p * acres * soilMult;
    const reqK = crop.k * acres * soilMult;

    // Standard Nutrient Calculation:
    // DAP = 18% N, 46% P2O5 | Urea = 46% N | MOP = 60% K2O
    const dapKg = Math.round(reqP / 0.46);
    const nFromDap = dapKg * 0.18;
    const remN = Math.max(0, reqN - nFromDap);
    const ureaKg = Math.round(remN / 0.46);
    const mopKg = Math.round(reqK / 0.60);

    // Bags (Urea 45 kg bag, DAP & MOP 50 kg bag)
    const ureaBags = (ureaKg / 45).toFixed(1);
    const dapBags = (dapKg / 50).toFixed(1);
    const mopBags = (mopKg / 50).toFixed(1);

    // Water calculation: 1 mm on 1 acre = ~4,047 liters
    const totalLiters = Math.round(crop.waterMm * 4047 * acres * waterMult);
    const totalKl = (totalLiters / 1000).toLocaleString("en-IN");

    els.calcResult.innerHTML = `
      <div class="card-header" style="margin-bottom:8px;">
        <div>
          <h3>📊 ${crop.name} - खाद एवं सिंचाई रिपोर्ट</h3>
          <p class="muted">क्षेत्रफल: <strong>${areaVal} ${unitLabel}</strong> (≈ ${acres.toFixed(2)} एकड़)</p>
        </div>
        <span class="badge badge-green">अनुमानित उपज: ${crop.yieldPerAcre}/एकड़</span>
      </div>

      <div class="calc-metric-grid">
        <div class="calc-metric">
          <div class="muted"><strong>यूरिया (Urea - 46% N)</strong></div>
          <div class="calc-metric-val">${ureaKg} किग्रा</div>
          <div class="muted">≈ ${ureaBags} बैग (45 किग्रा वाले)</div>
        </div>
        <div class="calc-metric">
          <div class="muted"><strong>डीएपी (DAP - 18:46:0)</strong></div>
          <div class="calc-metric-val">${dapKg} किग्रा</div>
          <div class="muted">≈ ${dapBags} बैग (50 किग्रा वाले)</div>
        </div>
        <div class="calc-metric">
          <div class="muted"><strong>पोटाश (MOP - 60% K)</strong></div>
          <div class="calc-metric-val">${mopKg} किग्रा</div>
          <div class="muted">≈ ${mopBags} बैग (50 किग्रा वाले)</div>
        </div>
        <div class="calc-metric amber">
          <div class="muted"><strong>कुल सिंचाई पानी (लगभग)</strong></div>
          <div class="calc-metric-val">${totalKl} हजार लीटर</div>
          <div class="muted">चक्र: ${crop.irrigations}</div>
        </div>
      </div>

      <div class="diag-box">
        <strong>📌 खाद डालने का सही समय (Split Dose):</strong>
        <ul class="diag-list">
          <li><strong>बुवाई के समय (Basal Dose):</strong> पूरा DAP (${dapKg} किग्रा) + पूरा MOP (${mopKg} किग्रा) + कुल यूरिया का 1/3 भाग (${Math.round(ureaKg / 3)} किग्रा)।</li>
          <li><strong>पहली सिंचाई (21–25 दिन):</strong> यूरिया का दूसरा भाग (${Math.round(ureaKg / 3)} किग्रा) छिड़कें।</li>
          <li><strong>फूल / बाली आने से पहले:</strong> शेष यूरिया (${Math.round(ureaKg / 3)} किग्रा) दें।</li>
        </ul>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 11. AI KISAN MITRA CHAT (Offline Smart KB + Live Web Links + Optional Gemini)
  // --------------------------------------------------------------------------
  function initChatWelcome() {
    appendBotMessage(
      `नमस्ते किसान भाई! 🙏 मैं आपका <strong>AI किसान मित्र</strong> हूँ। आप मुझसे मंडी भाव, फसल रोग, खाद की मात्रा, MSP, मौसम या सरकारी योजनाओं (PM-KISAN, KCC, फसल बीमा) से जुड़ा कोई भी सवाल पूछ सकते हैं।`
    );
  }

  async function handleChatQuestion(question) {
    appendUserMessage(question);
    const loadingEl = appendBotMessage("⏳ जानकारी खोज रहा हूँ...");

    let replyHtml = "";
    if (geminiApiKey && navigator.onLine) {
      const liveAnswer = await queryGeminiLive(
        `You are 'Kisan Mitra', a helpful Indian agricultural advisor. Answer the farmer's question clearly in simple Hindi (or the language of the question) with practical steps, dosages, or scheme details: "${question}"`
      );
      if (liveAnswer) {
        replyHtml = `<div style="white-space:pre-line;">${escapeHtml(liveAnswer)}</div>`;
      }
    }

    if (!replyHtml) {
      replyHtml = getOfflineKisanReply(question);
    }

    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(question + " krishi kisan india")}`;
    replyHtml += `
      <div class="mt-12" style="padding-top:8px; border-top:1px dashed #cbd5e1;">
        <a href="${googleSearchUrl}" target="_blank" rel="noopener" class="source-btn">🌐 लाइव वेब सर्च में पूरा पढ़ें</a>
      </div>
    `;

    loadingEl.innerHTML = replyHtml;
    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
  }

  function getOfflineKisanReply(q) {
    const text = q.toLowerCase();

    if (text.includes("गेहूँ") || text.includes("wheat") || text.includes("पहला पानी")) {
      return `<strong>🌾 गेहूँ में सिंचाई व खाद प्रबंधन:</strong><br>
      • <strong>पहला पानी (CRI अवस्था):</strong> बुवाई के <strong>20–25 दिन</strong> बाद जरूर दें, इसी समय जड़ें बनती हैं।<br>
      • <strong>खाद:</strong> पहले पानी के 2–3 दिन बाद प्रति एकड़ <strong>35–40 किलो यूरिया</strong> डालें। यदि जिंक की कमी हो तो 5 किलो जिंक सल्फेट मिलाएँ।`;
    }
    if (text.includes("pm किसान") || text.includes("kcc") || text.includes("योजना") || text.includes("लोन")) {
      return `<strong>🏛️ PM-KISAN व किसान क्रेडिट कार्ड (KCC):</strong><br>
      • <strong>PM-KISAN:</strong> पात्र किसानों को सालाना ₹6,000 (₹2,000 की 3 किस्तों में) सीधे बैंक खाते में मिलते हैं। e-KYC व स्टेटस <em>pmkisan.gov.in</em> पर जाँचें।<br>
      • <strong>KCC लोन:</strong> ₹3 लाख तक का फसल ऋण केवल 4% प्रभावी ब्याज दर (समय पर चुकाने पर 3% छूट के साथ) पर मिलता है।`;
    }
    if (text.includes("झुलसा") || text.includes("टमाटर") || text.includes("आलू") || text.includes("प्याज")) {
      return `<strong>🍅 झुलसा व फफूंद रोग से बचाव:</strong><br>
      • शाम के समय सिंचाई न करें और खेत में जलभराव रोकें।<br>
      • शुरुआती लक्षण (भूरे/काले धब्बे) दिखते ही <strong>मैंकोज़ेब 75% WP (2.5 ग्राम/लीटर पानी)</strong> का छिड़काव करें।<br>
      • जैविक उपाय के लिए <em>ट्राइकोडर्मा</em> या <em>नीम तेल</em> का प्रयोग करें।`;
    }
    if (text.includes("जीवामृत") || text.includes("नीमास्त्र") || text.includes("जैविक")) {
      return `<strong>🌿 जीवामृत बनाने की सरल विधि (1 एकड़ के लिए):</strong><br>
      • 200 लीटर पानी + 10 किलो देसी गाय का गोबर + 10 लीटर गोमूत्र + 2 किलो गुड़ + 2 किलो बेसन + मुट्ठी भर मेड़ की मिट्टी मिलाएँ।<br>
      • इसे छाया में 48–72 घंटे ढककर रखें और दिन में 2 बार घड़ी की दिशा में हिलाएँ। सिंचाई के पानी के साथ खेत में दें।`;
    }
    if (text.includes("msp") || text.includes("समर्थन मूल्य") || text.includes("भाव")) {
      return `<strong>💰 न्यूनतम समर्थन मूल्य (MSP) व मंडी बिक्री सलाह:</strong><br>
      • सरकारी MSP पर फसल बेचने के लिए अपने राज्य के <strong>e-Kharid / उपार्जन पोर्टल</strong> पर पंजीकरण अवश्य कराएँ।<br>
      • आप <strong>'लाइव मंडी भाव'</strong> टैब में जाकर अपनी फसल और शहर के अनुसार ताज़ा बाजार भाव व Agmarknet लिंक भी देख सकते हैं।`;
    }

    return `<strong>🌾 किसान मित्र सलाह:</strong><br>
    आपके सवाल <em>"${escapeHtml(q)}"</em> के लिए मुख्य सुझाव:<br>
    1. किसी भी फसल में खाद व दवा डालने से पहले मिट्टी की नमी और मौसम (बारिश/तेज़ धूप) की जाँच करें।<br>
    2. सटीक खाद व पानी की मात्रा जानने के लिए ऊपर दिए गए <strong>'खाद व सिंचाई कैलकुलेटर'</strong> का उपयोग करें।<br>
    3. नजदीकी कृषि सहायता के लिए किसान कॉल सेंटर टोल-फ्री नंबर <strong>1800-180-1551</strong> पर भी कॉल कर सकते हैं।`;
  }

  function appendUserMessage(text) {
    const div = document.createElement("div");
    div.className = "msg msg-user";
    div.textContent = text;
    els.chatMessages.appendChild(div);
    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
    return div;
  }

  function appendBotMessage(html) {
    const div = document.createElement("div");
    div.className = "msg msg-bot";
    div.innerHTML = html;
    els.chatMessages.appendChild(div);
    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
    return div;
  }

  // --------------------------------------------------------------------------
  // 12. OPTIONAL REAL-TIME GEMINI API HELPER (WITH GOOGLE SEARCH GROUNDING)
  // --------------------------------------------------------------------------
  async function queryGeminiLive(promptText) {
    if (!geminiApiKey) return "";
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiApiKey)}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          tools: [{ google_search: {} }]
        })
      });
      if (!res.ok) return "";
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      return parts.map((p) => p.text || "").join("\n").trim();
    } catch (err) {
      return "";
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Boot App
  init();
})();