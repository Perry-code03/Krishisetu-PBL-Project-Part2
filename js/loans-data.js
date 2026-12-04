/**
 * KrishiSetu - Grounded Database of 17 Verified Farmer & Agricultural Loans
 * Sourced & verified from: jansamarth.in, myscheme.gov.in, rbi.org.in, agriinfra.dac.gov.in,
 * pmfme.mofpi.gov.in, dahd.gov.in, pmkusum.mnre.gov.in, dmi.gov.in, bankofbaroda.bank.in, sbi.bank.in
 * Zero-regression isolated dataset for Loans section.
 */

const LOAN_CATEGORIES = [
  { id: "all", name: "All Loans", nameHi: "सभी ऋण", icon: "🏦" },
  { id: "Crop & Working Capital", name: "Crop & Working Capital", nameHi: "फसल एवं कार्यशील पूंजी", icon: "🌾" },
  { id: "Livestock, Dairy & Fisheries", name: "Livestock, Dairy & Fisheries", nameHi: "पशुपालन, डेयरी एवं मत्स्य", icon: "🐄" },
  { id: "Agri Infrastructure & Storage", name: "Agri Infrastructure & Storage", nameHi: "कृषि अवसंरचना एवं भंडारण", icon: "🏗️" },
  { id: "Post-Harvest & Warehouse", name: "Post-Harvest & Warehouse", nameHi: "कटाई-उपरांत एवं गोदाम ऋण", icon: "📦" },
  { id: "Farm Mechanization & Equipment", name: "Farm Mechanization & Equipment", nameHi: "कृषि यंत्रीकरण एवं उपकरण", icon: "🚜" },
  { id: "Food Processing & Value Addition", name: "Food Processing & Value Addition", nameHi: "खाद्य प्रसंस्करण", icon: "🏭" },
  { id: "Solar, Energy & Irrigation", name: "Solar, Energy & Irrigation", nameHi: "सौर ऊर्जा एवं सिंचाई", icon: "☀️" },
  { id: "Agri-Business & Enterprises", name: "Agri-Business & Enterprises", nameHi: "कृषि-व्यवसाय एवं उद्यम", icon: "💼" },
  { id: "Emergency & Short-Term Credit", name: "Emergency & Short-Term Credit", nameHi: "आपातकालीन एवं अल्पकालिक ऋण", icon: "⚡" },
  { id: "Tenant & Group Credit", name: "Tenant & Group Credit", nameHi: "बटाईदार एवं समूह ऋण", icon: "🤝" }
];

const LOANS_DATA = [
  {
    id: "kcc-crop-loan",
    code: "LN-KCC-001",
    name: "Kisan Credit Card (KCC) – Crop Loan",
    nameHi: "किसान क्रेडिट कार्ड (केसीसी) – फसल ऋण",
    category: "Crop & Working Capital",
    categoryHi: "फसल एवं कार्यशील पूंजी",
    issuingBody: "MoA&FW / NABARD / Participating Banks (JanSamarth)",
    issuingBodyHi: "कृषि एवं किसान कल्याण मंत्रालय / नाबार्ड / सहभागी बैंक (जनसमर्थ)",
    tagline: "Revolving short-term credit for crop cultivation and post-harvest expenses at subsidized interest.",
    taglineHi: "फसल की खेती और कटाई-उपरांत खर्चों के लिए रियायती ब्याज पर अल्पकालिक ऋण।",
    subsidyHighlight: "4% p.a. effective interest (with 3% PRI) up to ₹3 Lakh",
    subsidyHighlightHi: "₹3 लाख तक 4% वार्षिक प्रभावी ब्याज (3% समय पर भुगतान प्रोत्साहन सहित)",
    interestRate: "7% p.a. (4% effective with 3% Prompt Repayment Incentive up to ₹3 Lakh)",
    interestRateHi: "7% वार्षिक (₹3 लाख तक समय पर भुगतान करने पर 3% छूट के साथ प्रभावी 4%)",
    maxLoanAmount: "Up to ₹3 Lakh under interest subvention (higher need-based limits available)",
    maxLoanAmountHi: "ब्याज अनुदान के तहत ₹3 लाख तक (आवश्यकतानुसार उच्च सीमा उपलब्ध)",
    collateral: "Collateral-free up to ₹2 Lakh (crop hypothecation)",
    collateralHi: "₹2 लाख तक बिना किसी गारंटी के (फसल दृष्टिबंधक)",
    repaymentTenure: "Aligned to harvest/marketing cycle; 5-year card validity with annual review",
    repaymentTenureHi: "फसल कटाई/विपणन चक्र के अनुसार; 5 वर्ष कार्ड वैधता एवं वार्षिक समीक्षा",
    badge: "Central Govt & Banks",
    lastVerified: "2026-12",
    officialUrl: "https://www.jansamarth.in/kisan-credit-card-scheme",
    sourceUrl: "https://www.myscheme.gov.in/schemes/kcc",
    applyUrl: "https://www.jansamarth.in/kisan-credit-card-scheme",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Individual/joint owner-cultivators, tenant farmers, oral lessees, sharecroppers, SHGs/JLGs",
    targetBeneficiaryHi: "व्यक्तिगत/संयुक्त भू-स्वामी किसान, बटाईदार, पट्टेदार और एसएचजी/जेएलजी",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "7% p.a. base interest rate up to ₹3 Lakh, reduced to 4% p.a. effective rate with 3% Prompt Repayment Incentive (PRI).",
      "Collateral-free crop credit up to ₹2 Lakh (RBI limit) with RuPay KCC debit card & ATM/POS access.",
      "Covers seed, fertilizer, pesticide, irrigation, post-harvest expenses, and household consumption needs.",
      "5-year card validity with flexible revolving cash credit limit and annual renewal."
    ],
    benefitsHi: [
      "₹3 लाख तक 7% वार्षिक आधार ब्याज दर, समय पर भुगतान करने पर 3% प्रोत्साहन के साथ प्रभावी दर 4% वार्षिक।",
      "₹2 लाख तक बिना गारंटी फसल ऋण एवं रुपे केसीसी डेबिट कार्ड सुविधा।",
      "बीज, उर्वरक, कीटनाशक, सिंचाई, कटाई-उपरांत खर्च एवं कृषि आवश्यकताओं का पूर्ण कवरेज।",
      "वार्षिक समीक्षा के साथ 5 वर्ष की कार्ड वैधता और लचीली नकद ऋण सीमा।"
    ],
    eligibility: [
      "All farmers — individual or joint borrowers who are owner-cultivators.",
      "Tenant farmers, oral lessees, and sharecroppers.",
      "Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers including tenant farmers."
    ],
    eligibilityHi: [
      "सभी किसान — व्यक्तिगत या संयुक्त उधारकर्ता जो स्वयं भूमि के मालिक और कृषक हैं।",
      "बटाईदार, मौखिक पट्टेदार और किराये पर खेती करने वाले किसान।",
      "किसानों के स्वयं सहायता समूह (SHG) या संयुक्त देयता समूह (JLG)।"
    ],
    documents: [
      "Aadhaar Card & PAN Card (KYC Identity Proof)",
      "Land Ownership Records (Khasra/Khatauni / 7/12 Extract) or Tenancy/Lease Agreement",
      "Passport-size Photographs (2 copies)",
      "Bank Passbook / Active Savings Account details"
    ],
    documentsHi: [
      "आधार कार्ड और पैन कार्ड (केवाईसी पहचान प्रमाण)",
      "भूमि स्वामित्व अभिलेख (खसरा/खतौनी / 7/12 उद्धरण) या बटाईदार/पट्टा समझौता",
      "पासपोर्ट आकार के फोटो (2 प्रतियां)",
      "बैंक पासबुक / सक्रिय बचत खाता विवरण"
    ],
    procedure: [
      { step: 1, title: "Check Eligibility on JanSamarth", desc: "Visit jansamarth.in, select 'Agricultural Loan – Kisan Credit Card', and complete the 2-minute digital eligibility check." },
      { step: 2, title: "Verify Land & Aadhaar KYC", desc: "Upload Aadhaar, PAN, and state land records (or apply via your local bank branch / PACS / CSC)." },
      { step: 3, title: "Bank Appraisal & Limit Fixation", desc: "Bank assesses Scale of Finance based on crop pattern and acreage to fix the revolving credit limit." },
      { step: 4, title: "Card Issuance & Withdrawal", desc: "Receive RuPay KCC card and withdraw working capital as needed; repay within 12 months to earn the 3% PRI." }
    ],
    procedureHi: [
      { step: 1, title: "जनसमर्थ पोर्टल पर पात्रता जांच", desc: "jansamarth.in पर जाएं, 'Kisan Credit Card' चुनें और डिजिटल पात्रता जांच पूरी करें।" },
      { step: 2, title: "भूमि एवं आधार केवाईसी सत्यापन", desc: "आधार, पैन और भूमि अभिलेख अपलोड करें (या नजदीकी बैंक शाखा/पैक्स/सीएससी पर आवेदन करें)।" },
      { step: 3, title: "बैंक मूल्यांकन एवं सीमा निर्धारण", desc: "बैंक फसल और रकबे के आधार पर ऋण सीमा (Scale of Finance) तय करता है।" },
      { step: 4, title: "कार्ड जारी होना व निकासी", desc: "रुपे केसीसी कार्ड प्राप्त करें और समय पर भुगतान कर 4% प्रभावी ब्याज का लाभ उठाएं।" }
    ],
    officialDocuments: [
      { title: "JanSamarth KCC Official Application Portal", url: "https://www.jansamarth.in/kisan-credit-card-scheme", type: "Portal", source: "JanSamarth / GoI", year: "2026" },
      { title: "myScheme KCC Eligibility & Guidelines", url: "https://www.myscheme.gov.in/schemes/kcc", type: "Guidelines", source: "myScheme / GoI", year: "2026" }
    ],
    keywords: ["kcc", "crop loan", "4 percent", "jansamarth", "working capital", "kisan credit card", "short term"]
  },
  {
    id: "kcc-animal-husbandry-fisheries",
    code: "LN-KAF-002",
    name: "Kisan Credit Card (KCC) – Animal Husbandry & Fisheries",
    nameHi: "किसान क्रेडिट कार्ड (केसीसी) – पशुपालन एवं मत्स्य पालन",
    category: "Livestock, Dairy & Fisheries",
    categoryHi: "पशुपालन, डेयरी एवं मत्स्य",
    issuingBody: "RBI / MoA&FW / DAHD / Commercial & Cooperative Banks",
    issuingBodyHi: "आरबीआई / कृषि मंत्रालय / पशुपालन एवं डेयरी विभाग / बैंक",
    tagline: "Working capital credit for dairy, poultry, goat/sheep farming, and inland/marine fisheries.",
    taglineHi: "डेयरी, मुर्गी पालन, बकरी/भेड़ पालन और मत्स्य पालन की कार्यशील पूंजी के लिए ऋण।",
    subsidyHighlight: "7% p.a. (4% effective with 3% PRI under MISS) up to ₹2 Lakh",
    subsidyHighlightHi: "₹2 लाख तक 7% ब्याज (समय पर भुगतान पर प्रभावी 4% वार्षिक)",
    interestRate: "7% p.a. (4% effective with 3% Prompt Repayment Incentive under MISS)",
    interestRateHi: "7% वार्षिक (MISS के तहत 3% समय पर भुगतान प्रोत्साहन के साथ प्रभावी 4%)",
    maxLoanAmount: "Up to ₹2 Lakh for standalone AH/Fisheries (₹3 Lakh overall cap with crop KCC)",
    maxLoanAmountHi: "स्वतंत्र पशुपालन/मत्स्य के लिए ₹2 लाख तक (फसल केसीसी सहित कुल सीमा ₹3 लाख)",
    collateral: "Collateral-free up to ₹1.6 Lakh (₹3 Lakh with milk-union tie-up)",
    collateralHi: "₹1.6 लाख तक बिना गारंटी (दुग्ध संघ टाई-अप पर ₹3 लाख तक)",
    repaymentTenure: "Revolving 5-year limit; repayment aligned to milk/egg/fish cash-flow cycles",
    repaymentTenureHi: "5-वर्षीय परिक्रामी सीमा; दूध/अंडा/मछली बिक्री आय चक्र के अनुसार भुगतान",
    badge: "RBI / DAHD",
    lastVerified: "2026-12",
    officialUrl: "https://www.jansamarth.in/home",
    sourceUrl: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=11669&Mode=0",
    applyUrl: "https://www.jansamarth.in/home",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Dairy, poultry, sheep/goat/pig farmers, fishers & fish farmers (individual, joint, JLGs, SHGs)",
    targetBeneficiaryHi: "डेयरी, पोल्ट्री, भेड़/बकरी/सूअर पालक, मछुआरे व मत्स्य पालक (व्यक्तिगत, JLG, SHG)",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "Provides working capital for animal feed, fodder, veterinary care, water/electricity, and fish seed/nets.",
      "Standalone limit up to ₹2 Lakh even for landless dairy/poultry/fisheries farmers.",
      "Up to ₹3 Lakh collateral-free limit when tied up with registered Dairy Cooperative / Milk Union.",
      "3% Prompt Repayment Incentive reduces effective interest rate to 4% p.a."
    ],
    benefitsHi: [
      "पशु चारा, दाना, पशु चिकित्सा, बिजली/पानी और मछली बीज/जाल के लिए कार्यशील पूंजी।",
      "भूमिहीन पशुपालकों और मछुआरों के लिए भी ₹2 लाख तक की स्वतंत्र ऋण सीमा।",
      "पंजीकृत दुग्ध सहकारी समिति से टाई-अप पर ₹3 लाख तक बिना गारंटी ऋण।",
      "समय पर भुगतान पर 3% ब्याज छूट से प्रभावी ब्याज दर मात्र 4% वार्षिक।"
    ],
    eligibility: [
      "Fishers, fish farmers (individual/group/SHG/JLG), owning or leasing ponds/tanks/boats/cages.",
      "Poultry, dairy, sheep, goat, piggery farmers owning/leasing sheds or animals.",
      "Existing KCC holders can also avail sub-limits within ₹3 Lakh combined cap."
    ],
    eligibilityHi: [
      "तालाब/टैंक/नाव/पिंजरा के मालिक या पट्टेदार मछुआरे और मत्स्य पालक (व्यक्तिगत/SHG/JLG)।",
      "शेड या पशुओं के मालिक/पट्टेदार डेयरी, पोल्ट्री, भेड़, बकरी, सूअर पालक।",
      "मौजूदा केसीसी धारक ₹3 लाख की संयुक्त सीमा के भीतर उप-सीमा ले सकते हैं।"
    ],
    documents: [
      "Aadhaar Card, PAN Card, and Passport-size Photographs",
      "Proof of Livestock / Shed / Pond Lease or Fish Farming License",
      "Milk Union / Cooperative Tie-up Letter (if applicable for ₹3 Lakh collateral waiver)",
      "Bank Account Passbook"
    ],
    documentsHi: [
      "आधार कार्ड, पैन कार्ड और पासपोर्ट फोटो",
      "पशुधन / शेड / तालाब पट्टा या मत्स्य पालन लाइसेंस का प्रमाण",
      "दुग्ध संघ / सहकारी समिति टाई-अप पत्र (यदि ₹3 लाख बिना गारंटी सीमा के लिए लागू हो)",
      "बैंक खाता पासबुक"
    ],
    procedure: [
      { step: 1, title: "Apply via JanSamarth or Bank Branch", desc: "Submit KCC Animal Husbandry / Fisheries application online at jansamarth.in or at your nearest Commercial/RRB/Cooperative bank." },
      { step: 2, title: "Activity & Veterinary Verification", desc: "Provide herd/flock count or pond/vessel registration details for scale-of-finance appraisal." },
      { step: 3, title: "Sanction & KCC Issuance", desc: "Bank sanctions working capital limit and issues KCC debit card for feed, seed, and operational expenses." }
    ],
    procedureHi: [
      { step: 1, title: "जनसमर्थ या बैंक शाखा में आवेदन", desc: "jansamarth.in पर ऑनलाइन या नजदीकी वाणिज्यिक/ग्रामीण/सहकारी बैंक में आवेदन जमा करें।" },
      { step: 2, title: "गतिविधि एवं पशु चिकित्सा सत्यापन", desc: "पशु संख्या या तालाब/नाव पंजीकरण विवरण प्रदान करें ताकि ऋण सीमा तय हो सके।" },
      { step: 3, title: "स्वीकृति एवं केसीसी जारी होना", desc: "बैंक कार्यशील पूंजी सीमा स्वीकृत कर केसीसी डेबिट कार्ड जारी करता है।" }
    ],
    officialDocuments: [
      { title: "RBI Master Circular: KCC for Animal Husbandry & Fisheries", url: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=11669&Mode=0", type: "Circular", source: "Reserve Bank of India", year: "2019" },
      { title: "JanSamarth National Credit Portal", url: "https://www.jansamarth.in/home", type: "Portal", source: "JanSamarth / GoI", year: "2026" }
    ],
    keywords: ["kcc", "dairy", "fisheries", "animal husbandry", "poultry", "goat", "milk", "livestock"]
  },
  {
    id: "miss-short-term-credit",
    code: "LN-MIS-003",
    name: "Modified Interest Subvention Scheme (MISS) – Short-Term Crop Credit",
    nameHi: "संशोधित ब्याज अनुदान योजना (MISS) – अल्पकालिक फसल ऋण",
    category: "Crop & Working Capital",
    categoryHi: "फसल एवं कार्यशील पूंजी",
    issuingBody: "Reserve Bank of India (RBI) / Government of India",
    issuingBodyHi: "भारतीय रिजर्व बैंक (RBI) / भारत सरकार",
    tagline: "Central interest subvention ensuring short-term KCC farm loans at 4% effective annual interest.",
    taglineHi: "अल्पकालिक केसीसी कृषि ऋण पर प्रभावी 4% वार्षिक ब्याज सुनिश्चित करने वाली केंद्रीय योजना।",
    subsidyHighlight: "3% Prompt Repayment Incentive → 4% p.a. effective rate",
    subsidyHighlightHi: "3% समय पर भुगतान प्रोत्साहन → 4% वार्षिक प्रभावी ब्याज दर",
    interestRate: "7% p.a. lending rate; 3% Prompt Repayment Incentive reduces effective rate to 4% p.a.",
    interestRateHi: "7% वार्षिक ऋण दर; 3% समय पर भुगतान प्रोत्साहन से प्रभावी दर 4% वार्षिक",
    maxLoanAmount: "Short-term crop & allied loans up to ₹3 Lakh via KCC",
    maxLoanAmountHi: "केसीसी के माध्यम से ₹3 लाख तक अल्पकालिक फसल एवं संबद्ध ऋण",
    collateral: "As per RBI KCC norms (collateral-free up to ₹2 Lakh)",
    collateralHi: "आरबीआई केसीसी मानदंडों के अनुसार (₹2 लाख तक बिना गारंटी)",
    repaymentTenure: "1-year short-term crop repayment window (up to 6 months post-harvest against e-NWR)",
    repaymentTenureHi: "1-वर्षीय अल्पकालिक फसल पुनर्भुगतान अवधि (e-NWR पर कटाई के बाद 6 माह तक)",
    badge: "RBI / GoI",
    lastVerified: "2026-12",
    officialUrl: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13270",
    sourceUrl: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12717&Mode=0",
    applyUrl: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13270",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Farmers availing short-term crop/allied KCC credit via PSBs, rural/semi-urban Private Banks, SFBs, and computerized PACS",
    targetBeneficiaryHi: "PSB, ग्रामीण/अर्ध-शहरी निजी बैंक, SFB व कम्प्यूटरीकृत PACS से केसीसी लेने वाले किसान",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "Government provides 1.5% interest subvention to banks so loans are capped at 7% p.a. up to ₹3 Lakh.",
      "Additional 3% Prompt Repayment Incentive (PRI) passed directly to farmers who repay on time, lowering cost to 4% p.a.",
      "Extends post-harvest benefit up to 6 months against Negotiable Warehouse Receipts (e-NWRs) to prevent distress sale.",
      "Natural calamity relief: restructured crop loans continue receiving interest subvention for first year."
    ],
    benefitsHi: [
      "बैंकों को 1.5% ब्याज अनुदान जिससे ₹3 लाख तक ऋण अधिकतम 7% वार्षिक पर मिलता है।",
      "समय पर चुकाने वाले किसानों को अतिरिक्त 3% प्रोत्साहन, जिससे प्रभावी ब्याज 4% रह जाता है।",
      "औने-पौने दाम पर बिक्री रोकने हेतु e-NWR पर कटाई के बाद 6 माह तक ब्याज लाभ विस्तार।",
      "प्राकृतिक आपदा की स्थिति में पुनर्गठित फसल ऋण पर भी पहले वर्ष ब्याज अनुदान जारी रहता है।"
    ],
    eligibility: [
      "Farmers holding valid Aadhaar-linked KCC accounts with PSBs, RRBs, Cooperatives, SFBs, or rural/semi-urban Private Banks.",
      "Standalone Animal Husbandry & Fisheries KCC borrowers up to ₹2 Lakh (within ₹3 Lakh overall cap).",
      "Repayment must be completed within 1 year from disbursement (or due date) to claim the 3% PRI."
    ],
    eligibilityHi: [
      "PSB, RRB, सहकारी बैंक, SFB या ग्रामीण/अर्ध-शहरी निजी बैंक में आधार-लिंक्ड केसीसी खाताधारक किसान।",
      "₹2 लाख तक पशुपालन एवं मत्स्य केसीसी उधारकर्ता (कुल ₹3 लाख सीमा के भीतर)।",
      "3% प्रोत्साहन के लिए वितरण से 1 वर्ष या देय तिथि के भीतर ऋण चुकाना आवश्यक।"
    ],
    documents: [
      "Active Kisan Credit Card (KCC) Account",
      "Aadhaar Card linked with Bank Account (mandatory for DBT/PRI)",
      "Crop / Land Record details submitted to lending bank"
    ],
    documentsHi: [
      "सक्रिय किसान क्रेडिट कार्ड (केसीसी) खाता",
      "बैंक खाते से लिंक आधार कार्ड (डीबीटी/PRI हेतु अनिवार्य)",
      "ऋणदाता बैंक में जमा फसल / भूमि अभिलेख विवरण"
    ],
    procedure: [
      { step: 1, title: "Open Aadhaar-Linked KCC Account", desc: "Avail short-term crop or allied KCC credit from any participating bank or computerized PACS." },
      { step: 2, title: "Utilize Credit at 7% Base Rate", desc: "Bank automatically applies the subsidized 7% p.a. lending rate up to ₹3 Lakh." },
      { step: 3, title: "Repay Before Due Date", desc: "Clear principal + 7% interest within the 1-year cycle; the 3% PRI is automatically credited/adjusted to achieve 4% effective cost." }
    ],
    procedureHi: [
      { step: 1, title: "आधार-लिंक्ड केसीसी खाता खोलें", desc: "किसी भी सहभागी बैंक या कम्प्यूटरीकृत पैक्स से अल्पकालिक केसीसी ऋण लें।" },
      { step: 2, title: "7% आधार दर पर ऋण उपयोग", desc: "बैंक ₹3 लाख तक स्वतः 7% वार्षिक रियायती ब्याज दर लागू करता है।" },
      { step: 3, title: "देय तिथि से पहले भुगतान", desc: "1 वर्ष के भीतर मूलधन व ब्याज चुकाएं; 3% प्रोत्साहन स्वतः समायोजित होकर प्रभावी दर 4% हो जाती है।" }
    ],
    officialDocuments: [
      { title: "RBI MISS 2025-26 Master Circular", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13270", type: "Circular", source: "Reserve Bank of India", year: "2025" },
      { title: "RBI MISS 2024-25 Reference Notification", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12717&Mode=0", type: "Circular", source: "Reserve Bank of India", year: "2024" }
    ],
    keywords: ["miss", "interest subvention", "4 percent", "short term", "crop credit", "rbi", "prompt repayment"]
  },
  {
    id: "agri-infra-fund",
    code: "LN-AIF-004",
    name: "Agriculture Infrastructure Fund (AIF)",
    nameHi: "कृषि अवसंरचना कोष (AIF)",
    category: "Agri Infrastructure & Storage",
    categoryHi: "कृषि अवसंरचना एवं भंडारण",
    issuingBody: "Ministry of Agriculture & Farmers' Welfare (MoA&FW)",
    issuingBodyHi: "कृषि एवं किसान कल्याण मंत्रालय (MoA&FW)",
    tagline: "Medium-to-long term debt financing for post-harvest warehouses, cold storage, sorting, and community farming assets.",
    taglineHi: "कटाई-उपरांत गोदाम, कोल्ड स्टोरेज, ग्रेडिंग व सामुदायिक कृषि परिसंपत्तियों हेतु दीर्घकालिक ऋण।",
    subsidyHighlight: "3% p.a. interest subvention up to ₹2 Crore + CGTMSE guarantee",
    subsidyHighlightHi: "₹2 करोड़ तक 3% वार्षिक ब्याज अनुदान + CGTMSE क्रेडिट गारंटी",
    interestRate: "3% p.a. interest subvention (with lending rate cap)",
    interestRateHi: "3% वार्षिक ब्याज अनुदान (ऋण ब्याज दर सीमा सहित)",
    maxLoanAmount: "Subvention up to ₹2 Crore per project per location (higher loan permitted)",
    maxLoanAmountHi: "प्रति परियोजना प्रति स्थान ₹2 करोड़ तक ब्याज अनुदान (अधिक ऋण की अनुमति)",
    collateral: "CGTMSE credit guarantee coverage up to ₹2 Crore (fee reimbursed by Govt)",
    collateralHi: "₹2 करोड़ तक CGTMSE क्रेडिट गारंटी कवरेज (शुल्क सरकार द्वारा वहन)",
    repaymentTenure: "Up to 7 years (including moratorium up to 2 years)",
    repaymentTenureHi: "7 वर्ष तक (अधिकतम 2 वर्ष की मोहलत अवधि सहित)",
    badge: "Central Govt Flagship",
    lastVerified: "2026-12",
    officialUrl: "https://agriinfra.dac.gov.in/",
    sourceUrl: "https://agriinfra.dac.gov.in/Home/MainFeatures",
    applyUrl: "https://agriinfra.dac.gov.in/",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Farmers, FPOs, PACS, Agri-entrepreneurs, Startups, Marketing Co-ops for post-harvest & community farming assets",
    targetBeneficiaryHi: "किसान, एफपीओ, पैक्स, कृषि-उद्यमी, स्टार्टअप एवं विपणन सहकारी समितियां",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "3% per annum interest subvention on term loans up to ₹2 Crore for a maximum of 7 years.",
      "Credit guarantee coverage under CGTMSE up to ₹2 Crore with guarantee fee paid by the Government.",
      "Convergence permitted with central/state capital subsidy schemes (e.g., MIDH, PMFME, SMAM).",
      "Up to 25 eligible projects per entity in different LGD code locations."
    ],
    benefitsHi: [
      "₹2 करोड़ तक के सावधि ऋण पर अधिकतम 7 वर्षों के लिए 3% वार्षिक ब्याज अनुदान।",
      "CGTMSE के तहत ₹2 करोड़ तक क्रेडिट गारंटी, जिसका शुल्क भारत सरकार वहन करती है।",
      "MIDH, PMFME और SMAM जैसी अन्य सरकारी अनुदान योजनाओं के साथ अभिसरण (कन्वर्जेंस) की अनुमति।",
      "विभिन्न एलजीडी कोड स्थानों पर प्रति इकाई अधिकतम 25 परियोजनाओं तक पात्रता।"
    ],
    eligibility: [
      "Individual farmers, Joint Liability Groups (JLGs), FPOs, PACS, SHGs, and Marketing Cooperative Societies.",
      "Agri-entrepreneurs, Startups, Central/State agency or Local Body sponsored PPP projects.",
      "Eligible activities: Warehouses, Silos, Cold Chains, Assaying/Grading units, E-marketing platforms, Custom Hiring Centres, Bio-stimulant/Drone units."
    ],
    eligibilityHi: [
      "व्यक्तिगत किसान, जेएलजी, एफपीओ, पैक्स, एसएचजी और विपणन सहकारी समितियां।",
      "कृषि-उद्यमी, स्टार्टअप और राज्य/केंद्र प्रायोजित पीपीपी परियोजनाएं।",
      "पात्र परियोजनाएं: गोदाम, साइलो, कोल्ड स्टोरेज, ग्रेडिंग/सॉर्टिंग इकाई, कस्टम हायरिंग सेंटर आदि।"
    ],
    documents: [
      "Detailed Project Report (DPR) with cost estimates",
      "KYC (Aadhaar, PAN) & Entity Registration (for FPO/PACS/Company)",
      "Land Ownership / Lease Deed for project site",
      "Bank Statement (last 6–12 months) & Statutory Clearances (if required)"
    ],
    documentsHi: [
      "लागत अनुमान सहित विस्तृत परियोजना रिपोर्ट (DPR)",
      "केवाईसी (आधार, पैन) और संस्था पंजीकरण प्रमाण (FPO/PACS के लिए)",
      "परियोजना स्थल का भूमि स्वामित्व / पट्टा दस्तावेज़",
      "बैंक स्टेटमेंट (पिछले 6-12 माह) एवं आवश्यक वैधानिक स्वीकृतियां"
    ],
    procedure: [
      { step: 1, title: "Register on AIF National Portal", desc: "Visit agriinfra.dac.gov.in, create applicant profile, and select your preferred lending bank." },
      { step: 2, title: "Upload DPR & Project Details", desc: "Submit project location, eligible asset category, project cost, and DPR online." },
      { step: 3, title: "PMU Verification & Bank Appraisal", desc: "Project Monitoring Unit checks completeness and forwards to the chosen bank for term loan sanction." },
      { step: 4, title: "Disbursement & 3% Subvention", desc: "Upon sanction, 3% interest subvention and CGTMSE guarantee are automatically applied." }
    ],
    procedureHi: [
      { step: 1, title: "AIF राष्ट्रीय पोर्टल पर पंजीकरण", desc: "agriinfra.dac.gov.in पर आवेदक प्रोफ़ाइल बनाएं और पसंदीदा ऋणदाता बैंक चुनें।" },
      { step: 2, title: "डीपीआर एवं परियोजना विवरण अपलोड", desc: "परियोजना स्थल, पात्र श्रेणी, लागत और डीपीआर ऑनलाइन जमा करें।" },
      { step: 3, title: "पीएमयू जांच एवं बैंक मूल्यांकन", desc: "प्रोजेक्ट मॉनिटरिंग यूनिट सत्यापन कर ऋण स्वीकृति हेतु बैंक को भेजती है।" },
      { step: 4, title: "वितरण एवं 3% ब्याज अनुदान", desc: "ऋण स्वीकृति के बाद 3% ब्याज छूट और CGTMSE गारंटी स्वतः लागू हो जाती है।" }
    ],
    officialDocuments: [
      { title: "AIF National Portal & Online Application", url: "https://agriinfra.dac.gov.in/", type: "Portal", source: "MoA&FW / GoI", year: "2026" },
      { title: "AIF Scheme Main Features & Guidelines", url: "https://agriinfra.dac.gov.in/Home/MainFeatures", type: "Guidelines", source: "MoA&FW / GoI", year: "2026" }
    ],
    keywords: ["aif", "agri infra", "warehouse", "cold storage", "fpo", "3 percent", "cgtmse", "post harvest"]
  },
  {
    id: "e-kisan-upaj-nidhi",
    code: "LN-EKN-005",
    name: "e-Kisan Upaj Nidhi (e-NWR Warehouse Receipt Loan)",
    nameHi: "ई-किसान उपज निधि (e-NWR गोदाम रसीद ऋण)",
    category: "Post-Harvest & Warehouse",
    categoryHi: "कटाई-उपरांत एवं गोदाम ऋण",
    issuingBody: "WDRA / Dept. of Food & Public Distribution / JanSamarth",
    issuingBodyHi: "WDRA / खाद्य एवं सार्वजनिक वितरण विभाग / जनसमर्थ",
    tagline: "Collateral-free digital pledge loan against stored agricultural produce (e-NWR) to avoid distress selling.",
    taglineHi: "फसल को औने-पौने दाम पर बेचने से बचने हेतु गोदाम में रखे अनाज (e-NWR) पर डिजिटल ऋण।",
    subsidyHighlight: "7% p.a. for 6 months (KCC holders) · No additional collateral",
    subsidyHighlightHi: "केसीसी धारकों को 6 माह तक 7% ब्याज · कोई अतिरिक्त गारंटी नहीं",
    interestRate: "Concessional bank rate (7% for first 6 months for KCC holders within ₹3L limit)",
    interestRateHi: "रियायती बैंक दर (₹3 लाख सीमा के भीतर केसीसी धारकों को प्रथम 6 माह 7%)",
    maxLoanAmount: "Secured against e-NWR (25% margin; ~75% financing of stored produce); backed by NCGTC credit guarantee",
    maxLoanAmountHi: "e-NWR के विरुद्ध भंडारित उपज के मूल्य का लगभग 75% (25% मार्जिन); NCGTC गारंटी समर्थित",
    collateral: "No extra land/property collateral — backed by electronic Negotiable Warehouse Receipt (e-NWR)",
    collateralHi: "कोई अतिरिक्त भूमि/संपत्ति गारंटी नहीं — इलेक्ट्रॉनिक गोदाम रसीद (e-NWR) द्वारा सुरक्षित",
    repaymentTenure: "Up to 6 months (extendable up to shelf life of commodity / 12 months)",
    repaymentTenureHi: "6 माह तक (उपज की शेल्फ लाइफ / 12 माह तक विस्तार योग्य)",
    badge: "WDRA / JanSamarth",
    lastVerified: "2026-12",
    officialUrl: "https://www.jansamarth.in/e-kisan-upaj-nidhi",
    sourceUrl: "https://www.jansamarth.in/home",
    applyUrl: "https://www.jansamarth.in/e-kisan-upaj-nidhi",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Farmers storing graded commodities in WDRA-registered warehouses with e-NWR issued via NERL or CCRL",
    targetBeneficiaryHi: "WDRA-पंजीकृत गोदामों में NERL/CCRL द्वारा जारी e-NWR के साथ उपज रखने वाले किसान",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "Prevents post-harvest distress sales by unlocking ~75% of stored crop value immediately.",
      "Zero additional collateral or security deposit required beyond the e-NWR pledge.",
      "Backed by NCGTC Credit Guarantee Scheme for e-NWR based financing.",
      "Fully paperless digital journey via JanSamarth connected with NERL and CCRL repositories."
    ],
    benefitsHi: [
      "कटाई के तुरंत बाद कम कीमत पर फसल बेचने की मजबूरी समाप्त — उपज मूल्य का ~75% तुरंत ऋण।",
      "e-NWR गिरवी रखने के अलावा किसी अतिरिक्त संपत्ति गारंटी की आवश्यकता नहीं।",
      "e-NWR आधारित वित्तपोषण के लिए NCGTC क्रेडिट गारंटी का समर्थन।",
      "NERL और CCRL से जुड़े जनसमर्थ पोर्टल के माध्यम से पूरी तरह पेपरलेस डिजिटल प्रक्रिया।"
    ],
    eligibility: [
      "Individual farmers storing agricultural produce in any WDRA-registered warehouse.",
      "Valid electronic Negotiable Warehouse Receipt (e-NWR) issued through NERL or CCRL.",
      "Active bank account and Aadhaar/PAN KYC compliance."
    ],
    eligibilityHi: [
      "WDRA-पंजीकृत गोदाम में अपनी कृषि उपज संग्रहीत करने वाले व्यक्तिगत किसान।",
      "NERL या CCRL के माध्यम से जारी वैध इलेक्ट्रॉनिक गोदाम रसीद (e-NWR)।",
      "सक्रिय बैंक खाता और आधार/पैन केवाईसी पूर्ण होना अनिवार्य।"
    ],
    documents: [
      "Electronic Negotiable Warehouse Receipt (e-NWR) ID",
      "Aadhaar Card & PAN Card",
      "Bank Account Passbook / Cancelled Cheque",
      "KCC Card Details (if claiming 7% interest subvention)"
    ],
    documentsHi: [
      "इलेक्ट्रॉनिक नेगोशिएबल वेयरहाउस रसीद (e-NWR) आईडी",
      "आधार कार्ड एवं पैन कार्ड",
      "बैंक खाता पासबुक / निरस्त चेक",
      "केसीसी कार्ड विवरण (यदि 7% ब्याज छूट का लाभ लेना हो)"
    ],
    procedure: [
      { step: 1, title: "Deposit Produce in WDRA Warehouse", desc: "Store graded produce in a WDRA-registered warehouse and obtain an e-NWR from NERL/CCRL." },
      { step: 2, title: "Apply on JanSamarth e-Kisan Upaj Nidhi", desc: "Log in to jansamarth.in/e-kisan-upaj-nidhi, link your e-NWR ID, and compare bank offers." },
      { step: 3, title: "Digital Pledge & Instant Disbursal", desc: "Digitally mark lien on the e-NWR in favor of the chosen bank and receive ~75% loan directly in your bank account." }
    ],
    procedureHi: [
      { step: 1, title: "WDRA गोदाम में उपज जमा करें", desc: "WDRA-पंजीकृत गोदाम में ग्रेड की गई उपज रखें और NERL/CCRL से e-NWR प्राप्त करें।" },
      { step: 2, title: "जनसमर्थ ई-किसान उपज निधि पर आवेदन", desc: "jansamarth.in/e-kisan-upaj-nidhi पर लॉगिन कर e-NWR आईडी लिंक करें और बैंक ऑफर चुनें।" },
      { step: 3, title: "डिजिटल प्लेज एवं त्वरित वितरण", desc: "बैंक के पक्ष में e-NWR पर डिजिटल लियन मार्क करें और सीधे खाते में ऋण प्राप्त करें।" }
    ],
    officialDocuments: [
      { title: "JanSamarth e-Kisan Upaj Nidhi Portal", url: "https://www.jansamarth.in/e-kisan-upaj-nidhi", type: "Portal", source: "JanSamarth / WDRA", year: "2026" },
      { title: "JanSamarth Official Homepage", url: "https://www.jansamarth.in/home", type: "Portal", source: "JanSamarth / GoI", year: "2026" }
    ],
    keywords: ["e-nwr", "warehouse receipt", "e-kisan upaj nidhi", "wdra", "post harvest", "pledge loan", "storage"]
  },
  {
    id: "ahidf-infrastructure-loan",
    code: "LN-AHI-006",
    name: "Animal Husbandry Infrastructure Development Fund (AHIDF)",
    nameHi: "पशुपालन अवसंरचना विकास कोष (AHIDF)",
    category: "Livestock, Dairy & Fisheries",
    categoryHi: "पशुपालन, डेयरी एवं मत्स्य",
    issuingBody: "DAHD / SIDBI Udyami Mitra / Participating Banks",
    issuingBodyHi: "पशुपालन एवं डेयरी विभाग (DAHD) / सिडबी उद्यमी मित्र / बैंक",
    tagline: "Term loan with 3% interest subvention for dairy processing, meat processing, animal feed plants, and breed farms.",
    taglineHi: "डेयरी प्रसंस्करण, पशु आहार संयंत्र व नस्ल सुधार फार्म हेतु 3% ब्याज अनुदान युक्त सावधि ऋण।",
    subsidyHighlight: "3% p.a. interest subvention + up to 90% project financing",
    subsidyHighlightHi: "3% वार्षिक ब्याज अनुदान + परियोजना लागत का 90% तक ऋण",
    interestRate: "3% p.a. interest subvention; Repo/Rating-linked ROI",
    interestRateHi: "3% वार्षिक ब्याज अनुदान; रेपो/रेटिंग आधारित ब्याज दर",
    maxLoanAmount: "Up to 90% of project cost (10% margin for micro/small); up to 25% credit guarantee",
    maxLoanAmountHi: "परियोजना लागत का 90% तक (लघु/सूक्ष्म हेतु 10% मार्जिन); 25% तक क्रेडिट गारंटी",
    collateral: "Up to 25% credit guarantee coverage via NABSanrakshan Trust Fund for MSMEs",
    collateralHi: "एमएसएमई के लिए नाबसंरक्षण ट्रस्ट फंड के माध्यम से 25% तक क्रेडिट गारंटी कवरेज",
    repaymentTenure: "8–10 years total tenure including up to 2-year moratorium",
    repaymentTenureHi: "अधिकतम 2 वर्ष की मोहलत सहित 8 से 10 वर्ष की कुल पुनर्भुगतान अवधि",
    badge: "DAHD / Udyami Mitra",
    lastVerified: "2026-12",
    officialUrl: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/animal-husbandry-infrastructure-development-fund",
    sourceUrl: "https://www.federal.bank.in/animal-husbandry-infrastructure-development-fund",
    applyUrl: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/animal-husbandry-infrastructure-development-fund",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Individual entrepreneurs, FPOs, Dairy Cooperatives, MSMEs, Private & Section 8 companies for dairy/meat/feed processing",
    targetBeneficiaryHi: "व्यक्तिगत उद्यमी, एफपीओ, डेयरी सहकारी समितियां, एमएसएमई एवं सेक्शन 8 कंपनियां",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "3% p.a. interest subvention on term loans for up to 8 years (including 2-year moratorium).",
      "Up to 90% project cost financing (10% promoter margin for Micro & Small units; 15% for Medium).",
      "25% credit guarantee support through Credit Guarantee Fund Trust managed by NABARD.",
      "Covers dairy processing, value-added milk products, animal feed manufacturing, and livestock breed farms."
    ],
    benefitsHi: [
      "2 वर्ष की मोहलत सहित अधिकतम 8 वर्षों के लिए सावधि ऋण पर 3% वार्षिक ब्याज अनुदान।",
      "परियोजना लागत का 90% तक वित्तपोषण (सूक्ष्म एवं लघु इकाइयों के लिए केवल 10% मार्जिन)।",
      "नाबार्ड द्वारा प्रबंधित क्रेडिट गारंटी फंड ट्रस्ट से 25% तक गारंटी सहायता।",
      "डेयरी प्रसंस्करण, दुग्ध उत्पाद, पशु आहार प्लांट और नस्ल सुधार फार्म की स्थापना शामिल।"
    ],
    eligibility: [
      "Farmer Producer Organizations (FPOs), Dairy Cooperatives, Individual Entrepreneurs, MSMEs, and Section 8 / Private Companies.",
      "Minimum 10%–25% promoter contribution depending on entity classification.",
      "Viable Detailed Project Report (DPR) for eligible dairy, meat, feed, or veterinary infrastructure."
    ],
    eligibilityHi: [
      "एफपीओ, डेयरी सहकारी समितियां, व्यक्तिगत उद्यमी, एमएसएमई तथा सेक्शन 8 / निजी कंपनियां।",
      "इकाई श्रेणी के अनुसार न्यूनतम 10% से 25% प्रमोटर अंशदान।",
      "डेयरी, पशु आहार या पशु चिकित्सा अवसंरचना के लिए व्यवहार्य डीपीआर।"
    ],
    documents: [
      "Detailed Project Report (DPR) & Machinery Quotations",
      "KYC (Aadhaar, PAN) & Entity Registration / Udyam Certificate",
      "Land Ownership / Registered Lease Agreement",
      "Last 3 years ITR / Audited Financials (for existing entities)"
    ],
    documentsHi: [
      "विस्तृत परियोजना रिपोर्ट (DPR) एवं मशीनरी कोटेशन",
      "केवाईसी (आधार, पैन) और संस्था पंजीकरण / उद्यम प्रमाणपत्र",
      "भूमि स्वामित्व / पंजीकृत पट्टा अनुबंध",
      "पिछले 3 वर्षों का आईटीआर / ऑडिटेड वित्तीय विवरण (मौजूदा इकाइयों हेतु)"
    ],
    procedure: [
      { step: 1, title: "Apply via Udyami Mitra Portal", desc: "Submit your AHIDF application and DPR online through the SIDBI Udyami Mitra portal or participating bank." },
      { step: 2, title: "Bank Appraisal & Sanction", desc: "Lending bank appraises financial viability and sanctions term loan up to 90% of project cost." },
      { step: 3, title: "DAHD Interest Subvention Approval", desc: "Once sanctioned, DAHD approves the 3% interest subvention and NABSanrakshan guarantee." }
    ],
    procedureHi: [
      { step: 1, title: "उद्यमी मित्र पोर्टल पर आवेदन", desc: "सिडबी उद्यमी मित्र पोर्टल या सहभागी बैंक के माध्यम से डीपीआर सहित आवेदन जमा करें।" },
      { step: 2, title: "बैंक मूल्यांकन एवं स्वीकृति", desc: "बैंक परियोजना की व्यवहार्यता जांचकर लागत का 90% तक सावधि ऋण स्वीकृत करता है।" },
      { step: 3, title: "DAHD ब्याज अनुदान स्वीकृति", desc: "ऋण स्वीकृति के बाद DAHD 3% ब्याज अनुदान और क्रेडिट गारंटी को मंजूरी देता है।" }
    ],
    officialDocuments: [
      { title: "Bank of Baroda AHIDF Loan Details", url: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/animal-husbandry-infrastructure-development-fund", type: "Bank Guide", source: "Bank of Baroda", year: "2026" },
      { title: "Federal Bank AHIDF Scheme Overview", url: "https://www.federal.bank.in/animal-husbandry-infrastructure-development-fund", type: "Bank Guide", source: "Federal Bank", year: "2026" }
    ],
    keywords: ["ahidf", "dairy", "animal husbandry", "feed plant", "processing", "3 percent", "livestock"]
  },
  {
    id: "acabc-agri-clinics",
    code: "LN-ACA-007",
    name: "Agri-Clinics & Agri-Business Centres (ACABC) Loan & Subsidy",
    nameHi: "कृषि-क्लिनिक एवं कृषि-व्यवसाय केंद्र (ACABC) ऋण व अनुदान",
    category: "Agri-Business & Enterprises",
    categoryHi: "कृषि-व्यवसाय एवं उद्यम",
    issuingBody: "MoA&FW / NABARD / MANAGE (JanSamarth)",
    issuingBodyHi: "कृषि मंत्रालय / नाबार्ड / मैनेज (जनसमर्थ)",
    tagline: "Start-up venture bank loan with 36%–44% composite capital subsidy for trained agriculture graduates.",
    taglineHi: "प्रशिक्षित कृषि स्नातकों के लिए 36%–44% पूंजीगत अनुदान के साथ स्टार्ट-अप कृषि व्यवसाय ऋण।",
    subsidyHighlight: "44% subsidy (Women, SC/ST, NE/Hills) · 36% (Others)",
    subsidyHighlightHi: "44% अनुदान (महिला, SC/ST, पूर्वोत्तर/पहाड़ी राज्य) · 36% (अन्य)",
    interestRate: "Composite capital subsidy: 44% (Women, SC/ST, NE & Hill states) / 36% (Others)",
    interestRateHi: "समग्र पूंजीगत अनुदान: 44% (महिला, SC/ST, पूर्वोत्तर एवं पहाड़ी राज्य) / 36% (अन्य)",
    maxLoanAmount: "Start-up venture bank loan per ACABC guidelines (individual or group agri-ventures)",
    maxLoanAmountHi: "ACABC दिशानिर्देशों के अनुसार व्यक्तिगत या समूह कृषि-उद्यम हेतु स्टार्ट-अप बैंक ऋण",
    collateral: "No collateral required up to ₹5 Lakh (higher limits as per RBI MSME/agri norms)",
    collateralHi: "₹5 लाख तक कोई गारंटी नहीं (उच्च सीमा पर आरबीआई एमएसएमई/कृषि मानदंड लागू)",
    repaymentTenure: "5 to 10 years depending on activity (incl. 1–2 yr moratorium)",
    repaymentTenureHi: "गतिविधि के अनुसार 5 से 10 वर्ष (1-2 वर्ष की मोहलत सहित)",
    badge: "NABARD / MANAGE",
    lastVerified: "2026-12",
    officialUrl: "https://www.jansamarth.in/agricultural-loan-agri-clinic-and-agri-business-centers-scheme",
    sourceUrl: "https://www.agriclinics.net/",
    applyUrl: "https://www.jansamarth.in/agricultural-loan-agri-clinic-and-agri-business-centers-scheme",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Unemployed agriculture & allied graduates/diploma holders who complete MANAGE start-up training",
    targetBeneficiaryHi: "MANAGE प्रशिक्षण पूरा करने वाले बेरोजगार कृषि एवं संबद्ध स्नातक/डिप्लोमा धारक",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "Back-ended composite subsidy of 44% for Women, SC/ST & North-East/Hill State candidates; 36% for General candidates.",
      "Supports soil testing labs, seed processing, custom hiring centres, agri-input outlets, dairy/poultry clinics, and vermicompost units.",
      "Free residential entrepreneurship training at MANAGE Nodal Training Institutes before bank application.",
      "3-year subsidy lock-in period in bank reserve account."
    ],
    benefitsHi: [
      "महिला, SC/ST व पूर्वोत्तर/पहाड़ी राज्यों के लिए 44% तथा सामान्य वर्ग के लिए 36% बैक-एंडेड पूंजी अनुदान।",
      "मृदा परीक्षण प्रयोगशाला, बीज प्रसंस्करण, कस्टम हायरिंग सेंटर, कृषि इनपुट केंद्र और डेयरी क्लिनिक की स्थापना।",
      "बैंक आवेदन से पहले MANAGE नोडल प्रशिक्षण संस्थानों में निःशुल्क आवासीय उद्यमिता प्रशिक्षण।",
      "बैंक आरक्षित खाते में 3 वर्ष की अनुदान लॉक-इन अवधि।"
    ],
    eligibility: [
      "Graduates/Diploma holders in Agriculture or allied subjects (Horticulture, Animal Husbandry, Forestry, Dairy, Fisheries, etc.).",
      "Must successfully complete the mandatory 45-day ACABC training at a MANAGE-approved Nodal Training Institute.",
      "Age typically 18–60 years; viable agri-business project proposal."
    ],
    eligibilityHi: [
      "कृषि या संबद्ध विषयों (बागवानी, पशुपालन, वानिकी, डेयरी, मत्स्य आदि) में स्नातक/डिप्लोमा धारक।",
      "MANAGE द्वारा अनुमोदित संस्थान से अनिवार्य 45-दिवसीय ACABC प्रशिक्षण पूर्ण होना आवश्यक।",
      "आयु 18 से 60 वर्ष; व्यवहार्य कृषि-व्यवसाय परियोजना प्रस्ताव।"
    ],
    documents: [
      "MANAGE ACABC Training Completion Certificate",
      "Agriculture Degree / Diploma Certificate & Marksheets",
      "Detailed Project Report (DPR) & KYC (Aadhaar, PAN)",
      "Caste Certificate (if claiming 44% SC/ST subsidy)"
    ],
    documentsHi: [
      "MANAGE ACABC प्रशिक्षण पूर्णता प्रमाणपत्र",
      "कृषि डिग्री / डिप्लोमा प्रमाणपत्र एवं अंकतालिका",
      "विस्तृत परियोजना रिपोर्ट (DPR) एवं केवाईसी (आधार, पैन)",
      "जाति प्रमाणपत्र (यदि 44% SC/ST अनुदान का दावा किया जा रहा हो)"
    ],
    procedure: [
      { step: 1, title: "Complete MANAGE ACABC Training", desc: "Register at agriclinics.net and complete the 45-day residential start-up training." },
      { step: 2, title: "Apply via JanSamarth Portal", desc: "Submit DPR and training certificate at jansamarth.in/agricultural-loan-agri-clinic-and-agri-business-centers-scheme." },
      { step: 3, title: "Bank Sanction & NABARD Subsidy", desc: "Bank sanctions venture loan and claims 36%/44% subsidy directly from NABARD." }
    ],
    procedureHi: [
      { step: 1, title: "MANAGE ACABC प्रशिक्षण पूरा करें", desc: "agriclinics.net पर पंजीकरण करें और 45-दिवसीय आवासीय स्टार्ट-अप प्रशिक्षण पूरा करें।" },
      { step: 2, title: "जनसमर्थ पोर्टल पर आवेदन", desc: "jansamarth.in पर डीपीआर और प्रशिक्षण प्रमाणपत्र के साथ ऋण आवेदन जमा करें।" },
      { step: 3, title: "बैंक स्वीकृति एवं नाबार्ड अनुदान", desc: "बैंक उद्यम ऋण स्वीकृत करता है और नाबार्ड से 36%/44% अनुदान प्राप्त करता है।" }
    ],
    officialDocuments: [
      { title: "JanSamarth ACABC Scheme Application Portal", url: "https://www.jansamarth.in/agricultural-loan-agri-clinic-and-agri-business-centers-scheme", type: "Portal", source: "JanSamarth / NABARD", year: "2026" },
      { title: "ACABC Official Training & Nodal Portal", url: "https://www.agriclinics.net/", type: "Portal", source: "MANAGE / MoA&FW", year: "2026" }
    ],
    keywords: ["acabc", "agri clinic", "agri business", "manage", "nabard", "44 percent", "36 percent", "startup"]
  },
  {
    id: "pmfme-micro-food-processing",
    code: "LN-PMF-008",
    name: "PMFME – Credit-Linked Subsidy Loan for Micro Food Processing",
    nameHi: "पीएमएफएमई (PMFME) – सूक्ष्म खाद्य प्रसंस्करण ऋण-आधारित अनुदान",
    category: "Food Processing & Value Addition",
    categoryHi: "खाद्य प्रसंस्करण",
    issuingBody: "Ministry of Food Processing Industries (MoFPI)",
    issuingBodyHi: "खाद्य प्रसंस्करण उद्योग मंत्रालय (MoFPI)",
    tagline: "35% credit-linked capital subsidy on bank loans for setting up or upgrading micro food processing units (ODOP).",
    taglineHi: "सूक्ष्म खाद्य प्रसंस्करण इकाइयों (ODOP) की स्थापना व उन्नयन हेतु बैंक ऋण पर 35% पूंजीगत अनुदान।",
    subsidyHighlight: "35% capital subsidy (up to ₹10 Lakh/unit; ₹3 Cr for groups)",
    subsidyHighlightHi: "35% पूंजीगत अनुदान (प्रति इकाई ₹10 लाख तक; समूहों हेतु ₹3 करोड़)",
    interestRate: "35% credit-linked capital subsidy (max ₹10 Lakh/unit; max ₹3 Crore for common infra)",
    interestRateHi: "35% ऋण-आधारित पूंजीगत अनुदान (अधिकतम ₹10 लाख/इकाई; सामान्य बुनियादी ढांचे हेतु ₹3 करोड़)",
    maxLoanAmount: "Bank term loan + 35% subsidy; ₹40,000/member SHG seed capital (up to ₹4 Lakh/SHG)",
    maxLoanAmountHi: "बैंक सावधि ऋण + 35% अनुदान; प्रति एसएचजी सदस्य ₹40,000 बीज पूंजी (₹4 लाख/समूह तक)",
    collateral: "CGTMSE coverage available for eligible MSME food processing term loans",
    collateralHi: "पात्र एमएसएमई खाद्य प्रसंस्करण सावधि ऋणों के लिए CGTMSE गारंटी उपलब्ध",
    repaymentTenure: "5 to 7 years (bank term loan norms)",
    repaymentTenureHi: "5 से 7 वर्ष (बैंक सावधि ऋण मानदंडों के अनुसार)",
    badge: "MoFPI Flagship",
    lastVerified: "2026-12",
    officialUrl: "https://pmfme.mofpi.gov.in/pmfme/",
    sourceUrl: "https://www.mofpi.gov.in/schemes/pmfme",
    applyUrl: "https://pmfme.mofpi.gov.in/pmfme/",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Individuals, Proprietorships, Partnerships, FPOs, SHGs, Cooperatives, NGOs setting up/upgrading micro food processing (ODOP)",
    targetBeneficiaryHi: "व्यक्तिगत उद्यमी, एफपीओ, एसएचजी, सहकारी समितियां और एनजीओ (ODOP उत्पाद आधारित)",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "35% credit-linked capital subsidy up to ₹10 Lakh per unit for individual micro food enterprises.",
      "Up to ₹3 Crore grant for FPOs/SHGs/Cooperatives setting up common processing infrastructure.",
      "₹40,000 per SHG member seed capital (up to ₹4 Lakh per SHG) for working capital and small tools.",
      "Free handholding support from District Resource Persons (DRPs) for DPR preparation and FSSAI/Udyam registration."
    ],
    benefitsHi: [
      "व्यक्तिगत सूक्ष्म खाद्य उद्यमों के लिए प्रति इकाई ₹10 लाख तक 35% ऋण-आधारित पूंजी अनुदान।",
      "एफपीओ/एसएचजी/सहकारी समितियों द्वारा सामान्य प्रसंस्करण केंद्र बनाने पर ₹3 करोड़ तक सहायता।",
      "एसएचजी के प्रत्येक सदस्य को ₹40,000 की बीज पूंजी (प्रति समूह ₹4 लाख तक)।",
      "डीपीआर तैयार करने और FSSAI/उद्यम पंजीकरण के लिए जिला संसाधन व्यक्तियों (DRP) से निःशुल्क सहायता।"
    ],
    eligibility: [
      "Applicant age 18+ years with minimum 8th standard educational qualification (for individual units).",
      "Existing or new micro food processing enterprises (preferably aligned with District ODOP product).",
      "Only one person from a family is eligible for financial assistance; minimum 10% beneficiary contribution."
    ],
    eligibilityHi: [
      "व्यक्तिगत इकाई के लिए आवेदक की आयु 18+ वर्ष और न्यूनतम 8वीं कक्षा उत्तीर्ण होना आवश्यक।",
      "मौजूदा या नई सूक्ष्म खाद्य प्रसंस्करण इकाई (जिला ODOP उत्पाद को प्राथमिकता)।",
      "एक परिवार से केवल एक व्यक्ति पात्र; न्यूनतम 10% लाभार्थी अंशदान आवश्यक।"
    ],
    documents: [
      "Aadhaar Card, PAN Card, and Address Proof",
      "Detailed Project Report (DPR) & Equipment Quotations",
      "Udyam Registration & FSSAI License (or application receipt)",
      "Bank Account Statement & Land/Premises Rent Agreement"
    ],
    documentsHi: [
      "आधार कार्ड, पैन कार्ड एवं पता प्रमाण",
      "विस्तृत परियोजना रिपोर्ट (DPR) व मशीनरी कोटेशन",
      "उद्यम पंजीकरण एवं FSSAI लाइसेंस (या आवेदन रसीद)",
      "बैंक खाता विवरण एवं भूमि/परिसर किराया अनुबंध"
    ],
    procedure: [
      { step: 1, title: "Register on PMFME Portal", desc: "Visit pmfme.mofpi.gov.in/pmfme/, select 'Individual' or 'Group' applicant, and request DRP assistance if needed." },
      { step: 2, title: "Submit Project & Select Bank", desc: "Upload DPR, quotations, and KYC; select your preferred lending bank branch." },
      { step: 3, title: "District Committee & Bank Sanction", desc: "District Level Committee recommends the proposal and the bank sanctions term loan + 35% subsidy." }
    ],
    procedureHi: [
      { step: 1, title: "PMFME पोर्टल पर पंजीकरण", desc: "pmfme.mofpi.gov.in/pmfme/ पर जाएं, व्यक्तिगत या समूह श्रेणी चुनें और आवश्यकतानुसार DRP मदद लें।" },
      { step: 2, title: "परियोजना जमा एवं बैंक चयन", desc: "डीपीआर, कोटेशन और केवाईसी अपलोड कर पसंदीदा बैंक शाखा चुनें।" },
      { step: 3, title: "जिला समिति व बैंक स्वीकृति", desc: "जिला स्तरीय समिति अनुशंसा करती है और बैंक ऋण तथा 35% अनुदान स्वीकृत करता है।" }
    ],
    officialDocuments: [
      { title: "PMFME Official Application Portal", url: "https://pmfme.mofpi.gov.in/pmfme/", type: "Portal", source: "MoFPI / GoI", year: "2026" },
      { title: "MoFPI PMFME Scheme Guidelines", url: "https://www.mofpi.gov.in/schemes/pmfme", type: "Guidelines", source: "MoFPI / GoI", year: "2026" }
    ],
    keywords: ["pmfme", "food processing", "35 percent", "odop", "mofpi", "shg", "fpo", "micro enterprise"]
  },
  {
    id: "nlm-entrepreneurship-loan",
    code: "LN-NLM-009",
    name: "National Livestock Mission (NLM) – Entrepreneurship Loan & Subsidy",
    nameHi: "राष्ट्रीय पशुधन मिशन (NLM) – उद्यमिता ऋण एवं अनुदान",
    category: "Livestock, Dairy & Fisheries",
    categoryHi: "पशुपालन, डेयरी एवं मत्स्य",
    issuingBody: "Department of Animal Husbandry & Dairying (DAHD)",
    issuingBodyHi: "पशुपालन एवं डेयरी विभाग (DAHD)",
    tagline: "50% capital subsidy linked to bank loans for rural poultry, sheep/goat breeding, piggery, and fodder units.",
    taglineHi: "ग्रामीण मुर्गी, भेड़/बकरी, सूअर पालन एवं चारा इकाइयों हेतु बैंक ऋण पर 50% पूंजी अनुदान।",
    subsidyHighlight: "50% one-time capital subsidy (e.g., up to ₹25L–₹50L)",
    subsidyHighlightHi: "50% एकमुश्त पूंजीगत अनुदान (जैसे ₹25 लाख से ₹50 लाख तक)",
    interestRate: "50% one-time capital subsidy (e.g., up to ₹25 Lakh for rural poultry units)",
    interestRateHi: "50% एकमुश्त पूंजी अनुदान (ग्रामीण पोल्ट्री इकाइयों हेतु ₹25 लाख तक)",
    maxLoanAmount: "Bank-loan-linked subsidy disbursed in 2 equal instalments via Udyami Mitra portal",
    maxLoanAmountHi: "उद्यमी मित्र पोर्टल के माध्यम से 2 समान किस्तों में बैंक-ऋण से जुड़ा अनुदान",
    collateral: "As per lending bank norms (minimum 10% self-contribution; remaining via bank loan)",
    collateralHi: "बैंक मानदंडों के अनुसार (न्यूनतम 10% स्वयं अंशदान; शेष बैंक ऋण से)",
    repaymentTenure: "5 to 8 years depending on unit size and bank appraisal",
    repaymentTenureHi: "इकाई आकार और बैंक मूल्यांकन के अनुसार 5 से 8 वर्ष",
    badge: "DAHD 50% Subsidy",
    lastVerified: "2026-12",
    officialUrl: "https://www.dahd.gov.in/offerings/schemes-and-services/details/national-livestock-mission-nlm-EzMwQTMtQWa",
    sourceUrl: "https://dahd.maharashtra.gov.in/en/scheme/national-livestock-mission/",
    applyUrl: "https://www.dahd.gov.in/offerings/schemes-and-services/details/national-livestock-mission-nlm-EzMwQTMtQWa",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Individuals, SHGs, FPOs, Cooperatives, JLGs, Section 8 companies for poultry, sheep/goat, piggery, and feed/fodder units",
    targetBeneficiaryHi: "पोल्ट्री, भेड़/बकरी, सूअर पालन और चारा इकाइयों के लिए व्यक्ति, SHG, FPO, सहकारी समितियां",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "50% one-time capital subsidy directly linked to bank loan (up to ₹25 Lakh for poultry, ₹50 Lakh for sheep/goat, ₹30 Lakh for piggery).",
      "Subsidy released in two equal 50% instalments (first on bank loan disbursement, second after project completion).",
      "Also supports fodder seed processing, silage making, and breed improvement infrastructure.",
      "Ideal for commercializing rural livestock entrepreneurship."
    ],
    benefitsHi: [
      "बैंक ऋण से जुड़ा 50% एकमुश्त पूंजीगत अनुदान (पोल्ट्री हेतु ₹25 लाख, भेड़/बकरी हेतु ₹50 लाख, सूअर पालन हेतु ₹30 लाख तक)।",
      "अनुदान दो समान किस्तों में (पहली ऋण वितरण पर, दूसरी परियोजना पूर्ण होने पर) जारी।",
      "चारा बीज प्रसंस्करण, साइलेज निर्माण और नस्ल सुधार इकाइयों के लिए भी सहायता।",
      "ग्रामीण पशुधन उद्यमिता को व्यावसायिक रूप देने हेतु अत्यंत उपयोगी।"
    ],
    eligibility: [
      "Individual entrepreneurs, SHGs, FPOs, FCOs, JLGs, and Section 8 companies.",
      "Must arrange own land or registered lease land for farm construction.",
      "Must obtain bank loan sanction or bank financing approval for the project."
    ],
    eligibilityHi: [
      "व्यक्तिगत उद्यमी, एसएचजी, एफपीओ, एफसीओ, जेएलजी और सेक्शन 8 कंपनियां।",
      "फार्म निर्माण के लिए स्वयं की भूमि या पंजीकृत पट्टा भूमि होना आवश्यक।",
      "परियोजना के लिए बैंक ऋण स्वीकृति प्राप्त करना अनिवार्य।"
    ],
    documents: [
      "Detailed Project Report (DPR) with cost & flock/herd plan",
      "Land Ownership / Registered Lease Agreement & Site Photos",
      "KYC (Aadhaar, PAN), Bank Statement & Experience/Training Certificate",
      "Bank Loan Appraisal / Sanction Letter"
    ],
    documentsHi: [
      "लागत एवं पशुधन योजना सहित विस्तृत परियोजना रिपोर्ट (DPR)",
      "भूमि स्वामित्व / पंजीकृत पट्टा अनुबंध एवं स्थल फोटो",
      "केवाईसी (आधार, पैन), बैंक स्टेटमेंट व प्रशिक्षण प्रमाणपत्र",
      "बैंक ऋण मूल्यांकन / स्वीकृति पत्र"
    ],
    procedure: [
      { step: 1, title: "Apply on NLM / Udyami Mitra Portal", desc: "Submit DPR and entity documents online on the NLM portal (linked with SIDBI Udyami Mitra)." },
      { step: 2, title: "State Implementing Agency Scrutiny", desc: "State Animal Husbandry department reviews technical feasibility and forwards to the lending bank." },
      { step: 3, title: "Bank Loan & 50% Subsidy Release", desc: "Bank sanctions loan and SIDBI/DAHD releases 50% subsidy in two tranches directly to the loan account." }
    ],
    procedureHi: [
      { step: 1, title: "NLM / उद्यमी मित्र पोर्टल पर आवेदन", desc: "सिडबी उद्यमी मित्र से जुड़े NLM पोर्टल पर डीपीआर व दस्तावेज़ ऑनलाइन जमा करें।" },
      { step: 2, title: "राज्य एजेंसी द्वारा तकनीकी जांच", desc: "राज्य पशुपालन विभाग तकनीकी व्यवहार्यता जांचकर बैंक को प्रस्ताव भेजता है।" },
      { step: 3, title: "बैंक ऋण एवं 50% अनुदान वितरण", desc: "बैंक ऋण स्वीकृत करता है और DAHD दो किस्तों में 50% अनुदान सीधे खाते में जारी करता है।" }
    ],
    officialDocuments: [
      { title: "DAHD National Livestock Mission (NLM) Official Details", url: "https://www.dahd.gov.in/offerings/schemes-and-services/details/national-livestock-mission-nlm-EzMwQTMtQWa", type: "Guidelines", source: "DAHD / GoI", year: "2026" },
      { title: "Maharashtra DAHD NLM Implementation Guide", url: "https://dahd.maharashtra.gov.in/en/scheme/national-livestock-mission/", type: "Guidelines", source: "DAHD Maharashtra", year: "2026" }
    ],
    keywords: ["nlm", "national livestock mission", "goat", "sheep", "poultry", "piggery", "50 percent", "subsidy loan"]
  },
  {
    id: "pm-kusum-solar-loan",
    code: "LN-KUS-010",
    name: "PM-KUSUM (Components B & C) – Solar Pump & Solar Plant Term Loan",
    nameHi: "पीएम-कुसुम (घटक B एवं C) – सोलर पंप व सौर ऊर्जा संयंत्र ऋण",
    category: "Solar, Energy & Irrigation",
    categoryHi: "सौर ऊर्जा एवं सिंचाई",
    issuingBody: "MNRE / SBI Green & Participating Banks",
    issuingBodyHi: "नवीन एवं नवीकरणीय ऊर्जा मंत्रालय (MNRE) / एसबीआई ग्रीन व बैंक",
    tagline: "Green term loan paired with 30%–50% Central Financial Assistance for standalone solar pumps and grid-connected solar plants.",
    taglineHi: "स्टैंडअलोन सोलर पंप एवं ग्रिड-कनेक्टेड सौर संयंत्र हेतु 30%–50% केंद्रीय सहायता युक्त हरित ऋण।",
    subsidyHighlight: "30%–50% CFA subsidy + up to 85% bank term loan",
    subsidyHighlightHi: "30%–50% केंद्रीय वित्तीय सहायता + 85% तक बैंक सावधि ऋण",
    interestRate: "30%–50% Central Financial Assistance (CFA) + bank term loan",
    interestRateHi: "30%–50% केंद्रीय वित्तीय सहायता (CFA) + बैंक सावधि ऋण",
    maxLoanAmount: "Up to 85% of project cost (15% margin); Component C/plant loans ₹50 Lakh–₹35 Cr",
    maxLoanAmountHi: "परियोजना लागत का 85% तक (15% मार्जिन); घटक C संयंत्र ऋण ₹50 लाख से ₹35 करोड़",
    collateral: "CGTMSE / AIF convergence eligible for solar & agri-infrastructure loans",
    collateralHi: "सौर एवं कृषि अवसंरचना ऋणों के लिए CGTMSE / AIF अभिसरण पात्र",
    repaymentTenure: "Up to 20-year tenor for solar plant term loans (7–10 yrs for pump loans)",
    repaymentTenureHi: "सौर संयंत्र ऋण हेतु 20 वर्ष तक अवधि (सोलर पंप ऋण हेतु 7-10 वर्ष)",
    badge: "MNRE / SBI Green",
    lastVerified: "2026-12",
    officialUrl: "https://pmkusum.mnre.gov.in/",
    sourceUrl: "https://sbi.bank.in/web/sbi-green/green-loans/agriculture/pm-kusum-scheme-b-and-c",
    applyUrl: "https://pmkusum.mnre.gov.in/",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Individual farmers (age 18–60), groups, cooperatives, FPOs, WUAs, Panchayats installing solar pumps or solar plants",
    targetBeneficiaryHi: "सोलर पंप या सौर संयंत्र लगाने वाले व्यक्तिगत किसान (18-60 वर्ष), समूह, एफपीओ, पंचायत",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "30% Central Financial Assistance (CFA) + 30% State Subsidy (50% CFA in NE/Hill states) on solar pumps (Component B) and solarization (Component C).",
      "Banks finance up to 85% of the farmer's share/project cost with just 15% margin money.",
      "Eliminates diesel costs and provides reliable daytime irrigation; surplus power can be sold to DISCOMs.",
      "Up to 20-year repayment tenure aligned with DISCOM Power Purchase Agreement (PPA) cash flows."
    ],
    benefitsHi: [
      "सोलर पंप (घटक B) व सोलराइजेशन (घटक C) पर 30% केंद्रीय + 30% राज्य अनुदान (पूर्वोत्तर/पहाड़ी राज्यों में 50% CFA)।",
      "बैंक किसान अंश/परियोजना लागत का 85% तक वित्तपोषण केवल 15% मार्जिन पर करते हैं।",
      "डीजल खर्च से मुक्ति और दिन में निरंतर सिंचाई; अतिरिक्त बिजली DISCOM को बेचकर आय।",
      "DISCOM बिजली खरीद समझौते (PPA) के अनुसार 20 वर्ष तक की लंबी पुनर्भुगतान अवधि।"
    ],
    eligibility: [
      "Individual farmers (aged 18–60 years), FPOs, Cooperatives, Water User Associations (WUAs), and Panchayats.",
      "Valid landholding or lease near electric substation (for Component A/C) or agricultural land for pump (Component B).",
      "Satisfactory credit history and state nodal agency registration under PM-KUSUM."
    ],
    eligibilityHi: [
      "व्यक्तिगत किसान (आयु 18-60 वर्ष), एफपीओ, सहकारी समितियां, जल उपयोगकर्ता संघ और पंचायत।",
      "पंप के लिए कृषि भूमि या घटक A/C हेतु सब-स्टेशन के निकट भूमि/पट्टा।",
      "संतोषजनक क्रेडिट इतिहास एवं पीएम-कुसुम राज्य नोडल एजेंसी में पंजीकरण।"
    ],
    documents: [
      "PM-KUSUM State Nodal Agency Approval / Selection Letter",
      "Land Ownership Record (Khasra/Khatauni) & Aadhaar/PAN",
      "Vendor Quotation / PPA with DISCOM (for Component C)",
      "Bank Passbook & Margin Contribution Proof (15%)"
    ],
    documentsHi: [
      "पीएम-कुसुम राज्य नोडल एजेंसी स्वीकृति / चयन पत्र",
      "भूमि स्वामित्व अभिलेख (खसरा/खतौनी) एवं आधार/पैन",
      "विक्रेता कोटेशन / DISCOM के साथ PPA (घटक C हेतु)",
      "बैंक पासबुक एवं 15% मार्जिन अंशदान प्रमाण"
    ],
    procedure: [
      { step: 1, title: "Register on State PM-KUSUM Portal", desc: "Apply through pmkusum.mnre.gov.in or your State Renewable Energy Nodal Agency." },
      { step: 2, title: "Apply for Bank Term Loan", desc: "Present selection letter & quotation to SBI Green / participating bank for up to 85% loan sanction." },
      { step: 3, title: "Installation & Subsidy Adjustment", desc: "Empanelled vendor installs pump/plant; Central & State subsidy is adjusted directly against project cost." }
    ],
    procedureHi: [
      { step: 1, title: "राज्य पीएम-कुसुम पोर्टल पर पंजीकरण", desc: "pmkusum.mnre.gov.in या राज्य नवीकरणीय ऊर्जा एजेंसी के माध्यम से आवेदन करें।" },
      { step: 2, title: "बैंक सावधि ऋण के लिए आवेदन", desc: "चयन पत्र व कोटेशन के साथ SBI ग्रीन/सहभागी बैंक में 85% तक ऋण हेतु आवेदन करें।" },
      { step: 3, title: "स्थापना एवं अनुदान समायोजन", desc: "सूचीबद्ध विक्रेता पंप/संयंत्र लगाता है और केंद्र/राज्य अनुदान सीधे लागत में समायोजित होता है।" }
    ],
    officialDocuments: [
      { title: "PM-KUSUM National Portal (MNRE)", url: "https://pmkusum.mnre.gov.in/", type: "Portal", source: "MNRE / GoI", year: "2026" },
      { title: "SBI Green Loan for PM-KUSUM Components B & C", url: "https://sbi.bank.in/web/sbi-green/green-loans/agriculture/pm-kusum-scheme-b-and-c", type: "Bank Guide", source: "State Bank of India", year: "2026" }
    ],
    keywords: ["pm-kusum", "solar pump", "solar plant", "mnre", "irrigation", "green loan", "sbi green"]
  },
  {
    id: "ami-storage-godown-loan",
    code: "LN-AMI-011",
    name: "Agricultural Marketing Infrastructure (AMI) – Storage & Godown Loan",
    nameHi: "कृषि विपणन अवसंरचना (AMI) – भंडारण एवं गोदाम ऋण",
    category: "Agri Infrastructure & Storage",
    categoryHi: "कृषि अवसंरचना एवं भंडारण",
    issuingBody: "Directorate of Marketing & Inspection (DMI) / NABARD",
    issuingBodyHi: "विपणन एवं निरीक्षण निदेशालय (DMI) / नाबार्ड",
    tagline: "Back-ended capital subsidy on institutional term loans for constructing scientific rural godowns and marketing infrastructure.",
    taglineHi: "वैज्ञानिक ग्रामीण गोदाम एवं कृषि विपणन अवसंरचना निर्माण हेतु संस्थागत ऋण पर बैक-एंडेड पूंजी अनुदान।",
    subsidyHighlight: "25%–33.33% back-ended capital subsidy via NABARD",
    subsidyHighlightHi: "नाबार्ड के माध्यम से 25%–33.33% बैक-एंडेड पूंजीगत अनुदान",
    interestRate: "Back-ended capital subsidy routed via NABARD on institutional term loans",
    interestRateHi: "संस्थागत सावधि ऋणों पर नाबार्ड द्वारा बैक-एंडेड पूंजीगत अनुदान",
    maxLoanAmount: "Term loan for 50–5,000 MT rural storage (private/co-ops) & 50–10,000 MT (state agencies) and GrAMs",
    maxLoanAmountHi: "50–5,000 MT ग्रामीण भंडारण (निजी/सहकारी) और 50–10,000 MT (राज्य एजेंसियां) हेतु सावधि ऋण",
    collateral: "Project asset hypothecation/mortgage as per lending bank & NABARD norms",
    collateralHi: "बैंक एवं नाबार्ड मानदंडों के अनुसार परियोजना संपत्ति बंधक/दृष्टिबंधक",
    repaymentTenure: "7 to 10 years aligned with storage rental & marketing revenue",
    repaymentTenureHi: "भंडारण किराया एवं विपणन आय के अनुरूप 7 से 10 वर्ष",
    badge: "DMI / NABARD",
    lastVerified: "2026-12",
    officialUrl: "https://www.myscheme.gov.in/schemes/ami",
    sourceUrl: "https://dmi.gov.in/Schemeamigs.aspx",
    applyUrl: "https://www.myscheme.gov.in/schemes/ami",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Farmers, FPOs, cooperatives, agri-entrepreneurs, and state agencies building scientific storage & marketing infra",
    targetBeneficiaryHi: "वैज्ञानिक भंडारण व विपणन अवसंरचना बनाने वाले किसान, एफपीओ, सहकारी समितियां और कृषि उद्यमी",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "Back-ended capital subsidy of 33.33% (for Registered FPOs, Panchayats, Women, SC/ST, NE/Hill states) and 25% for others.",
      "Supports rural godowns (50 to 5,000 MT), Gramin Agricultural Markets (GrAMs), grading/assaying, and primary processing.",
      "Can be converged with 3% interest subvention under Agriculture Infrastructure Fund (AIF).",
      "Reduces post-harvest wastage and enables e-NWR warehouse receipt financing."
    ],
    benefitsHi: [
      "पंजीकृत एफपीओ, पंचायत, महिला, SC/ST व पूर्वोत्तर राज्यों के लिए 33.33% तथा अन्य के लिए 25% पूंजी अनुदान।",
      "ग्रामीण गोदाम (50 से 5,000 MT), ग्रामीण कृषि बाजार (GrAM), ग्रेडिंग और प्राथमिक प्रसंस्करण शामिल।",
      "कृषि अवसंरचना कोष (AIF) के 3% ब्याज अनुदान के साथ अभिसरण संभव।",
      "कटाई-उपरांत नुकसान कम होता है और e-NWR गोदाम रसीद ऋण की सुविधा मिलती है।"
    ],
    eligibility: [
      "Individuals, Farmers, Group of Farmers/Growers, Partnership/Proprietary firms, Companies, Corporations, NGOs, SHGs, FPOs, Cooperatives.",
      "Minimum 50% term loan component from an eligible financial institution/bank.",
      "Godown must follow scientific engineering standards and CWC/WDRA norms."
    ],
    eligibilityHi: [
      "व्यक्ति, किसान, किसान समूह, फर्म, कंपनी, एनजीओ, एसएचजी, एफपीओ और सहकारी समितियां।",
      "मान्यता प्राप्त बैंक/वित्तीय संस्थान से परियोजना लागत का न्यूनतम 50% सावधि ऋण अनिवार्य।",
      "गोदाम का निर्माण वैज्ञानिक इंजीनियरिंग और CWC/WDRA मानकों के अनुरूप होना चाहिए।"
    ],
    documents: [
      "Detailed Project Report (DPR) & Engineering Layout Plan",
      "Land Ownership / Lease Document (minimum 10–15 years lease)",
      "Bank Term Loan Sanction Letter",
      "KYC (Aadhaar, PAN) & Entity Registration Certificate"
    ],
    documentsHi: [
      "विस्तृत परियोजना रिपोर्ट (DPR) एवं इंजीनियरिंग लेआउट प्लान",
      "भूमि स्वामित्व / पट्टा दस्तावेज़ (न्यूनतम 10-15 वर्ष का पट्टा)",
      "बैंक सावधि ऋण स्वीकृति पत्र",
      "केवाईसी (आधार, पैन) एवं संस्था पंजीकरण प्रमाणपत्र"
    ],
    procedure: [
      { step: 1, title: "Obtain Bank Term Loan Sanction", desc: "Submit DPR for godown/marketing unit to a commercial/cooperative bank or RRB and secure term loan sanction." },
      { step: 2, title: "Bank Submits Subsidy Claim to NABARD", desc: "Financing bank uploads project details on the NABARD ENSURE portal for advance & final subsidy release." },
      { step: 3, title: "Joint Inspection & Subsidy Adjustment", desc: "After construction, Joint Monitoring Committee inspects the godown and NABARD releases subsidy into Subsidy Reserve Fund Account." }
    ],
    procedureHi: [
      { step: 1, title: "बैंक सावधि ऋण स्वीकृति प्राप्त करें", desc: "गोदाम/विपणन इकाई का डीपीआर बैंक में जमा कर सावधि ऋण स्वीकृत कराएं।" },
      { step: 2, title: "बैंक द्वारा नाबार्ड को अनुदान दावा", desc: "वित्तपोषक बैंक नाबार्ड ENSURE पोर्टल पर परियोजना विवरण अपलोड करता है।" },
      { step: 3, title: "संयुक्त निरीक्षण एवं अनुदान समायोजन", desc: "निर्माण के बाद संयुक्त समिति निरीक्षण करती है और नाबार्ड अनुदान राशि जारी करता है।" }
    ],
    officialDocuments: [
      { title: "myScheme AMI Official Portal & Eligibility", url: "https://www.myscheme.gov.in/schemes/ami", type: "Portal", source: "myScheme / GoI", year: "2026" },
      { title: "DMI Agricultural Marketing Infrastructure Scheme", url: "https://dmi.gov.in/Schemeamigs.aspx", type: "Guidelines", source: "DMI / MoA&FW", year: "2026" }
    ],
    keywords: ["ami", "godown", "storage", "warehouse", "nabard", "dmi", "marketing infrastructure", "33 percent"]
  },
  {
    id: "bob-tractor-loan",
    code: "LN-TRC-012",
    name: "Bank of Baroda Tractor Loan (Agri & Tatkal Tractor)",
    nameHi: "बैंक ऑफ बड़ौदा ट्रैक्टर ऋण (एग्री एवं तत्काल ट्रैक्टर लोन)",
    category: "Farm Mechanization & Equipment",
    categoryHi: "कृषि यंत्रीकरण एवं उपकरण",
    issuingBody: "Bank of Baroda (PSU Bank)",
    issuingBodyHi: "बैंक ऑफ बड़ौदा (सार्वजनिक क्षेत्र का बैंक)",
    tagline: "Term loan for purchasing new tractors and agricultural implements with up to 85% financing and 6-year repayment.",
    taglineHi: "नए ट्रैक्टर व कृषि यंत्र खरीदने हेतु 85% तक वित्तपोषण और 6 वर्ष पुनर्भुगतान अवधि वाला ऋण।",
    subsidyHighlight: "Up to 85% LTV financing · 6-year repayment",
    subsidyHighlightHi: "85% तक LTV वित्तपोषण · 6 वर्ष पुनर्भुगतान अवधि",
    interestRate: "12.25%–14.50% p.a. (based on LTV slab)",
    interestRateHi: "12.25%–14.50% वार्षिक (LTV स्लैब के आधार पर)",
    maxLoanAmount: "LTV up to 85%; 72-month (6-year) repayment (monthly/quarterly/half-yearly)",
    maxLoanAmountHi: "वाहन मूल्य का 85% तक; 72 माह (6 वर्ष) पुनर्भुगतान (मासिक/त्रैमासिक/अर्धवार्षिक)",
    collateral: "Hypothecation of tractor/implements + land/security per LTV norms (Tatkal waives min land requirement)",
    collateralHi: "ट्रैक्टर/उपकरण दृष्टिबंधक + LTV मानदंडानुसार भूमि सुरक्षा (तत्काल योजना में न्यूनतम भूमि शर्त नहीं)",
    repaymentTenure: "Up to 72 months (6 years) synchronized with harvest seasons",
    repaymentTenureHi: "फसल कटाई सीजन के अनुरूप अधिकतम 72 माह (6 वर्ष)",
    badge: "PSU Bank Loan",
    lastVerified: "2026-12",
    officialUrl: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/new-scheme-for-tractor",
    sourceUrl: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/new-scheme-for-tractor",
    applyUrl: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/new-scheme-for-tractor",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Local residents (3+ yrs), age 18–70; min 2.5 acres land for standard loan (no min landholding for Tatkal Tractor Loan)",
    targetBeneficiaryHi: "स्थानीय निवासी (3+ वर्ष), आयु 18-70; सामान्य ऋण हेतु न्यूनतम 2.5 एकड़ भूमि (तत्काल हेतु कोई न्यूनतम सीमा नहीं)",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "Up to 85% of tractor + trailer/implement on-road cost financed (lower 15% margin).",
      "Flexible repayment options: Monthly, Quarterly, or Half-Yearly aligned with crop harvest.",
      "Tatkal Tractor Loan variant removes minimum 2.5-acre landholding criteria for faster sanction.",
      "Can be combined with State/Central SMAM farm machinery subsidy."
    ],
    benefitsHi: [
      "ट्रैक्टर एवं ट्रॉली/कृषि उपकरण की ऑन-रोड कीमत का 85% तक वित्तपोषण (केवल 15% मार्जिन)।",
      "फसल कटाई के अनुसार लचीला पुनर्भुगतान: मासिक, त्रैमासिक या अर्धवार्षिक किस्त।",
      "तत्काल ट्रैक्टर लोन विकल्प में त्वरित स्वीकृति हेतु न्यूनतम 2.5 एकड़ भूमि की शर्त से छूट।",
      "केंद्र/राज्य की SMAM कृषि यंत्रीकरण सब्सिडी के साथ संयोजन संभव।"
    ],
    eligibility: [
      "Local resident for at least 3 years; age between 18 and 70 years.",
      "Standard Tractor Loan: Minimum 2.5 acres of cultivable landholding (or combined family land).",
      "Tatkal Tractor Loan: No minimum landholding criteria if higher margin/security is met."
    ],
    eligibilityHi: [
      "कम से कम 3 वर्षों से स्थानीय निवासी; आयु 18 से 70 वर्ष के बीच।",
      "सामान्य ट्रैक्टर ऋण: न्यूनतम 2.5 एकड़ कृषि योग्य भूमि (या संयुक्त पारिवारिक भूमि)।",
      "तत्काल ट्रैक्टर ऋण: उच्च मार्जिन/सुरक्षा की स्थिति में न्यूनतम भूमि सीमा की आवश्यकता नहीं।"
    ],
    documents: [
      "Authorized Dealer Proforma Invoice / Quotation for Tractor",
      "Land Ownership Records (7/12, Khasra/Khatauni) & 3-yr Residence Proof",
      "Aadhaar Card, PAN Card & 2 Passport Photos",
      "Bank Passbook / Last 12 Months Statement"
    ],
    documentsHi: [
      "अधिकृत डीलर से ट्रैक्टर का कोटेशन / प्रोफार्मा इनवॉइस",
      "भूमि स्वामित्व अभिलेख (खसरा/खतौनी) एवं 3 वर्ष का निवास प्रमाण",
      "आधार कार्ड, पैन कार्ड एवं 2 पासपोर्ट फोटो",
      "बैंक पासबुक / पिछले 12 माह का स्टेटमेंट"
    ],
    procedure: [
      { step: 1, title: "Obtain Dealer Quotation", desc: "Get an official quotation for the tractor and implements from an authorized tractor dealer." },
      { step: 2, title: "Submit Application at Bank Branch", desc: "Apply online via Bank of Baroda portal or visit the rural/agri branch with land records and KYC." },
      { step: 3, title: "Verification & Direct Dealer Payment", desc: "Bank completes field verification, sanctions LTV up to 85%, and disburses directly to the dealer." }
    ],
    procedureHi: [
      { step: 1, title: "डीलर से कोटेशन प्राप्त करें", desc: "अधिकृत ट्रैक्टर डीलर से ट्रैक्टर और उपकरणों का आधिकारिक कोटेशन लें।" },
      { step: 2, title: "बैंक शाखा में आवेदन जमा करें", desc: "बैंक ऑफ बड़ौदा पोर्टल या ग्रामीण शाखा में भूमि अभिलेख व केवाईसी के साथ आवेदन करें।" },
      { step: 3, title: "सत्यापन एवं डीलर को सीधा भुगतान", desc: "बैंक स्थल सत्यापन के बाद 85% तक ऋण स्वीकृत कर सीधे डीलर को भुगतान करता है।" }
    ],
    officialDocuments: [
      { title: "Bank of Baroda Official Tractor Loan Page", url: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/new-scheme-for-tractor", type: "Bank Guide", source: "Bank of Baroda", year: "2026" }
    ],
    keywords: ["tractor", "machinery", "bank of baroda", "tatkal tractor", "farm equipment", "mechanization"]
  },
  {
    id: "baroda-kisan-tatkal-loan",
    code: "LN-TAT-013",
    name: "Baroda Kisan Tatkal Loan Scheme",
    nameHi: "बड़ौदा किसान तत्काल ऋण योजना",
    category: "Emergency & Short-Term Credit",
    categoryHi: "आपातकालीन एवं अल्पकालिक ऋण",
    issuingBody: "Bank of Baroda (PSU Bank)",
    issuingBodyHi: "बैंक ऑफ बड़ौदा (सार्वजनिक क्षेत्र का बैंक)",
    tagline: "Rapid emergency demand loan for existing KCC holders to meet urgent agricultural, medical, or off-season family needs.",
    taglineHi: "मौजूदा केसीसी धारकों को कृषि, चिकित्सा या गैर-फसली पारिवारिक जरूरतों हेतु त्वरित आपातकालीन ऋण।",
    subsidyHighlight: "Up to ₹1 Lakh demand loan · Fee waived up to ₹3L aggregate",
    subsidyHighlightHi: "₹1 लाख तक त्वरित मांग ऋण · ₹3 लाख कुल सीमा तक शुल्क माफ",
    interestRate: "Bank agricultural rate; processing & inspection fees waived up to ₹3 Lakh aggregate",
    interestRateHi: "बैंक कृषि ब्याज दर; ₹3 लाख कुल सीमा तक प्रोसेसिंग एवं निरीक्षण शुल्क माफ",
    maxLoanAmount: "50% of BKCC limit up to ₹1 Lakh demand loan; 36-month tenure",
    maxLoanAmountHi: "BKCC सीमा का 50% (अधिकतम ₹1 लाख मांग ऋण); 36 माह अवधि",
    collateral: "No extra collateral within ₹1.6 Lakh combined limit",
    collateralHi: "₹1.6 लाख की संयुक्त सीमा के भीतर कोई अतिरिक्त गारंटी नहीं",
    repaymentTenure: "Up to 36 months (3 years) in equated/harvest-linked instalments",
    repaymentTenureHi: "समान या फसल-आधारित किस्तों में 36 माह (3 वर्ष) तक",
    badge: "PSU Bank Emergency",
    lastVerified: "2026-12",
    officialUrl: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/baroda-kisan-tatkal-loan-scheme",
    sourceUrl: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/baroda-kisan-tatkal-loan-scheme",
    applyUrl: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/baroda-kisan-tatkal-loan-scheme",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Existing BKCC holders (individual/joint) with 2+ years satisfactory repayment track record",
    targetBeneficiaryHi: "2+ वर्ष के संतोषजनक पुनर्भुगतान रिकॉर्ड वाले मौजूदा BKCC धारक (व्यक्तिगत/संयुक्त)",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "Quick demand loan up to ₹1 Lakh (50% of existing Baroda Kisan Credit Card limit) for emergencies.",
      "Zero processing and inspection charges up to ₹3 Lakh combined agricultural exposure.",
      "No extra collateral required if total exposure remains within ₹1.6 Lakh.",
      "Covers urgent farm repairs, off-season domestic needs, and medical emergencies."
    ],
    benefitsHi: [
      "आपात स्थिति में मौजूदा BKCC सीमा का 50% (अधिकतम ₹1 लाख) तक त्वरित मांग ऋण।",
      "₹3 लाख तक कुल कृषि ऋण सीमा पर शून्य प्रोसेसिंग एवं निरीक्षण शुल्क।",
      "कुल ऋण ₹1.6 लाख के भीतर रहने पर किसी अतिरिक्त गारंटी की आवश्यकता नहीं।",
      "तत्काल कृषि मरम्मत, गैर-फसली घरेलू खर्च एवं चिकित्सा आपातकाल को कवर करता है।"
    ],
    eligibility: [
      "Existing Baroda Kisan Credit Card (BKCC) account holders (individual or joint).",
      "Minimum 2 years of satisfactory banking & repayment track record with zero overdue.",
      "Active agricultural operations."
    ],
    eligibilityHi: [
      "मौजूदा बड़ौदा किसान क्रेडिट कार्ड (BKCC) खाताधारक (व्यक्तिगत या संयुक्त)।",
      "बिना किसी बकाया के कम से कम 2 वर्षों का संतोषजनक बैंकिंग एवं पुनर्भुगतान रिकॉर्ड।",
      "सक्रिय कृषि गतिविधियां जारी होना आवश्यक।"
    ],
    documents: [
      "Existing Baroda KCC Passbook / Account Number",
      "Aadhaar Card & PAN Card",
      "Simple Demand Loan Application Form at Home Branch"
    ],
    documentsHi: [
      "मौजूदा बड़ौदा केसीसी पासबुक / खाता संख्या",
      "आधार कार्ड एवं पैन कार्ड",
      "गृह शाखा में सरल मांग ऋण आवेदन पत्र"
    ],
    procedure: [
      { step: 1, title: "Visit Home Bank Branch", desc: "Approach your Bank of Baroda branch where your BKCC account is maintained." },
      { step: 2, title: "Track Record Verification", desc: "Branch verifies 2-year satisfactory BKCC repayment history and remaining limit." },
      { step: 3, title: "Rapid Sanction & Credit", desc: "Demand loan up to ₹1 Lakh is sanctioned quickly with minimal paperwork and credited to account." }
    ],
    procedureHi: [
      { step: 1, title: "गृह बैंक शाखा जाएं", desc: "अपनी बैंक ऑफ बड़ौदा शाखा में जाएं जहां आपका BKCC खाता संचालित है।" },
      { step: 2, title: "पुनर्भुगतान रिकॉर्ड सत्यापन", desc: "शाखा 2 वर्ष के संतोषजनक BKCC लेनदेन इतिहास की पुष्टि करती है।" },
      { step: 3, title: "त्वरित स्वीकृति एवं जमा", desc: "न्यूनतम कागजी कार्रवाई के साथ ₹1 लाख तक का ऋण स्वीकृत कर खाते में जमा किया जाता है।" }
    ],
    officialDocuments: [
      { title: "Baroda Kisan Tatkal Loan Official Scheme Page", url: "https://bankofbaroda.bank.in/business-banking/rural-and-agri/loans-and-advances/baroda-kisan-tatkal-loan-scheme", type: "Bank Guide", source: "Bank of Baroda", year: "2026" }
    ],
    keywords: ["tatkal", "emergency", "baroda kisan", "demand loan", "kcc", "short term", "urgent"]
  },
  {
    id: "sbi-kisan-samriddhi-rin",
    code: "LN-KSR-014",
    name: "SBI Kisan Samriddhi Rin (Large / Progressive Farmer Cash Credit)",
    nameHi: "एसबीआई किसान समृद्धि ऋण (प्रगतिशील किसान नकद ऋण)",
    category: "Crop & Working Capital",
    categoryHi: "फसल एवं कार्यशील पूंजी",
    issuingBody: "State Bank of India (PSU Bank)",
    issuingBodyHi: "भारतीय स्टेट बैंक (सार्वजनिक क्षेत्र का बैंक)",
    tagline: "High-value cash credit facility (₹5 Lakh to ₹50 Crore) tailored for progressive, large, and commercial farmers.",
    taglineHi: "प्रगतिशील, बड़े एवं व्यावसायिक किसानों के लिए ₹5 लाख से ₹50 करोड़ तक की उच्च नकद ऋण सुविधा।",
    subsidyHighlight: "₹5 Lakh – ₹50 Crore working capital cash credit",
    subsidyHighlightHi: "₹5 लाख से ₹50 करोड़ तक कार्यशील पूंजी नकद ऋण",
    interestRate: "Bank MCLR / Credit Risk Assessment linked",
    interestRateHi: "बैंक MCLR / क्रेडिट जोखिम मूल्यांकन आधारित ब्याज दर",
    maxLoanAmount: "₹5 Lakh to ₹50 Crore cash credit; repayment aligned to harvest/marketing",
    maxLoanAmountHi: "₹5 लाख से ₹50 करोड़ तक नकद ऋण; फसल कटाई/विपणन के अनुरूप पुनर्भुगतान",
    collateral: "Crop hypothecation + tangible collateral (125% security coverage for loans <₹50 Lakh)",
    collateralHi: "फसल दृष्टिबंधक + मूर्त संपत्ति गारंटी (₹50 लाख से कम पर 125% सुरक्षा कवरेज)",
    repaymentTenure: "Annual revolving cash credit review; aligned to crop marketing cycle",
    repaymentTenureHi: "वार्षिक परिक्रामी नकद ऋण समीक्षा; फसल विपणन चक्र के अनुरूप",
    badge: "SBI High-Value",
    lastVerified: "2026-12",
    officialUrl: "https://sbi.bank.in/hi/web/agri-rural/agri-rural/agriculture-banking/kisan-samriddhi-rin",
    sourceUrl: "https://sbi.bank.in/web/get-business-product-information/priority-sector-lending-for-agriculture-sector",
    applyUrl: "https://sbi.bank.in/hi/web/agri-rural/agri-rural/agriculture-banking/kisan-samriddhi-rin",
    minLand: 2,
    maxLand: 100,
    targetBeneficiary: "Progressive/large farmers, farming firms, and corporate farmers adopting scientific cultivation",
    targetBeneficiaryHi: "वैज्ञानिक खेती अपनाने वाले प्रगतिशील/बड़े किसान, कृषि फर्म एवं कॉर्पोरेट कृषक",
    farmerTypes: ["medium", "large"],
    benefits: [
      "High-value working capital from ₹5 Lakh up to ₹50 Crore for commercial & hi-tech farming.",
      "Covers cultivation, high-yield seeds, protected/polyhouse farming, cold-chain logistics, and marketing.",
      "Repayment schedule customized to harvest and commodity sale timelines.",
      "Backed by SBI's nationwide rural & agri-commercial branch network."
    ],
    benefitsHi: [
      "व्यावसायिक और हाई-टेक खेती के लिए ₹5 लाख से ₹50 करोड़ तक उच्च कार्यशील पूंजी।",
      "उन्नत बीज, पॉलीहाउस खेती, कोल्ड-चेन लॉजिस्टिक्स और विपणन खर्चों का पूर्ण कवरेज।",
      "फसल कटाई और उपज बिक्री समयसीमा के अनुरूप अनुकूलित पुनर्भुगतान अनुसूची।",
      "एसबीआई के देशव्यापी कृषि-वाणिज्यिक शाखा नेटवर्क द्वारा समर्थित।"
    ],
    eligibility: [
      "Progressive/large individual farmers, partnership farming firms, and agricultural corporates.",
      "Adopting scientific cultivation, precision farming, or commercial cash-crop/horticulture production.",
      "Clear land title and adequate collateral security."
    ],
    eligibilityHi: [
      "प्रगतिशील/बड़े व्यक्तिगत किसान, साझेदारी कृषि फर्म और कृषि कॉर्पोरेट।",
      "वैज्ञानिक खेती, प्रिसिजन फार्मिंग या व्यावसायिक बागवानी उत्पादन में संलग्न।",
      "स्पष्ट भूमि स्वामित्व एवं पर्याप्त संपार्श्विक सुरक्षा उपलब्ध होना आवश्यक।"
    ],
    documents: [
      "KYC (Aadhaar, PAN) & Firm/Company Incorporation Docs (if applicable)",
      "Land Records & Title Valuation Report",
      "Cropping Plan & Cash Flow Projection (for limits >₹25 Lakh)",
      "ITR / Bank Statements (last 2–3 years)"
    ],
    documentsHi: [
      "केवाईसी (आधार, पैन) और फर्म/कंपनी पंजीकरण दस्तावेज़ (यदि लागू हो)",
      "भूमि अभिलेख एवं संपत्ति मूल्यांकन रिपोर्ट",
      "फसल योजना एवं नकदी प्रवाह अनुमान (₹25 लाख से अधिक सीमा हेतु)",
      "आईटीआर / बैंक स्टेटमेंट (पिछले 2-3 वर्ष)"
    ],
    procedure: [
      { step: 1, title: "Consult SBI Agri Branch", desc: "Visit your nearest SBI Agricultural Development Branch (ADB) or RACC with cropping plan." },
      { step: 2, title: "Credit Appraisal & Valuation", desc: "SBI conducts scale-of-finance and collateral valuation assessment." },
      { step: 3, title: "Sanction & Cash Credit Operation", desc: "Cash credit limit is activated for drawing inputs and marketing capital throughout the season." }
    ],
    procedureHi: [
      { step: 1, title: "एसबीआई कृषि शाखा से संपर्क करें", desc: "फसल योजना के साथ नजदीकी एसबीआई कृषि विकास शाखा (ADB) या RACC में जाएं।" },
      { step: 2, title: "क्रेडिट मूल्यांकन एवं संपत्ति आकलन", desc: "एसबीआई वित्त पैमाने और संपार्श्विक सुरक्षा का मूल्यांकन करता है।" },
      { step: 3, title: "स्वीकृति एवं नकद ऋण संचालन", desc: "नकद ऋण सीमा सक्रिय होती है जिससे पूरे सीजन में आदानों हेतु निकासी की जा सकती है।" }
    ],
    officialDocuments: [
      { title: "SBI Kisan Samriddhi Rin Official Product Page", url: "https://sbi.bank.in/hi/web/agri-rural/agri-rural/agriculture-banking/kisan-samriddhi-rin", type: "Bank Guide", source: "State Bank of India", year: "2026" },
      { title: "SBI Priority Sector Agriculture Lending Overview", url: "https://sbi.bank.in/web/get-business-product-information/priority-sector-lending-for-agriculture-sector", type: "Bank Guide", source: "State Bank of India", year: "2026" }
    ],
    keywords: ["sbi", "kisan samriddhi rin", "large farmer", "cash credit", "progressive farmer", "working capital"]
  },
  {
    id: "sbi-agri-food-enterprises-fpo",
    code: "LN-AFE-015",
    name: "SBI Agri & Food Enterprises Loan (AFEL – For FPOs/FPCs)",
    nameHi: "एसबीआई कृषि एवं खाद्य उद्यम ऋण (AFEL – एफपीओ/एफपीसी हेतु)",
    category: "Agri-Business & Enterprises",
    categoryHi: "कृषि-व्यवसाय एवं उद्यम",
    issuingBody: "State Bank of India (PSU Bank)",
    issuingBodyHi: "भारतीय स्टेट बैंक (सार्वजनिक क्षेत्र का बैंक)",
    tagline: "Comprehensive term loans, cash credit, and export credit (₹1 Lakh to ₹100 Crore) for Farmer Producer Organizations.",
    taglineHi: "किसान उत्पादक संगठनों (FPO/FPC) के लिए ₹1 लाख से ₹100 करोड़ तक सावधि ऋण, नकद ऋण व निर्यात ऋण।",
    subsidyHighlight: "₹1 Lakh – ₹100 Crore · EBLR-linked rate · 10-yr TL",
    subsidyHighlightHi: "₹1 लाख – ₹100 करोड़ · EBLR-आधारित ब्याज दर · 10 वर्ष तक अवधि",
    interestRate: "EBLR-linked competitive interest rate",
    interestRateHi: "EBLR-आधारित प्रतिस्पर्धी ब्याज दर",
    maxLoanAmount: "₹1 Lakh to ₹100 Crore (Term Loan, Cash Credit, BG/LC, Export Credit)",
    maxLoanAmountHi: "₹1 लाख से ₹100 करोड़ तक (सावधि ऋण, नकद ऋण, BG/LC, निर्यात ऋण)",
    collateral: "Eligible for FPO Credit Guarantee Fund (NABSanrakshan / SFAC) + primary/collateral security",
    collateralHi: "FPO क्रेडिट गारंटी फंड (नाबसंरक्षण / SFAC) + प्राथमिक/संपार्श्विक सुरक्षा के लिए पात्र",
    repaymentTenure: "Up to 10-year Term Loan tenure including up to 24-month moratorium",
    repaymentTenureHi: "24 माह की मोहलत सहित 10 वर्ष तक सावधि ऋण अवधि",
    badge: "SBI FPO / FPC",
    lastVerified: "2026-12",
    officialUrl: "https://sbi.bank.in/web/agri-rural/finance-to-farmer-producer-companies",
    sourceUrl: "https://sbi.bank.in/web/agri-rural/finance-to-farmer-producer-companies",
    applyUrl: "https://sbi.bank.in/web/agri-rural/finance-to-farmer-producer-companies",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Registered FPOs/FPCs under State/Multi-State Cooperative Societies Act or Companies Act",
    targetBeneficiaryHi: "राज्य/बहु-राज्य सहकारी समिति अधिनियम या कंपनी अधिनियम के तहत पंजीकृत FPO/FPC",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "Tailored working capital, term loan, bank guarantee, LC, and export finance from ₹1 Lakh up to ₹100 Crore.",
      "Supports bulk input procurement, output aggregation, grading/sorting, processing, and branding by FPOs.",
      "Eligible for 3% interest subvention under AIF and Credit Guarantee Fund coverage for FPOs up to ₹2 Crore.",
      "Up to 24-month moratorium on term loans for infrastructure build-out."
    ],
    benefitsHi: [
      "₹1 लाख से ₹100 करोड़ तक कार्यशील पूंजी, सावधि ऋण, बैंक गारंटी, एलसी व निर्यात वित्त।",
      "एफपीओ द्वारा थोक आदान खरीद, उपज एकत्रीकरण, ग्रेडिंग, प्रसंस्करण और ब्रांडिंग का पूर्ण समर्थन।",
      "AIF के तहत 3% ब्याज अनुदान और ₹2 करोड़ तक FPO क्रेडिट गारंटी फंड के लिए पात्र।",
      "अवसंरचना निर्माण हेतु सावधि ऋण पर अधिकतम 24 माह की मोहलत अवधि।"
    ],
    eligibility: [
      "Farmer Producer Organizations (FPOs) / Farmer Producer Companies (FPCs) registered under Companies Act or Cooperative Societies Act.",
      "Minimum 100–300 farmer members (depending on plain/hill region norms) with active governance.",
      "Viable business plan / audited financials or newly incorporated FPO supported by CBBO/NABARD/SFAC."
    ],
    eligibilityHi: [
      "कंपनी अधिनियम या सहकारी समिति अधिनियम के तहत पंजीकृत FPO / FPC।",
      "मैदानी/पहाड़ी क्षेत्र मानदंडानुसार न्यूनतम 100-300 किसान सदस्य एवं सक्रिय प्रबंधन।",
      "व्यवहार्य व्यवसाय योजना / ऑडिटेड वित्तीय विवरण या CBBO/नाबार्ड/SFAC समर्थित FPO।"
    ],
    documents: [
      "Certificate of Incorporation / Cooperative Registration & MoA/AoA",
      "Board Resolution authorizing borrowing & KYC of Directors",
      "Member Farmer List & Business Plan / DPR",
      "Audited Balance Sheets (if existing) & Bank Statements"
    ],
    documentsHi: [
      "निगमन प्रमाणपत्र / सहकारी पंजीकरण एवं MoA/AoA",
      "ऋण लेने हेतु बोर्ड प्रस्ताव एवं निदेशकों का केवाईसी",
      "सदस्य किसान सूची एवं व्यवसाय योजना / डीपीआर",
      "ऑडिटेड बैलेंस शीट (यदि मौजूद हो) व बैंक स्टेटमेंट"
    ],
    procedure: [
      { step: 1, title: "Submit FPO Proposal to SBI", desc: "Approach SBI Agri-Business / SME branch with incorporation docs, board resolution, and DPR." },
      { step: 2, title: "Credit Guarantee & AIF Linking", desc: "SBI evaluates eligibility for SFAC/NABSanrakshan FPO Credit Guarantee and AIF 3% subvention." },
      { step: 3, title: "Limit Sanction & Disbursal", desc: "Term Loan and Cash Credit limits are sanctioned for FPO input/output operations." }
    ],
    procedureHi: [
      { step: 1, title: "एसबीआई में FPO प्रस्ताव जमा करें", desc: "पंजीकरण दस्तावेज़, बोर्ड प्रस्ताव और डीपीआर के साथ एसबीआई कृषि-व्यवसाय शाखा जाएं।" },
      { step: 2, title: "क्रेडिट गारंटी एवं AIF लिंकिंग", desc: "एसबीआई FPO क्रेडिट गारंटी व AIF 3% ब्याज अनुदान की पात्रता की जांच करता है।" },
      { step: 3, title: "सीमा स्वीकृति एवं वितरण", desc: "FPO के आदान/उपज संचालन हेतु सावधि और नकद ऋण सीमाएं स्वीकृत की जाती हैं।" }
    ],
    officialDocuments: [
      { title: "SBI Finance to FPOs / FPCs Official Page", url: "https://sbi.bank.in/web/agri-rural/finance-to-farmer-producer-companies", type: "Bank Guide", source: "State Bank of India", year: "2026" }
    ],
    keywords: ["fpo", "fpc", "sbi", "afel", "agri enterprise", "export credit", "cooperative"]
  },
  {
    id: "pmmy-mudra-allied-agri",
    code: "LN-MUD-016",
    name: "Pradhan Mantri MUDRA Yojana (PMMY) – Allied Agriculture Loan",
    nameHi: "प्रधानमंत्री मुद्रा योजना (PMMY) – संबद्ध कृषि उद्यम ऋण",
    category: "Agri-Business & Enterprises",
    categoryHi: "कृषि-व्यवसाय एवं उद्यम",
    issuingBody: "DFS / MUDRA Ltd. (via JanSamarth & Participating Lenders)",
    issuingBodyHi: "वित्तीय सेवा विभाग / मुद्रा लिमिटेड (जनसमर्थ एवं सहभागी बैंक)",
    tagline: "Collateral-free micro-enterprise loans up to ₹20 Lakh for dairy, poultry, beekeeping, agri-clinics, and food vending.",
    taglineHi: "डेयरी, मुर्गी पालन, मधुमक्खी पालन और कृषि सेवा उद्यमों हेतु ₹20 लाख तक बिना गारंटी मुद्रा ऋण।",
    subsidyHighlight: "Up to ₹20 Lakh collateral-free · CGFMU guaranteed",
    subsidyHighlightHi: "₹20 लाख तक बिना गारंटी · CGFMU क्रेडिट गारंटी समर्थित",
    interestRate: "Lender policy rate; CGFMU credit guarantee linked; no margin insisted for Shishu",
    interestRateHi: "बैंक नीतिगत दर; CGFMU क्रेडिट गारंटी युक्त; शिशु श्रेणी में कोई मार्जिन नहीं",
    maxLoanAmount: "Up to ₹20 Lakh: Shishu (≤₹50k), Kishore (₹50k–₹5L), Tarun (₹5L–₹10L), Tarun+ (₹10L–₹20L)",
    maxLoanAmountHi: "₹20 लाख तक: शिशु (≤₹50 हजार), किशोर (₹50 हजार–₹5 लाख), तरुण (₹5–₹10 लाख), तरुण+ (₹10–₹20 लाख)",
    collateral: "100% Collateral-free (backed by Credit Guarantee Fund for Micro Units - CGFMU)",
    collateralHi: "100% बिना गारंटी (सूक्ष्म इकाइयों के लिए क्रेडिट गारंटी फंड - CGFMU द्वारा समर्थित)",
    repaymentTenure: "3 to 5 years (up to 7 years for Tarun / Tarun+ term loans)",
    repaymentTenureHi: "3 से 5 वर्ष (तरुण / तरुण+ सावधि ऋण हेतु 7 वर्ष तक)",
    badge: "Central Govt MUDRA",
    lastVerified: "2026-12",
    officialUrl: "https://www.jansamarth.in/business-loan-pradhan-mantri-mudra-yojana-scheme",
    sourceUrl: "https://msme.maharashtra.gov.in/scheme/pradhan-mantri-mudra-yojana-pmmy/",
    applyUrl: "https://www.jansamarth.in/business-loan-pradhan-mantri-mudra-yojana-scheme",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "Individuals & micro-enterprises in activities allied to agriculture (dairy, poultry, beekeeping, agri-services)",
    targetBeneficiaryHi: "कृषि से संबद्ध गतिविधियों (डेयरी, पोल्ट्री, मधुमक्खी पालन, कृषि सेवाएं) में संलग्न व्यक्ति एवं सूक्ष्म उद्यम",
    farmerTypes: ["marginal", "small", "medium", "large"],
    benefits: [
      "Collateral-free financing up to ₹20 Lakh across 4 stages: Shishu (≤₹50k), Kishore (₹50k–₹5L), Tarun (₹5L–₹10L), Tarun+ (₹10L–₹20L).",
      "Zero margin money insisted for Shishu loans up to ₹50,000.",
      "Covers activities allied to agriculture: dairy farming, poultry, beekeeping, pisciculture, agri-servicing, and food processing.",
      "Mudra RuPay debit card for flexible working capital withdrawals."
    ],
    benefitsHi: [
      "4 श्रेणियों में ₹20 लाख तक बिना गारंटी ऋण: शिशु (≤₹50 हजार), किशोर (₹50 हजार-₹5 लाख), तरुण (₹5-₹10 लाख), तरुण+ (₹10-₹20 लाख)।",
      "₹50,000 तक के शिशु ऋण पर शून्य मार्जिन राशि।",
      "कृषि संबद्ध गतिविधियां: डेयरी, पोल्ट्री, मधुमक्खी पालन, मत्स्य, कृषि सेवाएं व खाद्य प्रसंस्करण शामिल।",
      "लचीली कार्यशील पूंजी निकासी हेतु मुद्रा रुपे डेबिट कार्ड सुविधा।"
    ],
    eligibility: [
      "Any Indian citizen with a viable business plan for non-corporate, non-farm or allied-agricultural micro-enterprise.",
      "Tarun Plus (₹10L–₹20L) eligible for entrepreneurs who successfully repaid previous Tarun loans.",
      "No wilful default history with any bank or financial institution."
    ],
    eligibilityHi: [
      "संबद्ध कृषि या गैर-कॉर्पोरेट सूक्ष्म उद्यम हेतु व्यवहार्य व्यवसाय योजना वाला कोई भी भारतीय नागरिक।",
      "तरुण प्लस (₹10-₹20 लाख) उन उद्यमियों के लिए जिन्होंने पिछला तरुण ऋण सफलतापूर्वक चुकाया हो।",
      "किसी भी बैंक में जानबूझकर डिफॉल्ट (Wilful Default) का इतिहास न हो।"
    ],
    documents: [
      "Aadhaar Card, PAN Card & Passport Photos",
      "Business Activity Proof / Quotation for Equipment or Livestock",
      "Udyam Registration (for Kishore/Tarun/Tarun+)",
      "Last 6 Months Bank Statement"
    ],
    documentsHi: [
      "आधार कार्ड, पैन कार्ड व पासपोर्ट फोटो",
      "व्यवसाय गतिविधि प्रमाण / उपकरण या पशुधन का कोटेशन",
      "उद्यम पंजीकरण (किशोर/तरुण/तरुण+ हेतु)",
      "पिछले 6 माह का बैंक स्टेटमेंट"
    ],
    procedure: [
      { step: 1, title: "Apply via JanSamarth Portal", desc: "Visit jansamarth.in/business-loan-pradhan-mantri-mudra-yojana-scheme, select 'Allied Agri' activity, and check digital eligibility." },
      { step: 2, title: "Choose Lender & Upload KYC", desc: "Compare bank interest offers online, upload quotations & KYC, and receive digital in-principle sanction." },
      { step: 3, title: "Disbursement & Mudra Card", desc: "Bank completes verification without demanding collateral and disburses loan / issues Mudra Card." }
    ],
    procedureHi: [
      { step: 1, title: "जनसमर्थ पोर्टल पर आवेदन", desc: "jansamarth.in पर जाएं, 'संबद्ध कृषि' गतिविधि चुनें और डिजिटल पात्रता जांचें।" },
      { step: 2, title: "बैंक चुनें एवं केवाईसी अपलोड करें", desc: "ऑनलाइन ब्याज दरों की तुलना करें, कोटेशन व केवाईसी अपलोड कर सैद्धांतिक स्वीकृति पाएं।" },
      { step: 3, title: "वितरण एवं मुद्रा कार्ड", desc: "बैंक बिना गारंटी सत्यापन पूरा कर ऋण वितरित करता है और मुद्रा कार्ड जारी करता है।" }
    ],
    officialDocuments: [
      { title: "JanSamarth PMMY Official Application Portal", url: "https://www.jansamarth.in/business-loan-pradhan-mantri-mudra-yojana-scheme", type: "Portal", source: "JanSamarth / MUDRA", year: "2026" },
      { title: "PMMY Scheme Guidelines Overview", url: "https://msme.maharashtra.gov.in/scheme/pradhan-mantri-mudra-yojana-pmmy/", type: "Guidelines", source: "Maharashtra MSME / GoI", year: "2026" }
    ],
    keywords: ["mudra", "pmmy", "shishu", "kishore", "tarun", "collateral free", "allied agriculture", "beekeeping", "dairy"]
  },
  {
    id: "nabard-jlg-tenant-credit",
    code: "LN-JLG-017",
    name: "NABARD Joint Liability Groups (JLG) Credit – Tenant & Landless Farmers",
    nameHi: "नाबार्ड संयुक्त देयता समूह (JLG) ऋण – बटाईदार एवं भूमिहीन किसान",
    category: "Tenant & Group Credit",
    categoryHi: "बटाईदार एवं समूह ऋण",
    issuingBody: "NABARD / RBI / Scheduled Commercial & Regional Rural Banks",
    issuingBodyHi: "नाबार्ड / आरबीआई / अनुसूचित वाणिज्यिक एवं क्षेत्रीय ग्रामीण बैंक",
    tagline: "Collateral-free institutional credit for 4–10 member groups of tenant farmers, sharecroppers, oral lessees, and landless cultivators.",
    taglineHi: "बटाईदार, मौखिक पट्टेदार और भूमिहीन किसानों के 4–10 सदस्यीय समूहों हेतु बिना गारंटी संस्थागत ऋण।",
    subsidyHighlight: "100% Collateral-free via mutual guarantee · KCC linked",
    subsidyHighlightHi: "पारस्परिक गारंटी पर 100% बिना गारंटी · केसीसी संबद्ध",
    interestRate: "Bank agricultural lending rate (4% effective if linked via KCC/MISS up to ₹3L)",
    interestRateHi: "बैंक कृषि ऋण दर (₹3 लाख तक केसीसी/MISS से जुड़े होने पर प्रभावी 4%)",
    maxLoanAmount: "Collateral-free individual or group crop/allied loans backed by mutual guarantee",
    maxLoanAmountHi: "पारस्परिक गारंटी पर आधारित बिना गारंटी व्यक्तिगत या समूह फसल/संबद्ध ऋण",
    collateral: "Zero land title required — relies purely on Joint Liability mutual guarantee of 4–10 peers",
    collateralHi: "भूमि स्वामित्व प्रमाण आवश्यक नहीं — 4-10 साथियों की संयुक्त देयता पारस्परिक गारंटी पर आधारित",
    repaymentTenure: "Crop cycle (12 months) for working capital; 3–5 years for allied term assets",
    repaymentTenureHi: "कार्यशील पूंजी हेतु फसल चक्र (12 माह); संबद्ध परिसंपत्तियों हेतु 3-5 वर्ष",
    badge: "NABARD / RBI",
    lastVerified: "2026-12",
    officialUrl: "https://rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=9336",
    sourceUrl: "https://rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=9336",
    applyUrl: "https://rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=9336",
    minLand: 0,
    maxLand: 100,
    targetBeneficiary: "4–10 member groups of tenant farmers, oral lessees, sharecroppers, and landless farmers (Bhoomi Heen Kisan)",
    targetBeneficiaryHi: "बटाईदार, मौखिक पट्टेदार और भूमिहीन किसानों ('भूमिहीन किसान') के 4-10 सदस्यीय समूह",
    farmerTypes: ["marginal", "small"],
    benefits: [
      "Unlocks formal bank credit at low agricultural rates for 'Bhoomi Heen Kisan' (landless/tenant farmers) without land papers.",
      "Mutual guarantee of 4–10 peers replaces physical collateral, protecting farmers from informal moneylenders.",
      "Loans can be extended individually to each JLG member or as a group loan.",
      "Eligible for KCC and MISS 4% interest rate benefits when availed for crop/allied cultivation."
    ],
    benefitsHi: [
      "बिना भूमि कागजात के 'भूमिहीन किसानों' व बटाईदारों को कम ब्याज दर पर औपचारिक बैंक ऋण।",
      "4-10 साथियों की पारस्परिक गारंटी भौतिक संपत्ति की जगह लेती है, साहूकारों से बचाव होता है।",
      "ऋण प्रत्येक JLG सदस्य को अलग-अलग या पूरे समूह को एक साथ दिया जा सकता है।",
      "फसल/संबद्ध खेती हेतु केसीसी और MISS 4% ब्याज लाभ के लिए पात्र।"
    ],
    eligibility: [
      "Informal group of 4 to 10 individuals engaged in similar farming/allied activities.",
      "Members should be tenant farmers, oral lessees, sharecroppers, or small/marginal landless cultivators residing in the same village/area.",
      "Members must agree to execute a Joint Liability Undertaking for mutual repayment guarantee."
    ],
    eligibilityHi: [
      "समान कृषि/संबद्ध गतिविधियों में संलग्न 4 से 10 व्यक्तियों का अनौपचारिक समूह।",
      "सदस्य एक ही गांव/क्षेत्र के बटाईदार, मौखिक पट्टेदार या भूमिहीन/लघु कृषक होने चाहिए।",
      "सभी सदस्यों को पारस्परिक पुनर्भुगतान गारंटी हेतु संयुक्त देयता वचनबद्धता पर सहमत होना आवश्यक।"
    ],
    documents: [
      "Aadhaar Card & Voter ID / Ration Card of all 4–10 JLG Members",
      "Joint Liability Group (JLG) Mutual Undertaking Agreement",
      "Simple Cultivation / Oral Lease Declaration (verified by Bank/BC/NGO)",
      "Individual Savings Bank Passbooks of Members"
    ],
    documentsHi: [
      "सभी 4-10 JLG सदस्यों के आधार कार्ड एवं मतदाता पहचान पत्र / राशन कार्ड",
      "संयुक्त देयता समूह (JLG) पारस्परिक वचनबद्धता अनुबंध",
      "सरल खेती / मौखिक पट्टा घोषणा (बैंक/BC/NGO द्वारा सत्यापित)",
      "सदस्यों की व्यक्तिगत बचत बैंक पासबुक"
    ],
    procedure: [
      { step: 1, title: "Form a 4–10 Member JLG", desc: "Gather 4–10 peer tenant/landless farmers from your village engaged in farming or dairy/allied work." },
      { step: 2, title: "Approach Bank / PACS / Business Correspondent", desc: "Submit the simple JLG formation & mutual undertaking form at your nearest RRB, PSB, or Cooperative Bank." },
      { step: 3, title: "Peer Appraisal & Collateral-Free Loan", desc: "Bank assesses crop/activity credit need and disburses collateral-free KCC/JLG credit to members." }
    ],
    procedureHi: [
      { step: 1, title: "4-10 सदस्यीय JLG बनाएं", desc: "अपने गांव के 4-10 साथी बटाईदार या भूमिहीन किसानों का समूह बनाएं।" },
      { step: 2, title: "बैंक / पैक्स / बैंक सखी से संपर्क", desc: "नजदीकी ग्रामीण, वाणिज्यिक या सहकारी बैंक में सरल JLG गठन व वचनबद्धता फॉर्म जमा करें।" },
      { step: 3, title: "सत्यापन एवं बिना गारंटी ऋण", desc: "बैंक फसल/गतिविधि की आवश्यकता आंककर सदस्यों को बिना गारंटी केसीसी/JLG ऋण देता है।" }
    ],
    officialDocuments: [
      { title: "RBI Master Guidelines on Financing Joint Liability Groups (JLG)", url: "https://rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=9336", type: "Circular", source: "Reserve Bank of India", year: "2014" }
    ],
    keywords: ["jlg", "joint liability group", "tenant farmer", "sharecropper", "landless", "bhoomi heen", "nabard", "collateral free"]
  }
];

if (typeof window !== 'undefined') {
  window.LOAN_CATEGORIES = LOAN_CATEGORIES;
  window.LOANS_DATA = LOANS_DATA;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LOAN_CATEGORIES, LOANS_DATA };
}
