// Static client-side prototype data and simulation helpers (no external backend calls).

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

const MARKET_BENCHMARKS = [
  { id: 'potato', crop: 'Potato (আলু)', averagePrice: 28, retailPrice: 36, unit: 'কেজি' },
  { id: 'rice', crop: 'BRRI Dhan-28 (ব্রি ধান-২৮)', averagePrice: 54, retailPrice: 66, unit: 'কেজি' },
  { id: 'tomato', crop: 'Tomato (টমেটো)', averagePrice: 42, retailPrice: 55, unit: 'কেজি' },
  { id: 'onion', crop: 'Onion (পেঁয়াজ)', averagePrice: 68, retailPrice: 82, unit: 'কেজি' },
  { id: 'brinjal', crop: 'Brinjal (বেগুন)', averagePrice: 45, retailPrice: 58, unit: 'কেজি' },
  { id: 'chili', crop: 'Green Chili (কাঁচামরিচ)', averagePrice: 95, retailPrice: 120, unit: 'কেজি' },
  { id: 'banana', crop: 'Banana (কলা)', averagePrice: 38, retailPrice: 50, unit: 'হালি' },
  { id: 'mango', crop: 'Mango (আম)', averagePrice: 85, retailPrice: 110, unit: 'কেজি' },
];

const DISEASE_PROFILES = {
  potato: {
    nameBn: 'আলুর মড়ক রোগ (Late Blight of Potato)',
    nameEn: 'Late Blight of Potato',
    pathogen: 'Phytophthora infestans',
    severity: 'Severe',
    damagePercentage: 34,
    visibleSymptomsBn: 'পাতার কিনারা ও ডগায় পানি ভেজা কালচে-বাদামি দাগ এবং নিচের দিকে সাদাটে ছত্রাকের আস্তরণ দেখা যাচ্ছে।',
    visibleSymptomsEn: 'Water-soaked dark brown lesions along leaf margins with pale fungal growth underneath.',
    descriptionBn: 'মেঘলা আবহাওয়া, কুয়াশা ও উচ্চ আর্দ্রতায় আলুর পাতা ও কাণ্ডে দ্রুত পচন ধরে এবং কয়েক দিনের মধ্যেই পুরো খেত নষ্ট হতে পারে।',
    descriptionEn: 'Rapidly spreading foliar and stem blight favored by cool, humid, and foggy weather.',
    rootCauseBn: 'রাতের নিম্ন তাপমাত্রা (১২-১৮°সে), ভারী শিশির ও বাতাসে ৮৫%-এর বেশি আর্দ্রতা এই ছত্রাক বিস্তারের প্রধান কারণ।',
    rootCauseEn: 'Cool nights, heavy dew, and relative humidity above 85% trigger rapid spore germination.',
    organicBn: 'আক্রান্ত পাতা তুলে মাটিতে পুঁতে ফেলুন। প্রাথমিক অবস্থায় ট্রাইকোডার্মা ভিরিডি বা বোর্দো মিশ্রণ (১%) স্প্রে করুন এবং সেচ সাময়িক কমিয়ে দিন।',
    organicEn: 'Remove and bury infected foliage. Apply 1% Bordeaux mixture or Trichoderma bio-fungicide early and reduce excess irrigation.',
    chemicalBn: 'ম্যানকোজেব + মেটালাক্সিল (যেমন: রিডোমিল গোল্ড) প্রতি লিটার পানিতে ২ গ্রাম হারে মিশিয়ে ৭ দিন পরপর ২ বার স্প্রে করুন।',
    chemicalEn: 'Spray Metalaxyl + Mancozeb (e.g., Ridomil Gold) at 2 g/L water twice at 7-day intervals.',
    phiDays: 7,
    sprayAdviceBn: 'রোদ ওঠার পর সকাল ৯-১১টা অথবা বিকেলে বাতাস কম থাকলে পাতার উল্টো পিঠসহ ভালোভাবে ভিজিয়ে স্প্রে করুন।',
    sprayAdviceEn: 'Spray during calm morning or late afternoon hours ensuring thorough coverage under leaves.',
    commercialMedicines: [
      {
        brand_name: 'Ridomil Gold MZ 68 WG',
        company: 'Syngenta',
        generic_name: 'Metalaxyl-M 4% + Mancozeb 64%',
        is_recommended: true,
        badge_bn: 'গোল্ড স্ট্যান্ডার্ড',
        badge_en: 'Gold Standard',
        dosage_bn: '২ গ্রাম / লিটার পানি (বিঘাপ্রতি ~২৫০ গ্রাম)',
        dosage_en: '2 g / Liter water',
        approx_price_bdt: 240,
        pack_size: '100g',
      },
      {
        brand_name: 'Secure 600 WG',
        company: 'Bayer CropScience',
        generic_name: 'Fenamidone + Mancozeb',
        is_recommended: false,
        badge_bn: 'বিকল্প ব্র্যান্ড',
        badge_en: 'Alternative',
        dosage_bn: '২ গ্রাম / লিটার পানি',
        dosage_en: '2 g / Liter water',
        approx_price_bdt: 215,
        pack_size: '100g',
      },
    ],
  },
  rice: {
    nameBn: 'ধানের ব্লাস্ট রোগ (Rice Leaf Blast)',
    nameEn: 'Rice Leaf Blast',
    pathogen: 'Magnaporthe oryzae',
    severity: 'Moderate',
    damagePercentage: 22,
    visibleSymptomsBn: 'ধানের পাতায় চোখের আকৃতির ধূসর-সাদা কেন্দ্র ও লালচে-বাদামি কিনারাযুক্ত দাগ দৃশ্যমান।',
    visibleSymptomsEn: 'Spindle-shaped lesions with grayish-white centers and reddish-brown margins on leaves.',
    descriptionBn: 'চারা ও কুশি অবস্থায় পাতায় এবং শীষ বের হওয়ার সময় গিঁট ও শীষের গোড়ায় আক্রমণ করে ফলন ব্যাপকভাবে কমিয়ে দেয়।',
    descriptionEn: 'Affects leaves at tillering stage and necks at panicle emergence, causing chaffy grains.',
    rootCauseBn: 'অতিরিক্ত ইউরিয়া সার প্রয়োগ, রাতের ঠান্ডা ও দিনের গরম আবহাওয়া এবং পাতায় দীর্ঘক্ষণ শিশির জমে থাকা।',
    rootCauseEn: 'Excessive nitrogen fertilization combined with high night humidity and morning dew.',
    organicBn: 'জমিতে সাময়িকভাবে পানি ধরে রাখুন, ইউরিয়া উপরি-প্রয়োগ বন্ধ রাখুন এবং আক্রান্ত খড় পুড়িয়ে ফেলুন।',
    organicEn: 'Maintain standing water, pause nitrogen top-dressing, and destroy infected crop residue.',
    chemicalBn: 'ট্রাইসাইক্লাজল ৭৫ ডব্লিউপি (যেমন: ট্রুপার / ফিলিয়া) প্রতি লিটার পানিতে ০.৮ গ্রাম হারে মিশিয়ে স্প্রে করুন।',
    chemicalEn: 'Spray Tricyclazole 75 WP (e.g., Trooper / Filia) at 0.8 g/L water.',
    phiDays: 14,
    sprayAdviceBn: 'বিকেলে বাতাস শান্ত হলে স্প্রে করুন এবং পরবর্তী ৭ দিন জমিতে বাড়তি ইউরিয়া দেবেন না।',
    sprayAdviceEn: 'Apply in the late afternoon when winds are calm and withhold nitrogen for 7 days.',
    commercialMedicines: [
      {
        brand_name: 'Trooper 75 WP',
        company: 'Auto Crop Care',
        generic_name: 'Tricyclazole 75%',
        is_recommended: true,
        badge_bn: 'গোল্ড স্ট্যান্ডার্ড',
        badge_en: 'Gold Standard',
        dosage_bn: '০.৮ গ্রাম / লিটার পানি (৫ শতাংশে ৪০ গ্রাম)',
        dosage_en: '0.8 g / Liter water',
        approx_price_bdt: 190,
        pack_size: '50g',
      },
      {
        brand_name: 'Nativo 75 WG',
        company: 'Bayer CropScience',
        generic_name: 'Tebuconazole + Trifloxystrobin',
        is_recommended: false,
        badge_bn: 'বিকল্প ব্র্যান্ড',
        badge_en: 'Alternative',
        dosage_bn: '০.৬ গ্রাম / লিটার পানি',
        dosage_en: '0.6 g / Liter water',
        approx_price_bdt: 260,
        pack_size: '50g',
      },
    ],
  },
  default: {
    nameBn: 'পাতার ছত্রাকজনিত দাগ রোগ (Cercospora Leaf Spot)',
    nameEn: 'Cercospora Leaf Spot',
    pathogen: 'Cercospora spp.',
    severity: 'Mild',
    damagePercentage: 16,
    visibleSymptomsBn: 'পাতায় বিক্ষিপ্ত গোলাকার বাদামি দাগ এবং চারপাশে হালকা হলদে আভা দেখা যাচ্ছে।',
    visibleSymptomsEn: 'Circular brown necrotic spots with subtle yellow halos scattered across the leaf surface.',
    descriptionBn: 'প্রাথমিক পর্যায়ের ছত্রাক সংক্রমণ, সময়মতো পরিচর্যা করলে সহজেই নিয়ন্ত্রণ করা যায়।',
    descriptionEn: 'Early-stage foliar fungal infection that can be controlled promptly with field hygiene and targeted spray.',
    rootCauseBn: 'আর্দ্র আবহাওয়া, ঘন রোপণ ও গাছের গোড়ায় বাতাস চলাচলের অভাব।',
    rootCauseEn: 'High canopy humidity, dense planting, and restricted airflow around lower foliage.',
    organicBn: 'নিচের আক্রান্ত পুরোনো পাতা ছাঁটাই করুন এবং নিম তেল (৫ মিলি/লিটার) বা ট্রাইকোডার্মা স্প্রে করুন।',
    organicEn: 'Prune heavily spotted lower leaves and spray neem oil (5 ml/L) or Trichoderma solution.',
    chemicalBn: 'কার্বেন্ডাজিম ৫০ ডব্লিউপি (অটোস্টিন) প্রতি লিটার পানিতে ১ গ্রাম অথবা ম্যানকোজেব ২ গ্রাম/লিটার হারে স্প্রে করুন।',
    chemicalEn: 'Spray Carbendazim 50 WP (1 g/L) or Mancozeb (2 g/L) water.',
    phiDays: 7,
    sprayAdviceBn: 'বৃষ্টি না থাকলে বিকেল ৪টার পর স্প্রে করুন; ৪ ঘণ্টার মধ্যে বৃষ্টি হলে পুনরায় প্রয়োগ প্রয়োজন হতে পারে।',
    sprayAdviceEn: 'Spray after 4 PM on dry days; avoid spraying if rain is expected within 4 hours.',
    commercialMedicines: [
      {
        brand_name: 'Autostin 50 WDG',
        company: 'Auto Crop Care',
        generic_name: 'Carbendazim 50%',
        is_recommended: true,
        badge_bn: 'গোল্ড স্ট্যান্ডার্ড',
        badge_en: 'Gold Standard',
        dosage_bn: '১ গ্রাম / লিটার পানি',
        dosage_en: '1 g / Liter water',
        approx_price_bdt: 130,
        pack_size: '50g',
      },
    ],
  },
};

export const processVoiceIntake = async (transcript, language = 'bn', gpsLocation = null) => {
  await delay(300);
  const text = (transcript || '').toLowerCase();
  const area =
    gpsLocation?.areaName && !gpsLocation.areaName.includes('°')
      ? gpsLocation.areaName
      : gpsLocation?.district
        ? `${gpsLocation.district} অঞ্চল`
        : language === 'bn'
          ? 'রংপুর সদর অঞ্চল'
          : 'Rangpur Sadar Hub';

  let crop = language === 'bn' ? 'ধান (Rice)' : 'Rice';
  let category = language === 'bn' ? 'রোগ ও বালাই ব্যবস্থাপনা' : 'Disease & Pest Management';
  let advisory =
    language === 'bn'
      ? '১. আক্রান্ত গাছের অংশ পৃথক করে পরিষ্কার রাখুন।\n২. পরিমিত সেচ ও সুষম সার (ইউরিয়া-টিএসপি-এমওপি) নিশ্চিত করুন।\n৩. লক্ষণ বাড়লে লিফ স্ক্যানারে ছবি তুলে নিশ্চিত পরামর্শ নিন।'
      : '1. Isolate and remove heavily affected plant parts.\n2. Maintain balanced irrigation and NPK fertilization.\n3. Use the Leaf Scanner for visual lesion inspection if symptoms spread.';

  if (text.includes('আলু') || text.includes('potato')) {
    crop = language === 'bn' ? 'আলু (Potato)' : 'Potato';
    if (text.includes('সার') || text.includes('ইউরিয়া') || text.includes('fertilizer')) {
      category = language === 'bn' ? 'সার ও পুষ্টি ব্যবস্থাপনা' : 'Fertilizer & Soil Nutrition';
      advisory =
        language === 'bn'
          ? '১. আলু রোপণের ৩০-৩৫ দিন পর মাটি তোলার সময় বিঘাপ্রতি ১৫-১৮ কেজি ইউরিয়া ও ১২ কেজি এমওপি উপরি-প্রয়োগ করুন।\n২. বোরন ঘাটতি এড়াতে হেক্টরপ্রতি ৫-৭ কেজি বোরিক অ্যাসিড ব্যবহার করা উত্তম।\n৩. অতিরিক্ত নাইট্রোজেন পরিহার করুন যাতে মড়ক রোগের ঝুঁকি না বাড়ে।'
          : '1. Apply split Urea (15-18 kg/bigha) and MOP (12 kg/bigha) during earthing-up at 30-35 days.\n2. Include Boron micronutrients to prevent hollow heart.\n3. Avoid excess nitrogen to reduce late blight susceptibility.';
    }
  } else if (text.includes('বেগুন') || text.includes('eggplant') || text.includes('brinjal')) {
    crop = language === 'bn' ? 'বেগুন (Brinjal)' : 'Brinjal / Eggplant';
    category = language === 'bn' ? 'পোকামাকড় দমন' : 'Pest Control';
    advisory =
      language === 'bn'
        ? '১. বেগুনের ডগা ও ফল ছিদ্রকারী পোকা দমনে প্রতি শতকে ১টি ফেরোমন ফাঁদ স্থাপন করুন।\n২. আক্রান্ত ডগা ও ফল কেটে মাটিতে পুঁতে দিন।\n৩. আক্রমণ বেশি হলে এমামেক্টিন বেনজয়েট (প্রোক্লেম ১ গ্রাম/লিটার) বিকেলে স্প্রে করুন।'
        : '1. Install pheromone traps (1 per decimal) for shoot & fruit borer.\n2. Prune and destroy infested shoots and fruits.\n3. If infestation exceeds threshold, spray Emamectin Benzoate (1 g/L) in the late afternoon.';
  } else if (text.includes('বৃষ্টি') || text.includes('সেচ') || text.includes('rain') || text.includes('irrigat')) {
    crop = language === 'bn' ? 'সাধারণ মাঠ ফসল' : 'Field Crops';
    category = language === 'bn' ? 'আবহাওয়া ও সেচ পরামর্শ' : 'Weather & Irrigation';
    advisory =
      language === 'bn'
        ? '১. হালকা বৃষ্টির সম্ভাবনা থাকলে সেচ ২৪ ঘণ্টা স্থগিত রাখুন যাতে জলাবদ্ধতা না হয়।\n২. ক্ষেতের পানি নিষ্কাশনের নালা পরিষ্কার রাখুন।\n৩. বৃষ্টির পূর্বাভাস থাকলে কীটনাশক স্প্রে পরিহার করুন।'
        : '1. Hold irrigation for 24 hours if rainfall is expected to avoid waterlogging.\n2. Keep field drainage channels clear.\n3. Avoid spraying pesticides before expected rain.';
  } else if (text.includes('মাটি') || text.includes('দোআঁশ') || text.includes('soil')) {
    crop = language === 'bn' ? 'আলু, ভুট্টা, বাদাম ও সবজি' : 'Potato, Maize, Groundnut & Vegetables';
    category = language === 'bn' ? 'মাটি ও ফসল নির্বাচন' : 'Soil & Crop Selection';
    advisory =
      language === 'bn'
        ? 'বেলে দোআঁশ মাটি পানি নিষ্কাশনের জন্য অত্যন্ত উপযোগী। এই মাটিতে আলু, মিষ্টি আলু, ভুট্টা, চিনাবাদাম, তরমুজ, টমেটো ও মরিচের ফলন সবচেয়ে ভালো হয়।'
        : 'Sandy loam soil drains well and is ideal for Potato, Maize, Groundnut, Watermelon, Tomato, and Chili.';
  } else if (text.includes('কলা') || text.includes('banana')) {
    crop = language === 'bn' ? 'কলা (Banana)' : 'Banana';
    advisory =
      language === 'bn'
        ? '১. কলার পাতায় সিগাটোকা বা কালো দাগ রোগ দেখা দিলে আক্রান্ত শুকনো পাতা কেটে পুড়িয়ে ফেলুন।\n২. প্রপিকোনাজল (টিল্ট ০.৫ মিলি/লিটার) বা ম্যানকোজেব স্প্রে করুন।\n৩. গোড়ায় পানি জমতে দেবেন না।'
        : '1. Prune and burn dry leaves affected by Sigatoka spot.\n2. Spray Propiconazole (0.5 ml/L) or Mancozeb.\n3. Ensure good drainage around the base.';
  }

  return {
    query_category: category,
    crop_type: crop,
    estimated_planting_date: language === 'bn' ? 'মৌসুমি রোপণ (নভেম্বর - ডিসেম্বর)' : 'Seasonal Planting (Nov - Dec)',
    observed_damage_description: transcript,
    geographic_union: area,
    expert_advisory: advisory,
  };
};

export const diagnoseCropImage = async (
  imageFile,
  sampleId = null,
  cropType = null,
  union = 'Rangpur Sadar',
  language = 'bn',
  plantPart = 'leaf'
) => {
  await delay(550);
  const hint = `${sampleId || ''} ${cropType || ''} ${imageFile?.name || ''}`.toLowerCase();

  let profile = DISEASE_PROFILES.default;
  let resolvedCrop = cropType && cropType !== 'Auto-Detect' ? cropType : 'Potato (আলু)';

  if (hint.includes('rice') || hint.includes('धान') || hint.includes('ধান') || hint.includes('blast')) {
    profile = DISEASE_PROFILES.rice;
    if (!cropType || cropType === 'Auto-Detect') resolvedCrop = 'Rice (ধান)';
  } else if (hint.includes('potato') || hint.includes('আলু') || hint.includes('blight')) {
    profile = DISEASE_PROFILES.potato;
    if (!cropType || cropType === 'Auto-Detect') resolvedCrop = 'Potato (আলু)';
  }

  const partLabel =
    plantPart && plantPart !== 'auto'
      ? plantPart
      : language === 'bn'
        ? 'পাতা (Leaf)'
        : 'Leaf';

  return {
    name: language === 'bn' ? profile.nameBn : profile.nameEn,
    pathogen: profile.pathogen,
    severity: profile.severity,
    cropType: resolvedCrop,
    plantPart: partLabel,
    damagePercentage: profile.damagePercentage,
    bounding_boxes: [
      { x: 0.24, y: 0.28, w: 0.18, h: 0.16 },
      { x: 0.52, y: 0.44, w: 0.22, h: 0.19 },
    ],
    visibleSymptoms: language === 'bn' ? profile.visibleSymptomsBn : profile.visibleSymptomsEn,
    description: language === 'bn' ? profile.descriptionBn : profile.descriptionEn,
    root_cause: language === 'bn' ? profile.rootCauseBn : profile.rootCauseEn,
    organicRemedy: language === 'bn' ? profile.organicBn : profile.organicEn,
    chemicalRemedy: language === 'bn' ? profile.chemicalBn : profile.chemicalEn,
    commercialMedicines: profile.commercialMedicines,
    phiDays: profile.phiDays,
    sprayAdvice: language === 'bn' ? profile.sprayAdviceBn : profile.sprayAdviceEn,
    isHealthy: false,
    inDatabase: true,
    union,
  };
};

export const fetchWeatherAdvisory = async (
  unionName = 'Rangpur Sadar',
  language = 'bn',
  lat = null,
  lon = null
) => {
  await delay(250);
  const isNorth = lat ? lat > 24.5 : true;
  const temp = isNorth ? 22 : 25;
  const humidity = isNorth ? 74 : 78;
  const wind = isNorth ? 9 : 12;

  return {
    city: unionName && unionName !== 'GPS' ? unionName : language === 'bn' ? 'বগুড়া কৃষি অঞ্চল' : 'Bogura Agro Hub',
    cityEn: unionName && unionName !== 'GPS' ? unionName : 'Bogura Agro Hub',
    lat: lat ?? 24.8465,
    lon: lon ?? 89.3777,
    temperature: temp,
    feelsLike: temp + 1,
    humidity,
    windSpeed: wind,
    rainInHours: 0,
    conditionIcon: '⛅',
    condition: language === 'bn' ? 'হালকা মেঘলা ও শুষ্ক আবহাওয়া' : 'Partly Cloudy & Mild',
    rainForecast:
      language === 'bn'
        ? 'আগামী ২৪ ঘণ্টায় বৃষ্টির সম্ভাবনা কম (১৫%)'
        : 'Low rainfall probability in next 24 hours (15%)',
    updatedAt: language === 'bn' ? 'এইমাত্র' : 'Just now',
    advisories: {
      spray: {
        status: 'safe',
        title: language === 'bn' ? 'বালাইনাশক স্প্রে করার উপযুক্ত সময়' : 'Optimal Window for Spraying',
        desc:
          language === 'bn'
            ? 'বাতাসের গতি কম ও বৃষ্টির ঝুঁকি না থাকায় আজ সকাল ৯-১১টা বা বিকেলে স্প্রে করা নিরাপদ।'
            : 'Calm winds and low rain risk make morning (9-11 AM) or late afternoon safe for foliar sprays.',
      },
      irrigation: {
        status: 'warning',
        title: language === 'bn' ? 'হালকা সম্পূরক সেচের প্রয়োজন হতে পারে' : 'Monitor Topsoil Moisture',
        desc:
          language === 'bn'
            ? 'মাটির উপরিভাগ শুকনো হলে সন্ধ্যার দিকে হালকা সেচ দিন; অতিরিক্ত পানি জমতে দেবেন না।'
            : 'Apply light evening irrigation if topsoil is dry; avoid waterlogging.',
      },
      harvestDrying: {
        status: 'safe',
        title: language === 'bn' ? 'ফসল কর্তন ও রোদে শুকানোর অনুকূল পরিবেশ' : 'Favorable Harvest & Drying Conditions',
        desc:
          language === 'bn'
            ? 'পাকা ধান বা রবি শস্য কর্তন এবং চাতালে শুকানোর জন্য আবহাওয়া অনুকূল।'
            : 'Dry daytime air supports clean harvesting and sun drying.',
      },
      diseaseRisk: {
        status: 'warning',
        title: language === 'bn' ? 'শিশিরজনিত ছত্রাকের মাঝারি ঝুঁকি' : 'Moderate Dew Fungal Risk',
        desc:
          language === 'bn'
            ? 'ভোরবেলা ঘন শিশিরের কারণে আলু ও টমেটোর পাতায় মড়ক রোগের লক্ষণ নিয়মিত পর্যবেক্ষণ করুন।'
            : 'Inspect potato and tomato foliage regularly for early blight or late blight spots after morning dew.',
      },
    },
    disasterRisk: {
      flood: {
        status: 'safe',
        probability: 8,
        title: language === 'bn' ? 'জলাবদ্ধতা ও বন্যার ঝুঁকি' : 'Flood & Waterlogging Risk',
        desc:
          language === 'bn'
            ? 'নদ-নদীর পানি স্বাভাবিক এবং ভারী বর্ষণের পূর্বাভাস নেই।'
            : 'River levels remain normal with no heavy rainfall alerts.',
        action:
          language === 'bn'
            ? 'স্বাভাবিক মাঠ পরিচর্যা ও পানি নিষ্কাশন নালা পরিষ্কার রাখুন।'
            : 'Continue routine field care and keep drainage channels clear.',
      },
      drought: {
        status: 'warning',
        probability: 32,
        title: language === 'bn' ? 'শুষ্কতা ও মাটির রস ঘাটতি' : 'Topsoil Dryness & Moisture Deficit',
        desc:
          language === 'bn'
            ? 'শুষ্ক বাতাসের কারণে উঁচু জমিতে মাটির আর্দ্রতা দ্রুত কমতে পারে।'
            : 'Dry breezes may gradually lower topsoil moisture on upland plots.',
        action:
          language === 'bn'
            ? 'খড় বা কচুরিপানা দিয়ে মালচিং ব্যবহার করলে মাটির রস সংরক্ষিত থাকবে।'
            : 'Use straw mulching around root zones to retain soil moisture.',
      },
      cyclone: {
        status: 'safe',
        probability: 5,
        title: language === 'bn' ? 'ঝড় ও কালবৈশাখী সতর্কতা' : 'Storm & High Wind Alert',
        desc:
          language === 'bn'
            ? 'আগামী ৪৮ ঘণ্টায় কোনো দমকা হাওয়া বা ঝড়ের সংকেত নেই।'
            : 'No squall or cyclonic wind warnings forecast over the next 48 hours.',
        action:
          language === 'bn'
            ? 'সবজি মাচা ও কলাগাছের খুঁটি নিয়মিত পরীক্ষা করে রাখুন।'
            : 'Keep vegetable trellises and banana props securely staked.',
      },
    },
  };
};

export const fetchMarketBenchmarks = async () => {
  await delay(150);
  return MARKET_BENCHMARKS;
};

export const checkMarketAnomaly = async (crop, offeredPrice, language = 'bn') => {
  await delay(220);
  const match =
    MARKET_BENCHMARKS.find((b) => b.crop === crop) ||
    MARKET_BENCHMARKS.find((b) => crop && b.crop.toLowerCase().includes(crop.toLowerCase())) ||
    MARKET_BENCHMARKS[0];

  const offered = Number(offeredPrice) || 0;
  const benchmark = match.averagePrice;
  const undercutRatio = benchmark > 0 ? (benchmark - offered) / benchmark : 0;
  const isUndercut = undercutRatio > 0.1;
  const undercutPercentage = isUndercut ? Math.round(undercutRatio * 100) : 0;

  return {
    crop: match.crop,
    offeredPrice: offered,
    benchmarkPrice: benchmark,
    retailPrice: match.retailPrice,
    isUndercut,
    undercutPercentage,
    volatility: isUndercut
      ? language === 'bn'
        ? 'মাঝারি (Medium)'
        : 'Medium'
      : language === 'bn'
        ? 'স্বাভাবিক / কম (Low)'
        : 'Low',
    optimalSellingWindow: isUndercut
      ? language === 'bn'
        ? 'স্থানীয় পাইকারি আড়তে দর স্বাভাবিক হতে ৪ থেকে ৬ দিন অপেক্ষা করুন'
        : 'Wait 4 to 6 days for local wholesale mandi rate recovery'
      : language === 'bn'
        ? 'সর্বোত্তম বিক্রির সময়: এখনই অথবা আগামী ৪৮ ঘণ্টার মধ্যে বিক্রি করুন'
        : 'Optimal selling window: Sell now or within next 48 hours',
  };
};

export const requestAudioTTS = async () => {
  return { audio_url: null };
};

export const sendAgroChatPrompt = async (prompt, language = 'bn', location = null) => {
  await delay(350);
  const result = await processVoiceIntake(prompt, language, location ? { areaName: location } : null);
  return {
    response:
      language === 'bn'
        ? `📌 বিষয়: ${result.query_category}\n🌾 ফসল: ${result.crop_type}\n\n${result.expert_advisory}`
        : `Topic: ${result.query_category}\nCrop: ${result.crop_type}\n\n${result.expert_advisory}`,
  };
};
