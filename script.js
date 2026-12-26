/* ==========================================================================
   ThaljCool (ثلج كول) — Interactive Logic, Bilingual Switch & WhatsApp Dispatch
   WhatsApp: 0567009846 (+966 56 700 9846)
   ========================================================================== */

const WHATSAPP_INTL = '966567009846';
const PHONE_DISPLAY = '0567009846';

let currentLang = 'en';

const i18n = {
  en: {
    brandSub: 'HVAC · Saudi Arabia',
    navServices: 'Services',
    navAcTypes: 'AC Types',
    navBrands: 'Brands',
    navCalc: 'AC Calculator',
    navPlans: 'Maintenance Plans',
    navCoverage: 'Coverage',
    navContact: 'Book Now',
    navWhatsapp: 'WhatsApp Us',
    langSwitchLabel: 'العربية',

    heroKicker: 'Saudi Arabia Cooling Specialists',
    heroTitle: 'Built for Peak Saudi Summer Heat.',
    heroDesc:
      'Fast AC installation, emergency repairs, high-pressure jet cleaning, and commercial VRF solutions across Saudi Arabia — direct booking via WhatsApp.',
    heroBtnWhatsapp: 'Book on WhatsApp · 0567009846',
    heroBtnCalc: 'Estimate AC Size',

    trust1Val: 'Same Day',
    trust1Lbl: 'Fast Technician Dispatch',
    trust2Val: 'T3 Ready',
    trust2Lbl: 'Engineered for 50°C+ Heat',
    trust3Val: '90-Day',
    trust3Lbl: 'Service & Parts Warranty',
    trust4Val: '24 / 7',
    trust4Lbl: 'WhatsApp Booking Support',

    servicesEyebrow: 'What We Do',
    servicesTitle: 'Complete HVAC Care for Homes & Businesses',
    servicesSubtitle:
      'From a single bedroom split unit to full commercial rooftop VRF installations, ThaljCool delivers reliable cooling with honest pricing.',
    askWhatsapp: 'Request on WhatsApp',

    s1Title: 'Split & Inverter Installation',
    s1Desc:
      'Precision mounting, vacuuming, copper piping, and electrical setup for all major inverter and split AC brands.',
    s2Title: 'AC Repair & Fault Diagnostics',
    s2Desc:
      'Rapid troubleshooting for weak cooling, compressor faults, PCB issues, capacitor replacements, and refrigerant leaks.',
    s3Title: 'Deep Jet Wash & Cleaning',
    s3Desc:
      'Mess-free protective bag wash for indoor coils, blowers, drain lines, and outdoor condenser rinsing to cut electricity bills.',
    s4Title: 'Central & Concealed Ducted AC',
    s4Desc:
      'Duct fabrication, airflow balancing, thermostat upgrades, and diffuser cleaning for modern Saudi villas and apartments.',
    s5Title: 'Commercial VRF & Rooftop Units',
    s5Desc:
      'Scheduled maintenance and engineering support for offices, retail showrooms, mosques, warehouses, and restaurants.',
    s6Title: 'Annual Maintenance Contracts',
    s6Desc:
      'Preventive seasonal tune-ups before peak summer starts, priority emergency call-outs, and discounted spare parts.',

    typesEyebrow: 'Every Unit Type',
    typesTitle: 'AC Systems & Complete Works We Handle',
    typesSubtitle:
      'Whether home, villa, mosque, or commercial building — we handle every AC type and every technical job from copper piping to shifting.',
    t1Title: 'Package Units',
    t1Desc: 'Rooftop & central package AC servicing, belts, compressors, and wash.',
    t2Title: 'Mini Split AC',
    t2Desc: 'Wall-mounted inverter & non-inverter split installation, wash, and repair.',
    t3Title: 'Duct Split (Concealed)',
    t3Desc: 'Ceiling duct split piping, balancing, thermostat repair, and grille cleaning.',
    t4Title: 'Cassette AC',
    t4Desc: '4-way ceiling cassette pump cleaning, leak repair, and maintenance.',
    t5Title: 'Floor Standing (Dolabi)',
    t5Desc: 'Heavy-duty tower / dolabi AC for majlis, halls, and mosques.',
    t6Title: 'Window AC',
    t6Desc: 'Fast pull-out washing, compressor & thermostat repair, and shifting.',
    worksHeader: 'All Works We Do For Every AC Type',
    wPiping: 'Copper Piping',
    wMaint: 'Maintenance',
    wClean: 'Deep Cleaning',
    wWash: 'Jet Wash',
    wTransfer: 'AC Transfer',

    brandsEyebrow: 'All Major Brands',
    brandsTitle: 'AC Brands We Service & Repair in Saudi Arabia',
    brandsSubtitle:
      'Tap any brand below to book piping, cleaning, washing, transfer, repair, or maintenance directly on WhatsApp.',
    brandCta: 'Book Service →',
    bYork: 'York',
    bCarrier: 'Carrier',
    bTrane: 'Trane',
    bFuji: 'Fuji / Fujitsu',
    bLG: 'LG',
    bSamsung: 'Samsung',
    bMitsubishi: 'Mitsubishi',
    bDaikin: 'Daikin',
    bGree: 'Gree',
    bZamil: 'Zamil',
    bOGeneral: 'O General',
    bMidea: 'Midea',
    bToshiba: 'Toshiba',
    bHaier: 'Haier',
    bTCL: 'TCL',
    bRheem: 'Rheem',
    brandsNote:
      'We also service Basic, Nikai, Hitachi, Panasonic, SKM, Classic, Hisense & more. All brand names and logos belong to their respective owners; ThaljCool is an independent HVAC service provider.',

    resEyebrow: 'Residential Comfort',
    resTitle: 'Spotless Work Inside Your Home',
    resDesc:
      'Our uniformed technicians protect your walls and furniture with clean drop cloths and pressure-wash covers while restoring factory-level cooling performance.',
    resF1: 'Digital manifold pressure checks for exact R410A & R32 gas levels',
    resF2: 'Zero-mess indoor coil jet washing inside apartments and villas',
    resF3: 'Upfront written quote on WhatsApp before any repair starts',
    resCta: 'Schedule Home Visit',

    comEyebrow: 'Commercial & Industrial',
    comTitle: 'Reliable Cooling for Saudi Workspaces',
    comDesc:
      'Downtime in July costs customers and revenue. We maintain multi-unit rooftop condensers, package units, and VRF systems so your building stays cool all summer.',
    comF1: 'Flexible after-hours servicing for offices, shops, and mosques',
    comF2: 'Dedicated AMC inspection logs and compressor health reports',
    comF3: 'Priority rapid response for urgent commercial cooling outages',
    comCta: 'Request Site Inspection',

    calcEyebrow: 'Free Sizing Tool',
    calcTitle: 'AC Capacity Calculator for Saudi Climate',
    calcSubtitle:
      'Standard online calculators underestimate Gulf summers. Use our T3-calibrated tool to estimate the right BTU and tonnage before buying or upgrading.',
    calcLen: 'Room Length (meters)',
    calcWid: 'Room Width (meters)',
    calcType: 'Room Type',
    calcSun: 'Floor / Sun Exposure',
    optBedroom: 'Bedroom / Living Room',
    optMajlis: 'Large Majlis / Dining Hall',
    optKitchen: 'Kitchen / High Heat Room',
    optOffice: 'Office / Retail Shop',
    optShaded: 'Ground Floor / Shaded',
    optMiddle: 'Middle Floor / Moderate Sun',
    optTop: 'Top Floor / Direct Afternoon Sun',
    calcResultLabel: 'Recommended Cooling Capacity',
    calcAreaLbl: 'Floor Area',
    calcUnitLbl: 'Suggested Setup',
    calcBtn: 'Send This Size to WhatsApp',

    plansEyebrow: 'Annual Maintenance',
    plansTitle: 'Stay Ahead of the Summer Rush',
    plansSubtitle:
      'Prevent costly compressor failures and high electricity bills with scheduled preventive maintenance plans.',
    p1Tier: 'Apartments',
    p1Name: 'Residential Care',
    p1Desc: 'Ideal for apartments with up to 5 split or window AC units.',
    p1F1: '2 full jet-wash services per year',
    p1F2: 'Filter, coil & drain-line flush',
    p1F3: 'Electrical & capacitor safety check',
    p1F4: 'Priority WhatsApp scheduling',
    p2Tier: 'Most Popular',
    p2Name: 'Villa Complete',
    p2Desc: 'Designed for family villas running split and concealed ducted systems.',
    p2F1: '3 preventive tune-ups per year',
    p2F2: 'Pre-summer outdoor condenser deep wash',
    p2F3: 'Refrigerant pressure & leak inspection',
    p2F4: '15% discount on spare parts',
    p3Tier: 'Business',
    p3Name: 'Commercial AMC',
    p3Desc: 'Tailored contracts for offices, showrooms, mosques, and restaurants.',
    p3F1: 'Quarterly or monthly visit schedule',
    p3F2: 'VRF, package & central duct coverage',
    p3F3: 'Same-day emergency breakdown priority',
    p3F4: 'Asset health reports & VAT invoicing',
    planBtn: 'Inquire on WhatsApp',

    covEyebrow: 'Service Areas',
    covTitle: 'Serving Major Cities Across Saudi Arabia',
    covSubtitle:
      'Message us on WhatsApp with your district and location pin to confirm same-day technician availability in your area.',
    c1: 'Riyadh',
    c1r: 'Central Province',
    c2: 'Jeddah',
    c2r: 'Western Province',
    c3: 'Dammam',
    c3r: 'Eastern Province',
    c4: 'Al Khobar',
    c4r: 'Eastern Province',
    c5: 'Makkah',
    c5r: 'Western Province',
    c6: 'Madinah',
    c6r: 'Western Province',
    c7: 'Jubail',
    c7r: 'Eastern Province',
    c8: 'Taif & Abha',
    c8r: 'Highland Regions',

    bookEyebrow: 'Fast Booking',
    bookTitle: 'Book Your AC Service on WhatsApp',
    bookSubtitle:
      'Fill out the quick form below — your details will open directly in WhatsApp so you can send your booking and location pin in one tap.',
    contactWaTitle: 'Direct WhatsApp',
    contactCallTitle: 'Phone Call',
    contactHoursTitle: 'Working Hours',
    contactHoursVal: 'Sat – Fri · 8:00 AM – 11:00 PM (Emergency 24/7)',
    fName: 'Your Name',
    fNamePh: 'e.g., Abdullah Al-Harbi',
    fCity: 'City',
    fService: 'Service Needed',
    fAcType: 'AC System Type',
    fUnits: 'Number of Units',
    fNotes: 'Issue Description / District',
    fNotesPh: 'Example: Living room split AC blowing warm air in Al Olaya district...',
    fSubmit: 'Send Booking via WhatsApp',
    feedbackTitle: 'WhatsApp message ready for 0567009846!',
    feedbackDesc: 'If WhatsApp did not open automatically, click Open WhatsApp below or copy your formatted booking message.',
    btnOpenWa: 'Open WhatsApp',
    btnCopyMsg: 'Copy Message',
    copiedText: 'Copied!',

    faqEyebrow: 'Common Questions',
    faqTitle: 'Frequently Asked Questions',
    q1: 'Why is my AC running but not cooling well in peak summer?',
    a1: 'The most common causes in Saudi Arabia are sand-clogged outdoor condenser coils, dirty indoor filters, low refrigerant from a slow leak, or a failing run capacitor. A proper pressure check and jet wash restores cooling quickly.',
    q2: 'How often should AC units be deep cleaned in Saudi Arabia?',
    a2: 'Due to fine dust and sandstorms, wash indoor mesh filters every 3–4 weeks and schedule a full pressure jet wash of indoor coils and outdoor condensers at least twice a year — especially before May.',
    q3: 'Do you supply genuine R410A, R32, and R22 refrigerants?',
    a3: 'Yes. We test for leaks before charging gas so you never pay twice for refrigerant that leaks back out, and we use verified digital gauges for exact factory pressure.',
    q4: 'How fast can I book a technician?',
    a4: 'Send your city, district, and AC issue on WhatsApp (0567009846). We confirm available same-day or next-morning slots within minutes during operating hours.',
    q5: 'Is there a warranty on repairs and spare parts?',
    a5: 'Yes, all repairs and replaced parts include a 90-day workmanship warranty. Any warranty terms for new equipment installations follow the manufacturer policy.',

    footerDesc: 'ThaljCool delivers fast, dependable residential and commercial HVAC installation, cleaning, and repair across Saudi Arabia.',
    footerLinks: 'Quick Links',
    footerServices: 'Services',
    footerContact: 'Contact',
    footerRights: '© 2026 ThaljCool (ثلج كول). All rights reserved.',
    floatLabel: 'WhatsApp',

    areaUnit: 'm²',
    btuUnit: 'BTU/hr',
    tonLabel: 'Tons',
    unitsWord: 'unit(s)',
    suggestSingle: '1 × {s} Split AC',
    suggestMulti: '2 × {s} Split Units (even cooling)',
    calcRecText:
      'Calibrated for Saudi Arabia T3 summer ambient heat ({t}°C+ design). Ask us on WhatsApp to compare trusted inverter models for your room.'
  },
  ar: {
    brandSub: 'تكييف وتبريد · السعودية',
    navServices: 'الخدمات',
    navAcTypes: 'أنواع المكيفات',
    navBrands: 'الماركات',
    navCalc: 'حاسبة التكييف',
    navPlans: 'عقود الصيانة',
    navCoverage: 'مناطق الخدمة',
    navContact: 'احجز الآن',
    navWhatsapp: 'تواصل واتساب',
    langSwitchLabel: 'EN',

    heroKicker: 'متخصصو التكييف والتبريد في السعودية',
    heroTitle: 'تبريد مصمم لصيف المملكة القاسي.',
    heroDesc:
      'تركيب وصيانة وتنظيف مكيفات سبليت ومركزي ومشاريع VRF في المملكة العربية السعودية — حجز مباشر وسريع عبر الواتساب.',
    heroBtnWhatsapp: 'احجز عبر واتساب · 0567009846',
    heroBtnCalc: 'احسب سعة المكيف',

    trust1Val: 'نفس اليوم',
    trust1Lbl: 'سرعة وصول الفني',
    trust2Val: 'فئة T3',
    trust2Lbl: 'مناسب لحرارة تتجاوز 50°م',
    trust3Val: '90 يوماً',
    trust3Lbl: 'ضمان الصيانة والقطع',
    trust4Val: '24 / 7',
    trust4Lbl: 'دعم وحجز عبر واتساب',

    servicesEyebrow: 'خدماتنا',
    servicesTitle: 'حلول تكييف متكاملة للمنازل والشركات',
    servicesSubtitle:
      'من صيانة مكيف سبليت واحد إلى أنظمة التكييف المركزي و VRF التجارية، تقدم ثلج كول خدمة موثوقة بأسعار واضحة.',
    askWhatsapp: 'اطلب عبر واتساب',

    s1Title: 'تركيب مكيفات سبليت وإنفرتر',
    s1Desc:
      'تركيب احترافي وتأسيس مواسير النحاس وسحب الفاكيوم وفحص التمديدات الكهربائية لجميع الماركات العالمية.',
    s2Title: 'إصلاح الأعطال وتشخيصها',
    s2Desc:
      'فحص سريع لضعف التبريد، أعطال الكمبروسر، الكروت الإلكترونية، الكباستور، وتسربات غاز الفريون.',
    s3Title: 'غسيل وتنظيف بالضغط العالي',
    s3Desc:
      'غسيل داخلي بكيس الحماية بدون أي فوضى، وتنظيف الوحدة الخارجية والملفات لتقليل فاتورة الكهرباء.',
    s4Title: 'تكييف مركزي ومخفي (دكت)',
    s4Desc:
      'تنظيف وصيانة مجاري الهواء، موازنة تدفق التبريد، وترقية الثرموستات للفلل والشقق الحديثة.',
    s5Title: 'أنظمة VRF والمكيفات التجارية',
    s5Desc:
      'صيانة وهندسة تبريد للمكاتب والمعارض والمساجد والمستودعات والمطاعم ووحدات السطح الباكج.',
    s6Title: 'عقود الصيانة السنوية',
    s6Desc:
      'زيارات وقائية قبل ذروة الصيف، أولوية في حالات الطوارئ، وخصومات خاصة على قطع الغيار.',

    typesEyebrow: 'جميع أنواع المكيفات',
    typesTitle: 'أنظمة التكييف وكافة الأعمال التي ننفذها',
    typesSubtitle:
      'سواء للمنازل أو الفلل أو المساجد أو المباني التجارية — نعمل على جميع أنواع المكيفات من تمديد النحاس حتى الفك والنقل.',
    t1Title: 'وحدات باكج (Package)',
    t1Desc: 'صيانة وغسيل وحدات الباكج المركزية والأسطح والسيور والكمبروسر.',
    t2Title: 'ميني سبليت (Mini Split)',
    t2Desc: 'تركيب وغسيل وصيانة جميع مكيفات السبليت والإنفرتر الجدارية.',
    t3Title: 'دكت سبليت / مخفي',
    t3Desc: 'تمديد وصيانة مجاري الهواء وموازنة التبريد وتنظيف الجريلات والثرموستات.',
    t4Title: 'مكيف كاسيت (Cassette)',
    t4Desc: 'تنظيف مضخة الصرف وإصلاح التسربات وصيانة مكيفات السقف 4 اتجاهات.',
    t5Title: 'دولابي (قائم أرضي)',
    t5Desc: 'صيانة وتنظيف مكيفات الدولابي العمودية للمجالس والقاعات والمساجد.',
    t6Title: 'مكيف شباك (Window)',
    t6Desc: 'سحب وغسيل سريع وإصلاح الكمبروسر والثرموستات والنقل والتركيب.',
    worksHeader: 'جميع الأعمال التي نقدمها لكل أنواع المكيفات',
    wPiping: 'تمديد مواسير النحاس',
    wMaint: 'الصيانة',
    wClean: 'التنظيف العميق',
    wWash: 'غسيل بالضغط',
    wTransfer: 'فك ونقل وتركيب',

    brandsEyebrow: 'جميع الماركات الشهيرة',
    brandsTitle: 'ماركات المكيفات التي نخدمها ونصونها في السعودية',
    brandsSubtitle:
      'اضغط على أي ماركة لحجز خدمات تمديد النحاس أو التنظيف أو الغسيل أو النقل أو الصيانة عبر واتساب.',
    brandCta: 'احجز الخدمة ←',
    bYork: 'يورك (York)',
    bCarrier: 'كاريير (Carrier)',
    bTrane: 'ترين (Trane)',
    bFuji: 'فوجي / فوجيتسو',
    bLG: 'إل جي (LG)',
    bSamsung: 'سامسونج (Samsung)',
    bMitsubishi: 'ميتسوبيشي (Mitsubishi)',
    bDaikin: 'دايكن (Daikin)',
    bGree: 'جري (Gree)',
    bZamil: 'الزامل (Zamil)',
    bOGeneral: 'أو جنرال (O General)',
    bMidea: 'ميديا (Midea)',
    bToshiba: 'توشيبا (Toshiba)',
    bHaier: 'هاير (Haier)',
    bTCL: 'تي سي إل (TCL)',
    bRheem: 'رييم (Rheem)',
    brandsNote:
      'نخدم أيضاً بيسك ونيكاي وهيتاشي وباناسونيك وإس كي إم وكلاسيك وهايسنس وغيرها. جميع الأسماء والشعارات مملوكة لأصحابها وثلج كول مزود خدمة تكييف مستقل.',

    resEyebrow: 'راحة المنزل',
    resTitle: 'عمل نظيف ومرتب داخل منزلك',
    resDesc:
      'يحرص فنيونا بالزي الرسمي على حماية الأثاث والجدران بأغطية خاصة أثناء الغسيل لإعادة المكيف لكفاءته العالية بدون أي إزعاج.',
    resF1: 'قياس ضغط فريون R410A و R32 رقمياً لضمان النسبة الصحيحة',
    resF2: 'غسيل الوحدات الداخلية بالكيس المانع للرش داخل الشقق والفلل',
    resF3: 'تسعير واضح ومسبق عبر واتساب قبل بدء أي إصلاح',
    resCta: 'احجز زيارة منزلية',

    comEyebrow: 'المشاريع والتجاري',
    comTitle: 'تبريد مستقر لأعمالك ومنشآتك',
    comDesc:
      'توقف التكييف في ذروة الصيف يؤثر على عملائك وعملك. نوفر صيانة احترافية للوحدات المركزية وأنظمة VRF لتبقى منشأتك باردة طوال العام.',
    comF1: 'مواعيد صيانة مرنة خارج أوقات الدوام للمكاتب والمحلات والمساجد',
    comF2: 'تقارير فحص دورية ضمن عقود الصيانة السنوية للمباني',
    comF3: 'استجابة سريعة لأعطال التبريد التجارية الطارئة',
    comCta: 'اطلب معاينة موقع',

    calcEyebrow: 'أداة مجانية',
    calcTitle: 'حاسبة قدرة المكيف لأجواء السعودية',
    calcSubtitle:
      'الحاسبات العادية لا تراعي حرارة الصيف المرتفعة في الخليج. استخدم حاسبتنا المخصصة لفئة T3 لمعرفة السعة المناسبة قبل الشراء.',
    calcLen: 'طول الغرفة (متر)',
    calcWid: 'عرض الغرفة (متر)',
    calcType: 'نوع الغرفة',
    calcSun: 'الطابق / التعرض للشمس',
    optBedroom: 'غرفة نوم / صالة معيشة',
    optMajlis: 'مجلس كبير / صالة طعام',
    optKitchen: 'مطبخ / غرفة عالية الحرارة',
    optOffice: 'مكتب / محل تجاري',
    optShaded: 'دور أرضي / مظلل',
    optMiddle: 'دور أوسط / شمس متوسطة',
    optTop: 'دور أخير / شمس مباشرة عصراً',
    calcResultLabel: 'سعة التبريد الموصى بها',
    calcAreaLbl: 'مساحة الغرفة',
    calcUnitLbl: 'التوزيع المقترح',
    calcBtn: 'أرسل هذا المقاس على واتساب',

    plansEyebrow: 'الصيانة السنوية',
    plansTitle: 'استعد للصيف قبل الزحام',
    plansSubtitle:
      'تجنب الأعطال المفاجئة للكمبروسر وارتفاع فاتورة الكهرباء من خلال برامج الصيانة الوقائية المنتظمة.',
    p1Tier: 'للشقق',
    p1Name: 'باقة العناية المنزلية',
    p1Desc: 'مثالية للشقق التي تحتوي حتى 5 مكيفات سبليت أو شباك.',
    p1F1: 'زيارتان غسيل بالضغط العالي سنوياً',
    p1F2: 'تنظيف الفلاتر والملفات وخطوط التصريف',
    p1F3: 'فحص التمديدات الكهربائية والكباستور',
    p1F4: 'أولوية الحجز عبر الواتساب',
    p2Tier: 'الأكثر طلباً',
    p2Name: 'باقة الفيلا المتكاملة',
    p2Desc: 'مصممة للفلل العائلية التي تعتمد على مكيفات سبليت أو مخفي.',
    p2F1: '3 زيارات صيانة وقائية سنوياً',
    p2F2: 'غسيل عميق للوحدات الخارجية قبل الصيف',
    p2F3: 'فحص ضغط الفريون والكشف عن التسربات',
    p2F4: 'خصم 15% على قطع الغيار',
    p3Tier: 'للشركات',
    p3Name: 'عقود الصيانة التجارية',
    p3Desc: 'عقود مخصصة للمكاتب والمعارض والمساجد والمطاعم.',
    p3F1: 'جدول زيارات شهري أو ربع سنوي',
    p3F2: 'تغطية لأنظمة VRF والباكج والتكييف المركزي',
    p3F3: 'أولوية قصوى للأعطال الطارئة بنفس اليوم',
    p3F4: 'تقارير حالة الأجهزة وفواتير ضريبية',
    planBtn: 'استفسر عبر واتساب',

    covEyebrow: 'مناطق التغطية',
    covTitle: 'نخدم المدن الرئيسية في المملكة',
    covSubtitle:
      'راسلنا على واتساب باسم الحي والموقع لتأكيد توفر أقرب فني لك في نفس اليوم.',
    c1: 'الرياض',
    c1r: 'المنطقة الوسطى',
    c2: 'جدة',
    c2r: 'المنطقة الغربية',
    c3: 'الدمام',
    c3r: 'المنطقة الشرقية',
    c4: 'الخبر',
    c4r: 'المنطقة الشرقية',
    c5: 'مكة المكرمة',
    c5r: 'المنطقة الغربية',
    c6: 'المدينة المنورة',
    c6r: 'المنطقة الغربية',
    c7: 'الجبيل',
    c7r: 'المنطقة الشرقية',
    c8: 'الطائف وأبها',
    c8r: 'المناطق المرتفعة',

    bookEyebrow: 'حجز سريع',
    bookTitle: 'احجز خدمة التكييف عبر واتساب',
    bookSubtitle:
      'املأ البيانات التالية وستفتح رسالتك جاهزة في واتساب لإرسال تفاصيل طلبك والموقع بضغطة زر.',
    contactWaTitle: 'واتساب مباشر',
    contactCallTitle: 'اتصال هاتفي',
    contactHoursTitle: 'أوقات العمل',
    contactHoursVal: 'يومياً · 8:00 ص – 11:00 م (طوارئ 24 ساعة)',
    fName: 'الاسم الكامل',
    fNamePh: 'مثال: عبدالله الحربي',
    fCity: 'المدينة',
    fService: 'الخدمة المطلوبة',
    fAcType: 'نوع المكيف',
    fUnits: 'عدد المكيفات',
    fNotes: 'وصف المشكلة / الحي',
    fNotesPh: 'مثال: مكيف الصالة سبليت لا يبرد جيداً في حي العليا...',
    fSubmit: 'إرسال الحجز عبر واتساب',
    feedbackTitle: 'تم تجهيز رسالة واتساب للرقم 0567009846!',
    feedbackDesc: 'إذا لم يفتح تطبيق واتساب تلقائياً، اضغط فتح واتساب بالأسفل أو انسخ الرسالة.',
    btnOpenWa: 'فتح واتساب',
    btnCopyMsg: 'نسخ الرسالة',
    copiedText: 'تم النسخ!',

    faqEyebrow: 'أسئلة شائعة',
    faqTitle: 'الأسئلة المتكررة',
    q1: 'لماذا يعمل المكيف ولا يبرد جيداً في ذروة الصيف؟',
    a1: 'أكثر الأسباب شيوعاً في المملكة هي تراكم الأتربة على الوحدة الخارجية، اتساخ الفلاتر الداخلية، نقص الفريون بسبب تسرب، أو ضعف الكباستور. الفحص الرقمي والغسيل العميق يعيدان التبريد سريعاً.',
    q2: 'كم مرة يجب غسيل المكيفات في السعودية؟',
    a2: 'بسبب الغبار والأتربة يفضل تنظيف الفلاتر الداخلية كل 3–4 أسابيع، وإجراء غسيل شامل بالضغط العالي مرتين على الأقل سنوياً خصوصاً قبل بداية الصيف.',
    q3: 'هل تستخدمون غاز فريون أصلي R410A و R32؟',
    a3: 'نعم، نفحص دائماً وجود أي تسرب قبل التعبئة حتى لا تخسر قيمة الغاز مرة أخرى، ونستخدم عدادات رقمية دقيقة لضبط الضغط الصحيح.',
    q4: 'كم تستغرق سرعة وصول الفني بعد الحجز؟',
    a4: 'أرسل مدينتك واسم الحي ونوع العطل على واتساب (0567009846)، ونؤكد لك أقرب موعد متاح في نفس اليوم أو صباح اليوم التالي خلال دقائق.',
    q5: 'هل يوجد ضمان على الصيانة وقطع الغيار؟',
    a5: 'نعم، جميع أعمال الإصلاح والقطع المستبدلة مشمولة بضمان عمل لمدة 90 يوماً.',

    footerDesc: 'ثلج كول تقدم خدمات تركيب وتنظيف وصيانة التكييف المنزلي والتجاري في المملكة العربية السعودية بسرعة وإتقان.',
    footerLinks: 'روابط سريعة',
    footerServices: 'خدماتنا',
    footerContact: 'تواصل معنا',
    footerRights: '© 2026 ثلج كول (ThaljCool). جميع الحقوق محفوظة.',
    floatLabel: 'واتساب',

    areaUnit: 'م²',
    btuUnit: 'وحدة/ساعة',
    tonLabel: 'طن',
    unitsWord: 'مكيف',
    suggestSingle: '1 × مكيف سبليت {s}',
    suggestMulti: '2 × مكيف سبليت {s} (توزيع أفضل)',
    calcRecText:
      'تم الحساب بناءً على حرارة الصيف في السعودية (تصميم T3 فوق {t}°م). راسلنا على واتساب لاختيار أفضل مكيف إنفرتر مناسب لغرفتك.'
  }
};

function buildWhatsAppUrl(text) {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(text)}`;
}

/* ==========================================================================
   Language Switching (English LTR <-> Arabic RTL)
   ========================================================================== */
function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const dict = i18n[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.placeholder = dict[key];
  });

  const langBtn = document.getElementById('langToggleBtn');
  if (langBtn) langBtn.textContent = dict.langSwitchLabel;

  const langBtnMobile = document.getElementById('langToggleMobile');
  if (langBtnMobile) langBtnMobile.textContent = dict.langSwitchLabel;

  // Refresh dynamic WhatsApp links on cards/hero
  updateStaticWhatsAppLinks();
  // Recalculate AC sizing output in active language
  updateCalculator();
}

function updateStaticWhatsAppLinks() {
  const isAr = currentLang === 'ar';

  document.querySelectorAll('[data-wa-service]').forEach((link) => {
    const serviceEn = link.getAttribute('data-wa-service');
    const serviceAr = link.getAttribute('data-wa-service-ar') || serviceEn;
    const msg = isAr
      ? `السلام عليكم ثلج كول، أرغب بالاستفسار عن خدمة: ${serviceAr}.`
      : `Hello ThaljCool, I would like to inquire about: ${serviceEn}.`;
    link.href = buildWhatsAppUrl(msg);
  });

  document.querySelectorAll('[data-wa-brand]').forEach((link) => {
    const brandEn = link.getAttribute('data-wa-brand');
    const brandAr = link.getAttribute('data-wa-brand-ar') || brandEn;
    const msg = isAr
      ? `السلام عليكم ثلج كول، لدي مكيف ماركة ${brandAr} وأرغب في خدمة (تمديد نحاس / صيانة / تنظيف / غسيل / فك ونقل). يرجى التواصل.`
      : `Hello ThaljCool, I need AC service (piping / maintenance / cleaning / wash / transfer) for my ${brandEn} unit. Please share availability.`;
    link.href = buildWhatsAppUrl(msg);
  });

  const heroMsg = isAr
    ? 'السلام عليكم ثلج كول، أرغب في حجز خدمة تكييف. يرجى تأكيد أقرب موعد متاح.'
    : 'Hello ThaljCool, I would like to book an AC service in Saudi Arabia. Please share available slots.';
  const heroBtn = document.getElementById('heroWaBtn');
  const floatBtn = document.getElementById('floatingWaBtn');
  const navWaBtn = document.getElementById('navWaBtn');
  if (heroBtn) heroBtn.href = buildWhatsAppUrl(heroMsg);
  if (floatBtn) floatBtn.href = buildWhatsAppUrl(heroMsg);
  if (navWaBtn) navWaBtn.href = buildWhatsAppUrl(heroMsg);
}

/* ==========================================================================
   AC Capacity Calculator (Calibrated for Saudi Arabia T3 Climate)
   ========================================================================== */
function roundToSaudiAcSize(btu) {
  const sizes = [12000, 18000, 24000, 30000, 36000, 48000, 60000];
  for (const s of sizes) {
    if (btu <= s) return s;
  }
  return Math.ceil(btu / 6000) * 6000;
}

function updateCalculator() {
  const lenEl = document.getElementById('calcLength');
  const widEl = document.getElementById('calcWidth');
  const typeEl = document.getElementById('calcRoomType');
  const sunEl = document.getElementById('calcExposure');

  if (!lenEl || !widEl || !typeEl || !sunEl) return;

  const length = parseFloat(lenEl.value) || 5;
  const width = parseFloat(widEl.value) || 4;
  const area = length * width;

  document.getElementById('calcLengthVal').textContent = `${length} m`;
  document.getElementById('calcWidthVal').textContent = `${width} m`;

  // Saudi T3 baseline (~850 BTU/m² for shaded room)
  let btuPerSqm = 850;
  const roomType = typeEl.value;
  if (roomType === 'majlis') btuPerSqm = 950;
  if (roomType === 'kitchen') btuPerSqm = 1150;
  if (roomType === 'office') btuPerSqm = 980;

  let exposureMult = 1.0;
  const exp = sunEl.value;
  if (exp === 'middle') exposureMult = 1.1;
  if (exp === 'top') exposureMult = 1.24;

  const rawBtu = area * btuPerSqm * exposureMult;
  const recommendedBtu = roundToSaudiAcSize(rawBtu);
  const tons = (recommendedBtu / 12000).toFixed(1).replace('.0', '');

  const dict = i18n[currentLang];
  document.getElementById('calcBtuOut').textContent = recommendedBtu.toLocaleString('en-US');
  document.getElementById('calcBtuUnit').textContent = dict.btuUnit;
  document.getElementById('calcTonsOut').textContent = `≈ ${tons} ${dict.tonLabel}`;
  document.getElementById('calcAreaOut').textContent = `${area.toFixed(1)} ${dict.areaUnit}`;

  let suggestedSetup = '';
  if (recommendedBtu <= 30000) {
    suggestedSetup = dict.suggestSingle.replace('{s}', `${(recommendedBtu / 1000).toFixed(0)}k BTU`);
  } else {
    const half = roundToSaudiAcSize(recommendedBtu / 2);
    suggestedSetup = dict.suggestMulti.replace('{s}', `${(half / 1000).toFixed(0)}k BTU`);
  }
  document.getElementById('calcSetupOut').textContent = suggestedSetup;
  document.getElementById('calcRecText').textContent = dict.calcRecText.replace('{t}', '48');

  const calcWaBtn = document.getElementById('calcWaBtn');
  if (calcWaBtn) {
    const roomLabel = typeEl.options[typeEl.selectedIndex].text;
    const sunLabel = sunEl.options[sunEl.selectedIndex].text;
    const msg =
      currentLang === 'ar'
        ? `السلام عليكم ثلج كول، استخدمت حاسبة التكييف في موقعكم:\n- المقاس: ${length}م × ${width}م (${area.toFixed(1)} م²)\n- نوع الغرفة: ${roomLabel}\n- التعرض للشمس: ${sunLabel}\n- السعة المقترحة: ${recommendedBtu.toLocaleString('en-US')} وحدة (${tons} طن)\nأرجو تزويدي بعرض سعر للتركيب.`
        : `Hello ThaljCool, I used your AC Calculator:\n- Room Size: ${length}m x ${width}m (${area.toFixed(1)} m²)\n- Room Type: ${roomLabel}\n- Floor/Sun: ${sunLabel}\n- Recommended Size: ${recommendedBtu.toLocaleString('en-US')} BTU (${tons} Tons)\nPlease share a quote for AC supply & installation.`;
    calcWaBtn.href = buildWhatsAppUrl(msg);
  }
}

/* ==========================================================================
   Booking Form -> Direct WhatsApp Dispatch
   ========================================================================== */
let lastBookingMessage = '';

function handleBookingSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('bookName').value.trim();
  const city = document.getElementById('bookCity').value;
  const service = document.getElementById('bookService').value;
  const acType = document.getElementById('bookAcType').value;
  const units = document.getElementById('bookUnits').value || '1';
  const notes = document.getElementById('bookNotes').value.trim();

  if (!name) {
    document.getElementById('bookName').focus();
    return;
  }

  const isAr = currentLang === 'ar';
  const msg = isAr
    ? `السلام عليكم ثلج كول، أرغب في حجز خدمة تكييف:\n• الاسم: ${name}\n• المدينة: ${city}\n• الخدمة: ${service}\n• نوع المكيف: ${acType}\n• عدد الوحدات: ${units}${notes ? `\n• تفاصيل إضافية / الحي: ${notes}` : ''}`
    : `Hello ThaljCool, I would like to book an AC service:\n• Name: ${name}\n• City: ${city}\n• Service: ${service}\n• AC Type: ${acType}\n• Units: ${units}${notes ? `\n• Issue / District: ${notes}` : ''}`;

  lastBookingMessage = msg;
  const waUrl = buildWhatsAppUrl(msg);

  const feedback = document.getElementById('bookingFeedback');
  const openWaLink = document.getElementById('feedbackOpenWa');
  if (openWaLink) openWaLink.href = waUrl;
  if (feedback) feedback.classList.add('visible');

  window.open(waUrl, '_blank', 'noopener,noreferrer');
}

/* ==========================================================================
   Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Sticky header shadow
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  });

  // Language toggles
  const toggleHandler = () => applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  document.getElementById('langToggleBtn')?.addEventListener('click', toggleHandler);
  document.getElementById('langToggleMobile')?.addEventListener('click', toggleHandler);

  // Mobile drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Calculator events
  ['calcLength', 'calcWidth', 'calcRoomType', 'calcExposure'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', updateCalculator);
    document.getElementById(id)?.addEventListener('change', updateCalculator);
  });

  // Booking form
  document.getElementById('bookingForm')?.addEventListener('submit', handleBookingSubmit);

  // Copy formatted message fallback
  const copyBtn = document.getElementById('feedbackCopyBtn');
  copyBtn?.addEventListener('click', async () => {
    if (!lastBookingMessage) return;
    try {
      await navigator.clipboard.writeText(lastBookingMessage);
      const original = copyBtn.textContent;
      copyBtn.textContent = i18n[currentLang].copiedText;
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = lastBookingMessage;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-answer').style.maxHeight = null;
        openItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Initial render
  applyLanguage('en');
});
