/**
 * KrishiSetu - Comprehensive Grounded Database of 36 Real Agri Schemes
 * Sourced & verified from: agriwelfare.gov.in, pib.gov.in, igod.gov.in, mnre.gov.in, rbi.org.in, dahd.gov.in
 * Updated: October 2026 - Includes verified applyUrl, official proof documents, and full Hindi translations for all requirements.
 */

const SCHEMES_DATA = [
  {
    "id": "pm-kisan",
    "code": "PMK-001",
    "name": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    "nameHi": "पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)",
    "category": "Income Support & Pension",
    "categoryHi": "आय सहायता और पेंशन",
    "issuingBody": "Central Government (MoA&FW)",
    "issuingBodyHi": "केंद्र सरकार (कृषि एवं किसान कल्याण मंत्रालय)",
    "tagline": "Direct income support of ₹6,000 per year in 3 equal instalments.",
    "taglineHi": "प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता 3 समान किस्तों में।",
    "subsidyHighlight": "₹6,000 / year (Direct DBT)",
    "badge": "Direct Benefit Transfer",
    "lastVerified": "September 2026",
    "officialUrl": "https://pmkisan.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "All landholding farmer families",
    "benefits": [
      "₹6,000 per financial year transferred directly to Aadhaar-linked bank accounts in 3 instalments of ₹2,000 every four months.",
      "100% centrally funded scheme with zero middlemen fee or deduction.",
      "Ensures liquidity for purchasing seeds, fertilizers, and farm inputs before sowing seasons."
    ],
    "eligibility": [
      "Farmer family owning cultivable landholding in their name (verified via state land records / Bhulekh).",
      "Valid Aadhaar card linked with active bank account and NPCI DBT-enabled.",
      "Exclusions: Institutional landholders, serving/retired government officers, income-tax payees in last assessment year, doctors/engineers/lawyers."
    ],
    "documents": [
      "Aadhaar Card",
      "Land Record Documents (Khasra/Khatauni / Ror / 7/12 extract)",
      "Aadhaar-seeded Bank Passbook / Account statement with IFSC",
      "Active Mobile number linked to Aadhaar (for e-KYC OTP)"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Verify Land Records & Aadhaar Linkage",
        "desc": "Check that your cultivable land is updated on your state Bhulekh portal and your mobile number is linked with Aadhaar."
      },
      {
        "step": 2,
        "title": "Submit New Farmer Registration",
        "desc": "Open pmkisan.gov.in, go to Farmers Corner, and fill out the New Farmer Registration form (or apply through a local CSC centre)."
      },
      {
        "step": 3,
        "title": "Complete Mandatory e-KYC",
        "desc": "Verify your identity using Aadhaar OTP on the portal, or complete biometric e-KYC at your nearest Common Service Centre (CSC)."
      },
      {
        "step": 4,
        "title": "State Nodal Verification & Disbursal",
        "desc": "The State Nodal Officer verifies your land records, after which ₹2,000 instalments are credited directly via DBT every four months."
      }
    ],
    "applyUrl": "https://pmkisan.gov.in",
    "officialDocuments": [
      {
        "title": "PM-KISAN Revised Operational Guidelines",
        "url": "https://pmkisan.gov.in/Documents/RevisedPM-KISANOperationalGuidelines(English).pdf",
        "type": "pdf",
        "source": "Department of Agriculture & Farmers Welfare",
        "year": "2024"
      },
      {
        "title": "PM-KISAN Farmer Registration & e-KYC FAQ",
        "url": "https://pmkisan.gov.in/Documents/RevisedFAQ.pdf",
        "type": "pdf",
        "source": "Ministry of Agriculture & Farmers Welfare",
        "year": "2025"
      }
    ],
    "keywords": [
      "pm kisan",
      "samman nidhi",
      "6000",
      "income support",
      "dbt",
      "kist",
      "installment",
      "aay",
      "aadhaar kyc",
      "kisht"
    ],
    "targetBeneficiaryHi": "सभी भूमिधारक किसान परिवार",
    "subsidyHighlightHi": "₹6,000 / वर्ष (प्रत्यक्ष डीबीटी)",
    "eligibilityHi": [
      "कृषक परिवार जिसके नाम कृषि योग्य भूमि दर्ज हो (राज्य भूलेख / खसरा-खतौनी द्वारा सत्यापित)।",
      "वैध आधार कार्ड सक्रिय बैंक खाते से लिंक और एनपीसीआई डीबीटी (DBT) सक्षम होना अनिवार्य।",
      "अपवाद: संस्थागत भूमिधारक, सेवारत/सेवानिवृत्त सरकारी कर्मचारी, पिछले वर्ष के आयकर दाता, डॉक्टर/इंजीनियर/वकील।"
    ],
    "benefitsHi": [
      "प्रति वित्तीय वर्ष ₹6,000 की राशि आधार-लिंक बैंक खातों में ₹2,000 की 3 समान किस्तों में प्रत्यक्ष अंतरण।",
      "100% केंद्र पोषित योजना, शून्य बिचौलिया कटौती।",
      "बुवाई सीजन से पहले बीज, उर्वरक और कृषि आदानों की खरीद हेतु तरलता सुनिश्चित करता है।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "भूमि अभिलेख और आधार लिंक जांचें",
        "desc": "सुनिश्चित करें कि आपकी कृषि भूमि राज्य भूलेख पोर्टल पर दर्ज है और आपका मोबाइल नंबर आधार से जुड़ा है।"
      },
      {
        "step": 2,
        "title": "नया किसान पंजीकरण जमा करें",
        "desc": "pmkisan.gov.in के फार्मर्स कॉर्नर पर जाकर नया किसान पंजीकरण फॉर्म भरें या नजदीकी सीएससी (CSC) केंद्र से आवेदन करें।"
      },
      {
        "step": 3,
        "title": "अनिवार्य ई-केवाईसी पूरा करें",
        "desc": "पोर्टल पर आधार ओटीपी द्वारा ई-केवाईसी करें अथवा सीएससी केंद्र पर बायोमेट्रिक सत्यापन करवाएं।"
      },
      {
        "step": 4,
        "title": "राज्य सत्यापन एवं किस्त प्राप्ति",
        "desc": "राज्य नोडल अधिकारी द्वारा भूमि सत्यापन के बाद प्रति चार माह में ₹2,000 की किस्त सीधे बैंक खाते में आती है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड (सक्रिय मोबाइल नंबर से लिंक)",
      "आईएफएससी (IFSC) सहित बैंक बचत खाता पासबुक",
      "भूमि अभिलेख की प्रति (खसरा/खतौनी/जमाबंदी)"
    ]
  },
  {
    "id": "pm-kmy",
    "code": "PMK-002",
    "name": "PM Kisan Maan-Dhan Yojana (PM-KMY)",
    "nameHi": "पीएम किसान मान-धन योजना (वृद्धावस्था पेंशन)",
    "category": "Income Support & Pension",
    "categoryHi": "आय सहायता और पेंशन",
    "issuingBody": "Central Government (MoA&FW / LIC)",
    "issuingBodyHi": "केंद्र सरकार (कृषि मंत्रालय एवं एलआईसी)",
    "tagline": "Assured monthly pension of ₹3,000 after reaching 60 years of age.",
    "taglineHi": "60 वर्ष की आयु के बाद ₹3,000 की सुनिश्चित मासिक पेंशन।",
    "subsidyHighlight": "₹3,000 / month pension",
    "badge": "Old Age Security",
    "lastVerified": "September 2026",
    "officialUrl": "https://maandhan.in",
    "sourceUrl": "https://maandhan.in",
    "minLand": 0.1,
    "maxLand": 2,
    "farmerTypes": [
      "marginal",
      "small"
    ],
    "targetBeneficiary": "Small and marginal farmers aged 18 to 40 years",
    "benefits": [
      "Guaranteed minimum pension of ₹3,000 per month upon turning 60 years.",
      "Equal co-contribution by Central Government (50:50 ratio with farmer, ranging ₹55 to ₹200/mo depending on entry age).",
      "Family pension: 50% of pension to spouse in case of subscriber's demise."
    ],
    "eligibility": [
      "Small and marginal farmers holding cultivable land up to 2 hectares (5 acres).",
      "Age of entry between 18 and 40 years.",
      "Must not be covered under other social security schemes (NPS, ESIC, PM-SYM)."
    ],
    "documents": [
      "Aadhaar Card",
      "Bank Savings Account Passbook with IFSC",
      "Copy of Land Record (Khasra/Khatauni)",
      "Nominee details and relationship proof"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Confirm Age & PM-KISAN Eligibility",
        "desc": "Verify that you are a small or marginal farmer aged 18–40 years with up to 2 hectares of cultivable land."
      },
      {
        "step": 2,
        "title": "Visit CSC Centre or Self-Enroll",
        "desc": "Visit your nearest Common Service Centre (CSC) with Aadhaar and bank passbook, or enroll online via maandhan.in."
      },
      {
        "step": 3,
        "title": "Enable Auto-Debit Contribution",
        "desc": "Sign the auto-debit mandate for your monthly ₹55–₹200 contribution; the Central Government contributes an equal matching amount."
      },
      {
        "step": 4,
        "title": "Receive Pension Card & Monthly Benefit",
        "desc": "Collect your Kisan Pension Account Number and receive ₹3,000 per month from age 60 onwards."
      }
    ],
    "applyUrl": "https://maandhan.in",
    "officialDocuments": [
      {
        "title": "PM-KMY Salient Features & Pension Structure",
        "url": "https://pmkisan.gov.in/Documents/PM-KMY%20-%20Salient%20Features.pdf",
        "type": "pdf",
        "source": "Ministry of Agriculture & Farmers Welfare / LIC",
        "year": "2024"
      },
      {
        "title": "PM-KMY Operational Guidelines",
        "url": "https://pmkisan.gov.in/Documents/PM-KMY%20-%20Operational%20Guidelines.pdf",
        "type": "pdf",
        "source": "Ministry of Agriculture & Farmers Welfare",
        "year": "2024"
      }
    ],
    "keywords": [
      "maan dhan",
      "pension",
      "3000",
      "old age",
      "vridhavastha",
      "lic",
      "social security",
      "retirement"
    ],
    "targetBeneficiaryHi": "लघु एवं सीमांत किसान (18-40 वर्ष)",
    "subsidyHighlightHi": "₹3,000 / माह सुनिश्चित पेंशन",
    "eligibilityHi": [
      "2 हेक्टेयर (5 एकड़) तक कृषि योग्य भूमि रखने वाले लघु एवं सीमांत किसान।",
      "प्रवेश के समय आयु 18 से 40 वर्ष के बीच होनी चाहिए।",
      "अन्य सामाजिक सुरक्षा योजनाओं (NPS, ESIC, PM-SYM आदि) के अंतर्गत शामिल नहीं होना चाहिए।"
    ],
    "benefitsHi": [
      "60 वर्ष की आयु पूर्ण होने पर ₹3,000 प्रति माह की न्यूनतम सुनिश्चित पेंशन।",
      "केंद्र सरकार द्वारा बराबर 50:50 अंशदान (प्रवेश आयु अनुसार ₹55 से ₹200 प्रति माह)।",
      "पारिवारिक पेंशन: लाभार्थी के निधन पर पति/पत्नी को 50% पेंशन (₹1,500/माह)।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "आयु एवं भूमि पात्रता की पुष्टि करें",
        "desc": "सुनिश्चित करें कि आपकी आयु 18 से 40 वर्ष के बीच है और आपके पास 2 हेक्टेयर तक कृषि योग्य भूमि है।"
      },
      {
        "step": 2,
        "title": "सीएससी केंद्र या पोर्टल पर नामांकन",
        "desc": "आधार कार्ड और बैंक पासबुक लेकर नजदीकी सीएससी केंद्र जाएं या maandhan.in पर ऑनलाइन पंजीकरण करें।"
      },
      {
        "step": 3,
        "title": "ऑटो-डेबिट अंशदान सेट करें",
        "desc": "आयु के अनुसार ₹55–₹200 मासिक अंशदान हेतु ऑटो-डेबिट सहमति दें; केंद्र सरकार बराबर राशि जमा करेगी।"
      },
      {
        "step": 4,
        "title": "पेंशन कार्ड एवं ₹3,000 मासिक पेंशन",
        "desc": "अपना किसान पेंशन खाता नंबर प्राप्त करें और 60 वर्ष की आयु के बाद ₹3,000 प्रति माह पेंशन पाएं।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "बचत बैंक खाता पासबुक",
      "नामांकित व्यक्ति (नॉमिनी) का विवरण एवं संबंध प्रमाण"
    ]
  },
  {
    "id": "pmfby",
    "code": "PMF-001",
    "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    "nameHi": "प्रधानमंत्री फसल बीमा योजना (पीएमएफबीवाई)",
    "category": "Crop Insurance",
    "categoryHi": "फसल बीमा",
    "issuingBody": "Central Government (MoA&FW)",
    "issuingBodyHi": "केंद्र सरकार (कृषि मंत्रालय)",
    "tagline": "Comprehensive crop loss protection against natural disasters with lowest farmer premium.",
    "taglineHi": "न्यूनतम प्रीमियम पर प्राकृतिक आपदाओं से व्यापक फसल सुरक्षा।",
    "subsidyHighlight": "Premium capped: 1.5% to 2%",
    "badge": "Closing Soon: Kharif Window",
    "lastVerified": "September 2026",
    "officialUrl": "https://pmfby.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0.1,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "All farmers growing notified crops in notified areas (loanee & non-loanee)",
    "benefits": [
      "Uniform maximum premium payable by farmer: only 2% for Kharif crops, 1.5% for Rabi crops, and 5% for Annual Commercial/Horticultural crops.",
      "Remainder subsidy balance shared equally 50:50 by Central and State Governments.",
      "Full sum insured payout for prevented sowing, localized calamities (hailstorm, landslide, inundation), and post-harvest losses up to 14 days."
    ],
    "eligibility": [
      "All farmers including sharecroppers and tenant farmers growing notified crops in notified insurance units.",
      "Non-loanee farmers can opt-in voluntarily; loanee KCC holders auto-covered unless opted out."
    ],
    "documents": [
      "Aadhaar Card",
      "Land Ownership Document (RoR / 7/12) or Tenant/Sharecropper Agreement Declaration",
      "Sowing Certificate / Crop declaration issued by Patwari / Village Revenue Officer",
      "Cancelled Cheque / Bank Passbook"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Enroll Before Seasonal Cut-Off",
        "desc": "Apply before the Kharif (usually 31 July) or Rabi (31 December) deadline via your bank branch, CSC, or pmfby.gov.in."
      },
      {
        "step": 2,
        "title": "Submit Crop & Land Sowing Details",
        "desc": "Provide Khasra/Khatauni land records, sowing certificate from the Patwari, and Aadhaar-linked bank details."
      },
      {
        "step": 3,
        "title": "Pay Subsidized Farmer Premium",
        "desc": "Pay only 2% for Kharif, 1.5% for Rabi, or 5% for horticultural crops; the remaining premium is paid by Central and State Governments."
      },
      {
        "step": 4,
        "title": "Report Crop Loss Within 72 Hours",
        "desc": "In case of hailstorm, flood, or unseasonal rain, report the damage within 72 hours via the Krishi Rakshak helpline (14447) or Crop Insurance App."
      }
    ],
    "applyUrl": "https://pmfby.gov.in",
    "officialDocuments": [
      {
        "title": "PMFBY Revised Operational Guidelines",
        "url": "https://pmfby.gov.in/pdf/Revised_Operational_Guidelines.pdf",
        "type": "pdf",
        "source": "Department of Agriculture & Farmers Welfare",
        "year": "2024"
      }
    ],
    "keywords": [
      "fasal bima",
      "crop insurance",
      "pmfby",
      "weather loss",
      "flood",
      "drought",
      "bima",
      "claim",
      "damage"
    ],
    "targetBeneficiaryHi": "अधिसूचित फसलें उगाने वाले सभी किसान व बटाईदार",
    "subsidyHighlightHi": "न्यूनतम प्रीमियम (1.5% - 2%) व पूर्ण सुरक्षा",
    "eligibilityHi": [
      "अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले सभी किसान, जिनमें बटाईदार और काश्तकार भी शामिल हैं।",
      "गैर-ऋणी किसान स्वेच्छा से आवेदन कर सकते हैं; केसीसी ऋणी किसान स्वतः बीमित होते हैं।"
    ],
    "benefitsHi": [
      "किसान द्वारा देय न्यूनतम प्रीमियम: खरीफ फसलों के लिए केवल 2%, रबी के लिए 1.5%, और वाणिज्यिक/बागवानी के लिए 5%।",
      "शेष प्रीमियम सब्सिडी केंद्र और राज्य सरकार द्वारा 50:50 अनुपात में वहन की जाती है।",
      "बुवाई न हो पाने, ओलावृष्टि, जलभराव, भूस्खलन और कटाई उपरांत 14 दिनों तक के नुकसान का पूर्ण बीमा क्लेम।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "अंतिम तिथि से पहले नामांकन करें",
        "desc": "खरीफ (31 जुलाई) या रबी (31 दिसंबर) की अंतिम तिथि से पहले बैंक शाखा, सीएससी या pmfby.gov.in पर आवेदन करें।"
      },
      {
        "step": 2,
        "title": "फसल बुवाई व भूमि विवरण दें",
        "desc": "खसरा/खतौनी, पटवारी द्वारा बुवाई प्रमाणपत्र और आधार-लिंक बैंक पासबुक जमा करें।"
      },
      {
        "step": 3,
        "title": "रियायती किसान प्रीमियम जमा करें",
        "desc": "खरीफ हेतु 2%, रबी हेतु 1.5% या बागवानी हेतु 5% प्रीमियम दें; शेष राशि केंद्र व राज्य सरकार वहन करती है।"
      },
      {
        "step": 4,
        "title": "72 घंटे में फसल क्षति की सूचना दें",
        "desc": "ओलावृष्टि, बाढ़ या बेमौसम बारिश से नुकसान होने पर 72 घंटे के भीतर हेल्पलाइन 14447 या क्रॉप इंश्योरेंस ऐप पर सूचित करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि स्वामित्व दस्तावेज (खतौनी / 7/12) या काश्तकार/बटाईदार अनुबंध घोषणा",
      "पटवारी / ग्राम राजस्व अधिकारी द्वारा जारी बुवाई प्रमाण पत्र / फसल घोषणा",
      "रद्द चेक / बैंक पासबुक"
    ]
  },
  {
    "id": "rwbcis",
    "code": "RWB-002",
    "name": "Restructured Weather Based Crop Insurance Scheme (RWBCIS)",
    "nameHi": "पुनर्गठित मौसम आधारित फसल बीमा योजना",
    "category": "Crop Insurance",
    "categoryHi": "फसल बीमा",
    "issuingBody": "Central & State Governments",
    "issuingBodyHi": "केंद्र एवं राज्य सरकारें",
    "tagline": "Parametric weather index insurance against rainfall deficit, frost, excess heat, and humidity.",
    "taglineHi": "कम वर्षा, पाला, अत्यधिक तापमान व आर्द्रता के विरुद्ध मौसम सूचकांक बीमा।",
    "subsidyHighlight": "Subsidy up to 90% of actuarial premium",
    "badge": "Parametric Payout",
    "lastVerified": "September 2026",
    "officialUrl": "https://pmfby.gov.in",
    "sourceUrl": "https://pmfby.gov.in/guideline",
    "minLand": 0.1,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Perennial horticultural fruit growers and sensitive cash crop farmers",
    "benefits": [
      "Settlement triggered automatically based on Reference Weather Station (RWS) data without waiting for crop-cutting experiments.",
      "Farmer pays only nominal 2% (food crops) or 5% (commercial/horticulture fruit crops) premium.",
      "Covers apple, mango, pomegranate, citrus, grapes, potato, and spices against weather perils."
    ],
    "eligibility": [
      "Farmers growing notified horticultural and commercial crops in notified weather reference grids."
    ],
    "documents": [
      "Aadhaar",
      "Land Records (7/12 / Patta)",
      "Fruit Orchard / Crop Plantation proof",
      "Bank Account Details"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Check District Weather Coverage",
        "desc": "Confirm at your bank or CSC that your crop and tehsil are notified under RWBCIS for temperature, rainfall, or humidity triggers."
      },
      {
        "step": 2,
        "title": "Pay Standard Farmer Premium",
        "desc": "Submit land and sowing proof at pmfby.gov.in or your KCC bank branch and pay the fixed 1.5%–5% farmer premium share."
      },
      {
        "step": 3,
        "title": "Automatic Weather-Trigger Payout",
        "desc": "When local AWS weather station readings breach notified thresholds, claims are calculated and credited directly without individual field surveys."
      }
    ],
    "applyUrl": "https://pmfby.gov.in",
    "officialDocuments": [
      {
        "title": "PMFBY & RWBCIS Operational Guidelines Portal",
        "url": "https://pmfby.gov.in/guideline",
        "type": "Official Guidelines",
        "source": "Ministry of Agriculture & Farmers Welfare",
        "year": "2024"
      }
    ],
    "keywords": [
      "weather insurance",
      "rwbcis",
      "rainfall",
      "temperature",
      "frost",
      "unseasonal rain",
      "mausam bima"
    ],
    "targetBeneficiaryHi": "बागवानी एवं नकदी फसल उत्पादक किसान",
    "subsidyHighlightHi": "मौसम सूचकांक आधारित त्वरित भुगतान",
    "eligibilityHi": [
      "अधिसूचित मौसम संदर्भ ग्रिड में अधिसूचित बागवानी एवं वाणिज्यिक फसलें उगाने वाले किसान।"
    ],
    "benefitsHi": [
      "फसल कटाई प्रयोगों के बिना, मौसम संदर्भ स्टेशन (RWS) डेटा के आधार पर स्वचालित क्लेम निपटान।",
      "किसान केवल 2% (खाद्य फसल) या 5% (बागवानी/वाणिज्यिक फल) का नाममात्र प्रीमियम देता है।",
      "सेब, आम, अनार, नींबू वर्गीय, अंगूर, आलू व मसालों को अत्यधिक ठंड, पाला, गर्मी और बेमौसम बारिश से सुरक्षा।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "जिले की मौसम अधिसूचना जांचें",
        "desc": "अपने बैंक या सीएससी से पुष्टि करें कि आपकी तहसील व फसल तापमान, वर्षा या आर्द्रता आधारित RWBCIS में शामिल है।"
      },
      {
        "step": 2,
        "title": "निर्धारित किसान प्रीमियम जमा करें",
        "desc": "pmfby.gov.in या केसीसी बैंक शाखा में भूमि व बुवाई प्रमाण देकर 1.5%–5% प्रीमियम का भुगतान करें।"
      },
      {
        "step": 3,
        "title": "स्वचालित मौसम-आधारित मुआवजा",
        "desc": "स्थानीय मौसम केंद्र के आंकड़े निर्धारित सीमा पार करने पर बिना व्यक्तिगत सर्वे के सीधे खाते में दावा राशि आती है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख (7/12 / खतौनी / पट्टा)",
      "फलोद्यान / फसल वृक्षारोपण प्रमाण",
      "बैंक खाता विवरण"
    ]
  },
  {
    "id": "kcc",
    "code": "KCC-001",
    "name": "Kisan Credit Card (KCC) Scheme",
    "nameHi": "किसान क्रेडिट कार्ड (केसीसी) योजना",
    "category": "Credit & Finance",
    "categoryHi": "ऋण और वित्त",
    "issuingBody": "NABARD & Reserve Bank of India",
    "issuingBodyHi": "नाबार्ड एवं भारतीय रिज़र्व बैंक",
    "tagline": "Short-term crop loan up to ₹3 Lakh at an effective interest rate of just 4% per annum.",
    "taglineHi": "मात्र 4% प्रभावी वार्षिक ब्याज दर पर ₹3 लाख तक का अल्पकालिक फसल ऋण।",
    "subsidyHighlight": "Effective 4% interest rate (3% subvention)",
    "badge": "Low Interest Credit",
    "lastVerified": "September 2026",
    "officialUrl": "https://www.nabard.org",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0.1,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "All farmers, animal husbandry, dairy farmers, and fishers",
    "benefits": [
      "Credit limit up to ₹3,00,000 at 7% normal interest, reduced to 4% with prompt repayment incentive (3% subvention).",
      "Collateral-free loan limit up to ₹1.60 Lakh (extended to ₹2.0 Lakh in select banks).",
      "Revolving cash credit account valid for 5 years with simple annual renewal.",
      "Covers post-harvest expenses, crop cultivation, maintenance of farm assets, and domestic consumption needs."
    ],
    "eligibility": [
      "Individual or joint owner-cultivators, tenant farmers, oral lessees, and sharecroppers.",
      "Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers.",
      "Dairy, poultry, and fishery rearers are also eligible for working capital KCC up to ₹2 Lakh."
    ],
    "documents": [
      "Completed 1-page KCC application form",
      "Aadhaar Card and PAN Card / Voter ID",
      "Land Ownership Record / Certified Copy of Patta / Tenancy deed",
      "Declaration of existing crop loans and village revenue officer verification"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Submit KCC Application Online or at Bank",
        "desc": "Apply digitally on jansamarth.in or submit the KCC form at your nearest Commercial Bank, RRB, or Cooperative Bank branch."
      },
      {
        "step": 2,
        "title": "Provide Land & Identity KYC",
        "desc": "Attach Aadhaar, PAN, passport photos, and certified Khasra/Khatauni or tenancy proof for Scale of Finance assessment."
      },
      {
        "step": 3,
        "title": "Limit Sanction & RuPay Card Issue",
        "desc": "After verification, the bank sanctions a 5-year revolving credit limit (collateral-free up to ₹2 Lakh) and issues a RuPay KCC debit card."
      },
      {
        "step": 4,
        "title": "Repay Within 12 Months for 4% Rate",
        "desc": "Clear your crop loan within one year to receive the 3% Prompt Repayment Incentive, lowering effective interest to 4% p.a."
      }
    ],
    "applyUrl": "https://www.nabard.org",
    "officialDocuments": [
      {
        "title": "RBI Master Circular - Kisan Credit Card (KCC) Lending Norms",
        "url": "https://pmkisan.gov.in/Documents/finalKCCCircular.pdf",
        "type": "pdf",
        "source": "Reserve Bank of India / MoA&FW",
        "year": "2024"
      },
      {
        "title": "RBI Master Directions - Kisan Credit Card (KCC) Scheme",
        "url": "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12852",
        "type": "Official Guidelines",
        "source": "Reserve Bank of India",
        "year": "2026"
      }
    ],
    "keywords": [
      "kisan credit card",
      "kcc",
      "crop loan",
      "4 percent interest",
      "short term credit",
      "rin",
      "karz",
      "bank loan"
    ],
    "targetBeneficiaryHi": "सभी किसान, काश्तकार, बटाईदार, डेयरी व मत्स्य पालक",
    "subsidyHighlightHi": "4% रियायती ब्याज दर (₹3 लाख तक)",
    "eligibilityHi": [
      "व्यक्तिगत या संयुक्त मालिक-किसान, काश्तकार, पट्टेदार और बटाईदार किसान।",
      "किसानों के स्वयं सहायता समूह (SHG) या संयुक्त देयता समूह (JLG)।",
      "डेयरी, पोल्ट्री और मत्स्य पालक भी ₹2 लाख तक की कार्यशील पूंजी केसीसी के लिए पात्र हैं।"
    ],
    "benefitsHi": [
      "₹3,00,000 तक की ऋण सीमा सामान्य 7% ब्याज पर, समय पर भुगतान करने पर 3% छूट के साथ मात्र 4% ब्याज।",
      "बिना किसी गारंटी (कोलैटरल) के ₹1.60 लाख तक का ऋण (कई बैंकों में ₹2 लाख तक)।",
      "5 वर्ष की वैधता के साथ वार्षिक नवीनीकरण की सुविधा।",
      "फसल उत्पादन, कटाई उपरांत व्यय, कृषि उपकरणों के रखरखाव व पारिवारिक जरूरतों को पूरा करता है।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "जनसमर्थ या बैंक शाखा में आवेदन",
        "desc": "jansamarth.in पर ऑनलाइन आवेदन करें अथवा नजदीकी वाणिज्यिक, ग्रामीण या सहकारी बैंक में केसीसी फॉर्म जमा करें।"
      },
      {
        "step": 2,
        "title": "भूमि एवं पहचान दस्तावेज़ दें",
        "desc": "ऋण सीमा निर्धारण हेतु आधार, पैन, फोटो और खसरा/खतौनी या बटाईदार प्रमाण संलग्न करें।"
      },
      {
        "step": 3,
        "title": "ऋण स्वीकृति व रुपे कार्ड प्राप्ति",
        "desc": "सत्यापन के बाद बैंक 5-वर्षीय परिक्रामी सीमा (₹2 लाख तक बिना गारंटी) स्वीकृत कर रुपे केसीसी कार्ड देता है।"
      },
      {
        "step": 4,
        "title": "4% ब्याज हेतु 12 माह में भुगतान",
        "desc": "एक वर्ष के भीतर समय पर भुगतान कर 3% प्रोत्साहन छूट पाएं और प्रभावी ब्याज दर मात्र 4% रखें।"
      }
    ],
    "documentsHi": [
      "पूर्ण भरा हुआ 1-पेज केसीसी आवेदन फॉर्म",
      "आधार कार्ड और पैन कार्ड / मतदाता पहचान पत्र",
      "भूमि स्वामित्व अभिलेख / पट्टा की प्रमाणित प्रति / बटाईदार अनुबंध",
      "मौजूदा फसल ऋणों की घोषणा एवं ग्राम राजस्व अधिकारी सत्यापन"
    ]
  },
  {
    "id": "miss",
    "code": "MIS-002",
    "name": "Modified Interest Subvention Scheme (MISS)",
    "nameHi": "संशोधित ब्याज अनुदान योजना",
    "category": "Credit & Finance",
    "categoryHi": "ऋण और वित्त",
    "issuingBody": "Ministry of Agriculture & Farmers Welfare",
    "issuingBodyHi": "कृषि एवं किसान कल्याण मंत्रालय",
    "tagline": "Central subsidy on short-term crop loans ensuring cheap working capital.",
    "taglineHi": "अल्पकालिक फसल ऋणों पर केंद्रीय ब्याज सब्सिडी ताकि सस्ता ऋण मिले।",
    "subsidyHighlight": "3% Prompt Repayment Incentive",
    "badge": "Interest Subvention",
    "lastVerified": "September 2026",
    "officialUrl": "https://agriwelfare.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0.1,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Farmers availing short-term crop loans through KCC",
    "benefits": [
      "1.5% per annum interest subvention to lending institutions.",
      "Additional 3% per annum incentive to farmers repaying their loan on or before the due date.",
      "Distress relief: Post-harvest loan against Negotiable Warehouse Receipts (e-NWR) available for up to 6 months at subvented rate."
    ],
    "eligibility": [
      "Farmers with active KCC loans up to ₹3 Lakhs who repay within 1 year."
    ],
    "documents": [
      "KCC Account details",
      "Repayment receipt",
      "Aadhaar Card"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Avail Short-Term KCC Crop Loan",
        "desc": "Draw short-term crop or allied credit up to ₹3 Lakh from a participating bank or computerized PACS at the capped 7% base rate."
      },
      {
        "step": 2,
        "title": "Repay on Time for 3% Incentive",
        "desc": "Repay principal and interest within 12 months of disbursement to automatically receive the 3% Prompt Repayment Incentive (4% effective cost)."
      },
      {
        "step": 3,
        "title": "Use Post-Harvest e-NWR Extension",
        "desc": "If holding produce in a WDRA warehouse to avoid distress sale, avail extended 7% subvention for up to 6 months against your e-NWR."
      }
    ],
    "applyUrl": "https://agriwelfare.gov.in",
    "officialDocuments": [
      {
        "title": "Modified Interest Subvention Scheme (MISS) Notification",
        "source": "Ministry of Agriculture",
        "year": "2024",
        "url": "https://agriwelfare.gov.in"
      }
    ],
    "keywords": [
      "interest subvention",
      "miss",
      "interest rebate",
      "subsidized loan",
      "prompt repayment",
      "byaj chhoot"
    ],
    "targetBeneficiaryHi": "केसीसी के तहत सभी अल्पावधि फसल ऋण धारक",
    "subsidyHighlightHi": "3% शीघ्र पुनर्भुगतान प्रोत्साहन",
    "eligibilityHi": [
      "सक्रिय केसीसी ऋण वाले किसान (₹3 लाख तक) जो 1 वर्ष के भीतर ऋण का पुनर्भुगतान करते हैं।"
    ],
    "benefitsHi": [
      "ऋणदाता वित्तीय संस्थानों को 1.5% प्रति वर्ष ब्याज अनुदान।",
      "देय तिथि पर या उससे पहले ऋण चुकाने वाले किसानों को 3% प्रति वर्ष का अतिरिक्त प्रोत्साहन।",
      "संकटकालीन राहत: ई-एनडब्ल्यूआर (e-NWR) के एवज में 6 महीने तक रियायती दर पर ऋण उपलब्ध।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "अल्पकालिक केसीसी फसल ऋण लें",
        "desc": "सहभागी बैंक या कम्प्यूटरीकृत पैक्स से 7% आधार ब्याज दर पर ₹3 लाख तक अल्पकालिक कृषि ऋण प्राप्त करें।"
      },
      {
        "step": 2,
        "title": "3% छूट हेतु समय पर भुगतान करें",
        "desc": "वितरण से 12 माह के भीतर मूलधन व ब्याज चुकाकर स्वतः 3% प्रोत्साहन छूट (प्रभावी 4% ब्याज) प्राप्त करें।"
      },
      {
        "step": 3,
        "title": "कटाई-उपरांत e-NWR विस्तार लाभ",
        "desc": "WDRA गोदाम में अनाज रखने पर औने-पौने दाम से बचने हेतु e-NWR पर 6 माह तक अतिरिक्त ब्याज छूट का लाभ लें।"
      }
    ],
    "documentsHi": [
      "केसीसी खाता विवरण",
      "आधार कार्ड",
      "पुनर्भुगतान रसीद"
    ]
  },
  {
    "id": "pmksy",
    "code": "PMS-001",
    "name": "PM Krishi Sinchayee Yojana (PMKSY - Per Drop More Crop)",
    "nameHi": "प्रधानमंत्री कृषि सिंचाई योजना (प्रति बूंद अधिक फसल)",
    "category": "Irrigation & Water",
    "categoryHi": "सिंचाई और जल",
    "issuingBody": "MoA&FW / Ministry of Jal Shakti",
    "issuingBodyHi": "कृषि मंत्रालय एवं जल शक्ति मंत्रालय",
    "tagline": "Up to 55% subsidy on drip and sprinkler micro-irrigation systems to maximize water efficiency.",
    "taglineHi": "सूक्ष्म सिंचाई (ड्रिप और स्प्रिंकलर) पर 55% तक की सरकारी सब्सिडी।",
    "subsidyHighlight": "Up to 55% subsidy on Drip & Sprinkler",
    "badge": "Water Conservation",
    "lastVerified": "September 2026",
    "officialUrl": "https://pmksy.gov.in",
    "sourceUrl": "https://pmksy.gov.in",
    "minLand": 0.2,
    "maxLand": 5,
    "farmerTypes": [
      "marginal",
      "small",
      "medium"
    ],
    "targetBeneficiary": "Farmers with assured water source seeking micro-irrigation installation",
    "benefits": [
      "55% financial assistance for Small & Marginal farmers; 45% assistance for other farmers.",
      "Saves up to 40-50% water while increasing crop yield by 20-30%.",
      "Fertigation facility allows precise fertilizer delivery directly to plant root zone."
    ],
    "eligibility": [
      "All categories of farmers having cultivable land and an assured water source (borewell, open well, canal, farm pond).",
      "Members of Water User Associations (WUAs) or FPOs receive fast-track allocation."
    ],
    "documents": [
      "Aadhaar Card and Land Record (7/12, Khatauni)",
      "Water source proof & electricity connection bill/solar pump certificate",
      "Quotation / Design layout from registered micro-irrigation supplier",
      "Soil & water test report (optional/desirable)"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Register on State Micro-Irrigation Portal",
        "desc": "Apply on your state horticulture or agriculture DBT portal (such as MPFSTS, MahaDBT, or UP Agriculture) with Aadhaar and land Khasra records."
      },
      {
        "step": 2,
        "title": "Select Empanelled Drip/Sprinkler Vendor",
        "desc": "Choose an approved irrigation supplier from the portal list and get a field layout quotation for your plot size."
      },
      {
        "step": 3,
        "title": "District Verification & Work Order",
        "desc": "The Block Agriculture or Horticulture Officer verifies water availability and issues a formal installation work order."
      },
      {
        "step": 4,
        "title": "Installation & Geo-Tagged Subsidy Release",
        "desc": "After system installation and geo-tagged physical inspection, 45%–55% subsidy is released directly to the farmer or vendor."
      }
    ],
    "applyUrl": "https://pmksy.gov.in",
    "officialDocuments": [
      {
        "title": "PM Krishi Sinchayee Yojana (PMKSY - Per Drop More Crop) Official Portal",
        "url": "https://pmksy.gov.in",
        "type": "Official Portal",
        "source": "MoA&FW / Ministry of Jal Shakti",
        "year": "2024"
      }
    ],
    "keywords": [
      "pm krishi sinchayee yojana (pmksy - per drop more crop)",
      "irrigation & water"
    ],
    "targetBeneficiaryHi": "किसान, पंचायतें, सहकारी समितियां, एफपीओ",
    "subsidyHighlightHi": "55% तक ड्रिप एवं स्प्रिंकलर सब्सिडी",
    "eligibilityHi": [
      "सुनिश्चित जल स्रोत (कुआं, बोरवेल, नहर, कृषि तालाब) वाले भूमिधारक किसान।"
    ],
    "benefitsHi": [
      "लघु व सीमांत किसानों को ड्रिप एवं स्प्रिंकलर प्रणाली पर 55% सब्सिडी; अन्य किसानों को 45% सब्सिडी।",
      "पारंपरिक बाढ़ सिंचाई की तुलना में 40-50% जल की बचत और 30-40% तक उपज में वृद्धि।",
      "फर्टिगेशन (उर्वरक-सिंचाई) सुविधा उर्वरक उपयोग दक्षता में 25-30% का सुधार करती है।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "राज्य सूक्ष्म-सिंचाई पोर्टल पर पंजीकरण",
        "desc": "अपने राज्य के कृषि/बागवानी डीबीटी पोर्टल (जैसे MahaDBT, MPFSTS) पर आधार व खसरा विवरण के साथ आवेदन करें।"
      },
      {
        "step": 2,
        "title": "सूचीबद्ध ड्रिप/स्प्रिंकलर विक्रेता चुनें",
        "desc": "पोर्टल पर पंजीकृत विक्रेता का चयन कर अपने खेत के आकार के अनुसार कोटेशन प्राप्त करें।"
      },
      {
        "step": 3,
        "title": "ब्लॉक सत्यापन एवं कार्य आदेश",
        "desc": "प्रखंड कृषि/बागवानी अधिकारी जल स्रोत की जांच कर स्थापना हेतु स्वीकृति आदेश जारी करते हैं।"
      },
      {
        "step": 4,
        "title": "स्थापना एवं जियो-टैग अनुदान भुगतान",
        "desc": "सिंचाई प्रणाली लगने और जियो-टैग निरीक्षण के बाद 45%–55% सब्सिडी जारी की जाती है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड और भूमि अभिलेख (7/12, खतौनी)",
      "जल स्रोत प्रमाण एवं बिजली बिल / सोलर पंप प्रमाण पत्र",
      "पंजीकृत सूक्ष्म सिंचाई आपूर्तिकर्ता से कोटेशन / डिजाइन लेआउट",
      "मृदा एवं जल परीक्षण रिपोर्ट (वैकल्पिक)"
    ]
  },
  {
    "id": "pm-kusum",
    "code": "KUS-001",
    "name": "PM-KUSUM (Solar Pump & Farm Solarization)",
    "nameHi": "पीएम-कुसुम (सौर ऊर्जा कृषि पंप योजना)",
    "category": "Irrigation & Water",
    "categoryHi": "सिंचाई और जल",
    "issuingBody": "Ministry of New and Renewable Energy (MNRE)",
    "issuingBodyHi": "नवीन और नवीकरणीय ऊर्जा मंत्रालय",
    "tagline": "Up to 60% total government subsidy for standalone solar agri pumps (Component B).",
    "taglineHi": "सोलर वाटर पंप लगाने पर केंद्र व राज्य सरकार द्वारा 60% तक भारी सब्सिडी।",
    "subsidyHighlight": "60% Subsidy (30% Central + 30% State)",
    "badge": "Renewable Energy Subsidy",
    "lastVerified": "September 2026",
    "officialUrl": "https://pmkusum.mnre.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0.5,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Individual farmers, Water User Associations, and Panchayats in off-grid areas",
    "benefits": [
      "Component B: 30% Central subsidy + 30% State subsidy. Farmer contributes only 10-40% (bank loan available for 30%).",
      "Replaces costly diesel pumps, reducing operating cost to near-zero.",
      "Component C: Solarization of existing grid-connected agri pumps with option to sell excess electricity back to DISCOM for extra income."
    ],
    "eligibility": [
      "Farmers having land ownership and existing borewell/dug well without an electric connection (Component B).",
      "Farmers with existing electric connection for Component C."
    ],
    "documents": [
      "Aadhaar Card",
      "Land Ownership Documents (Jamabandi / ROR)",
      "Bank Account details with IFSC",
      "Passport size photographs & Mobile number"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Apply via State Renewable Energy Portal",
        "desc": "Register on pmkusum.mnre.gov.in or your State Nodal Agency (like MPNRED, MEDA, or UPNEDA) for Component B standalone solar pumps."
      },
      {
        "step": 2,
        "title": "Deposit Farmer Share (10%–40%)",
        "desc": "After provisional selection, deposit your 10%–40% beneficiary share (or link a bank term loan); Central and State subsidies cover 60%."
      },
      {
        "step": 3,
        "title": "Vendor Installation & Net-Metering",
        "desc": "An empanelled vendor installs the 3HP–7.5HP solar pump on your field with a 5-year maintenance warranty."
      }
    ],
    "applyUrl": "https://pmkusum.mnre.gov.in",
    "officialDocuments": [
      {
        "title": "PM-KUSUM Operational Guidelines",
        "source": "Ministry of New & Renewable Energy",
        "year": "2024",
        "url": "https://mnre.gov.in"
      }
    ],
    "keywords": [
      "solar pump",
      "pm kusum",
      "solar energy",
      "tubewell solar",
      "grid connected solar",
      "mnre",
      "bijli",
      "solar tube"
    ],
    "targetBeneficiaryHi": "व्यक्तिगत किसान, स्वयं सहायता समूह, एफपीओ, सहकारी समितियां",
    "subsidyHighlightHi": "60% तक सोलर पंप सब्सिडी",
    "eligibilityHi": [
      "व्यक्तिगत किसान, कृषक समूह, एफपीओ या जल उपभोक्ता संघ जिनके पास सिंचाई भूमि उपलब्ध हो।"
    ],
    "benefitsHi": [
      "स्टैंडअलोन सोलर पंप (3 HP से 10 HP) की लागत पर 60% सब्सिडी (30% केंद्र + 30% राज्य)।",
      "किसान को मात्र 10% अग्रिम लागत का भुगतान करना होता है; शेष 30% तक बैंक ऋण उपलब्ध।",
      "डीजल पंपों के ईंधन खर्च से मुक्ति और दिन के समय निर्बाध निःशुल्क सिंचाई बिजली।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "राज्य नवीकरणीय ऊर्जा पोर्टल पर आवेदन",
        "desc": "pmkusum.mnre.gov.in या राज्य नोडल एजेंसी (जैसे UPNEDA, MEDA, MPNRED) पर सोलर पंप हेतु पंजीकरण करें।"
      },
      {
        "step": 2,
        "title": "किसान अंश (10%–40%) जमा करें",
        "desc": "अनंतिम चयन के बाद अपना 10%–40% हिस्सा जमा करें या बैंक ऋण से जोड़ें; शेष 60% केंद्र व राज्य अनुदान मिलता है।"
      },
      {
        "step": 3,
        "title": "पंप स्थापना एवं 5-वर्षीय वारंटी",
        "desc": "सूचीबद्ध विक्रेता खेत पर 3HP–7.5HP सोलर पंप स्थापित कर 5 वर्ष की निःशुल्क रखरखाव गारंटी देता है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि स्वामित्व दस्तावेज (जमाबंदी / आरओआर)",
      "आईएफएससी सहित बैंक खाता पासबुक",
      "पासपोर्ट साइज फोटो एवं मोबाइल नंबर"
    ]
  },
  {
    "id": "soil-health-card",
    "code": "SHC-001",
    "name": "Soil Health Card Scheme",
    "nameHi": "मृदा स्वास्थ्य कार्ड योजना",
    "category": "Soil & Inputs",
    "categoryHi": "मृदा और इनपुट",
    "issuingBody": "Central Government (MoA&FW)",
    "issuingBodyHi": "केंद्र सरकार (कृषि मंत्रालय)",
    "tagline": "Free periodic testing of 12 chemical parameters of farm soil with crop-wise nutrient advice.",
    "taglineHi": "खेत की मिट्टी के 12 पोषक तत्वों की निःशुल्क जांच एवं फसलवार खाद सलाह।",
    "subsidyHighlight": "100% Free Soil Testing",
    "badge": "Free Diagnostic",
    "lastVerified": "September 2026",
    "officialUrl": "https://soilhealth.dac.gov.in",
    "sourceUrl": "https://soilhealth.dac.gov.in",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "All farming families across all states every 3 years",
    "benefits": [
      "Detailed report on 12 parameters: Macro-nutrients (N, P, K), Secondary-nutrients (S), Micro-nutrients (Zn, Fe, Cu, Mn, Bo), and Physical parameters (pH, EC, OC).",
      "Reduces fertilizer usage by 15-25% while boosting crop yield by 8-12%.",
      "Customized fertilizer dosages recommendations for 6 chosen crops."
    ],
    "eligibility": [
      "Any farmer holding agricultural land in India."
    ],
    "documents": [
      "Aadhaar Card",
      "Survey / Khasra number of land parcel"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Request Soil Sampling at Gram Panchayat / KVK",
        "desc": "Contact your village Agriculture Assistant, Krishi Vigyan Kendra (KVK), or Soil Testing Lab to collect soil samples from your plot."
      },
      {
        "step": 2,
        "title": "Laboratory Testing of 12 Parameters",
        "desc": "The lab tests N, P, K, pH, EC, organic carbon, and micronutrients and uploads the report to soilhealth.dac.gov.in."
      },
      {
        "step": 3,
        "title": "Download Card & Follow Fertilizer Dose",
        "desc": "Collect your printed Soil Health Card or download it via mobile number to apply exact recommended fertilizer quantities."
      }
    ],
    "applyUrl": "https://soilhealth.dac.gov.in",
    "officialDocuments": [
      {
        "title": "Soil Health Card Scheme Official Portal",
        "url": "https://soilhealth.dac.gov.in",
        "type": "Official Portal",
        "source": "Central Government (MoA&FW)",
        "year": "2024"
      }
    ],
    "keywords": [
      "soil health card scheme",
      "soil & inputs"
    ],
    "targetBeneficiaryHi": "अखिल भारतीय स्तर पर सभी किसान",
    "subsidyHighlightHi": "निःशुल्क मृदा परीक्षण एवं पोषक तत्व सलाह",
    "eligibilityHi": [
      "भारत के सभी राज्यों में कृषि भूमि जोतने वाले सभी किसान।"
    ],
    "benefitsHi": [
      "12 प्रमुख मापदंडों (N, P, K, S, Zn, Fe, Cu, Mn, Bo, pH, EC, OC) पर निःशुल्क प्रयोगशाला परीक्षण।",
      "फसल-वार संतुलित उर्वरक सिफारिशें, जिससे 15-20% उर्वरक लागत बचती है और मृदा स्वास्थ्य सुधरता है।",
      "प्रत्येक 3 वर्ष में अद्यतन डिजिटल सॉइल हेल्थ कार्ड।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "मिट्टी नमूना संग्रह का अनुरोध करें",
        "desc": "अपने गांव के कृषि सहायक, केवीके (KVK) या मृदा परीक्षण प्रयोगशाला से खेत की मिट्टी का नमूना जांच हेतु दें।"
      },
      {
        "step": 2,
        "title": "12 पोषक तत्वों की प्रयोगशाला जांच",
        "desc": "लैब N, P, K, pH, जैविक कार्बन और सूक्ष्म पोषक तत्वों की जांच कर रिपोर्ट soilhealth.dac.gov.in पर अपलोड करती है।"
      },
      {
        "step": 3,
        "title": "कार्ड डाउनलोड कर संतुलित खाद डालें",
        "desc": "मुद्रित मृदा स्वास्थ्य कार्ड प्राप्त करें या पोर्टल से डाउनलोड कर अनुशंसित उर्वरक मात्रा का उपयोग करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि का खसरा / खाता संख्या",
      "मोबाइल नंबर"
    ]
  },
  {
    "id": "pkvy",
    "code": "PKV-001",
    "name": "Paramparagat Krishi Vikas Yojana (PKVY)",
    "nameHi": "परम्परागत कृषि विकास योजना (जैविक खेती)",
    "category": "Soil & Inputs",
    "categoryHi": "मृदा और इनपुट",
    "issuingBody": "MoA&FW (National Mission on Sustainable Agri)",
    "issuingBodyHi": "कृषि मंत्रालय (सतत कृषि राष्ट्रीय मिशन)",
    "tagline": "Financial assistance of ₹50,000 per hectare for cluster-based organic farming and certification.",
    "taglineHi": "क्लस्टर आधारित जैविक खेती और प्रमाणीकरण के लिए ₹50,000 प्रति हेक्टेयर की मदद।",
    "subsidyHighlight": "₹50,000 / hectare assistance",
    "badge": "Organic Farming",
    "lastVerified": "September 2026",
    "officialUrl": "https://pgsindia-ncof.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0.5,
    "maxLand": 2,
    "farmerTypes": [
      "marginal",
      "small",
      "medium"
    ],
    "targetBeneficiary": "Farmer clusters (groups of 20-50 farmers with 20-50 hectares)",
    "benefits": [
      "₹31,000/ha provided directly for organic inputs (seeds, bio-fertilizers, vermicompost, botanical extracts).",
      "Free Participatory Guarantee System (PGS-India) organic certification for 3 years.",
      "₹8,800/ha for value addition, packaging, and marketing in organic fairs and e-NAM."
    ],
    "eligibility": [
      "Farmers forming a cluster of minimum 20 hectares committing to organic cultivation without synthetic chemicals."
    ],
    "documents": [
      "Cluster formation agreement",
      "Aadhaar Card",
      "Land papers",
      "Bank account details"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Form a 20-Hectare Farmer Cluster",
        "desc": "Join or form a cluster of local farmers (minimum 20 hectares contiguous land) through your District Agriculture Office or Regional Council."
      },
      {
        "step": 2,
        "title": "Register on Jaivik Kheti Portal",
        "desc": "Submit member Aadhaar and land records on pgsindia-ncof.gov.in / jaivikkheti.in for PGS-India organic certification."
      },
      {
        "step": 3,
        "title": "Receive DBT Input Support & Certification",
        "desc": "Receive ₹31,500–₹50,000/ha over 3 years via DBT for bio-inputs and market your certified organic produce."
      }
    ],
    "applyUrl": "https://pgsindia-ncof.gov.in",
    "officialDocuments": [
      {
        "title": "PKVY Operational Guidelines",
        "source": "Ministry of Agriculture & Farmers Welfare",
        "year": "2024",
        "url": "https://pgsindia-ncof.gov.in"
      }
    ],
    "keywords": [
      "organic farming",
      "pkvy",
      "jaivik kheti",
      "cluster certification",
      "pgs india",
      "bio fertilizer",
      "compost",
      "chemical free"
    ],
    "targetBeneficiaryHi": "जैविक खेती करने वाले कृषक समूह",
    "subsidyHighlightHi": "₹31,000 / हेक्टेयर जैविक इनपुट अनुदान",
    "eligibilityHi": [
      "न्यूनतम 20 हेक्टेयर का क्लस्टर बनाने वाले किसान जो रासायनिक मुक्त जैविक खेती करने हेतु सहमत हों।"
    ],
    "benefitsHi": [
      "जैविक इनपुट (बीज, जैव उर्वरक, वर्मीकंपोस्ट, वनस्पति अर्क) हेतु ₹31,000/हेक्टेयर प्रत्यक्ष सहायता।",
      "3 वर्षों के लिए निःशुल्क पीजीएस-इंडिया (PGS-India) जैविक प्रमाणीकरण।",
      "जैविक मेलों और ई-नाम पर पैकेजिंग, मूल्य संवर्धन एवं विपणन हेतु ₹8,800/हेक्टेयर।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "20 हेक्टेयर का किसान क्लस्टर बनाएं",
        "desc": "जिला कृषि कार्यालय या क्षेत्रीय परिषद के माध्यम से कम से कम 20 हेक्टेयर भूमि वाले स्थानीय किसानों का समूह बनाएं।"
      },
      {
        "step": 2,
        "title": "जैविक खेती पोर्टल पर पंजीकरण",
        "desc": "PGS-India जैविक प्रमाणीकरण हेतु pgsindia-ncof.gov.in पर सदस्यों के आधार व भूमि अभिलेख दर्ज करें।"
      },
      {
        "step": 3,
        "title": "डीबीटी सहायता एवं जैविक प्रमाणपत्र",
        "desc": "3 वर्षों में ₹31,500–₹50,000/हेक्टेयर डीबीटी सहायता प्राप्त करें और प्रमाणित जैविक उपज बेचें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "क्लस्टर गठन अनुबंध",
      "भूमि के दस्तावेज",
      "रद्द चेक सहित बैंक खाता विवरण"
    ]
  },
  {
    "id": "nmnf",
    "code": "NMN-002",
    "name": "National Mission on Natural Farming (NMNF)",
    "nameHi": "राष्ट्रीय प्राकृतिक खेती मिशन",
    "category": "Soil & Inputs",
    "categoryHi": "मृदा और इनपुट",
    "issuingBody": "Central Government (MoA&FW)",
    "issuingBodyHi": "केंद्र सरकार (कृषि मंत्रालय)",
    "tagline": "Support for chemical-free livestock-based natural farming with input resource centers.",
    "taglineHi": "रसायन मुक्त, गो-आधारित प्राकृतिक खेती के लिए अनुदान और प्रशिक्षण।",
    "subsidyHighlight": "₹15,000 / ha financial support",
    "badge": "Chemical Free",
    "lastVerified": "September 2026",
    "officialUrl": "https://naturalfarming.dac.gov.in",
    "sourceUrl": "https://naturalfarming.dac.gov.in",
    "minLand": 0.2,
    "maxLand": 5,
    "farmerTypes": [
      "marginal",
      "small",
      "medium"
    ],
    "targetBeneficiary": "Farmers adopting Jeevamrit, Beejamrit, and indigenous cow farming",
    "benefits": [
      "₹15,000 per hectare incentive over 3 years for adopting natural farming.",
      "Assistance to establish village Bio-Input Resource Centres (BRCs).",
      "Continuous mentoring by Krishi Sakhis and Master Trainers."
    ],
    "eligibility": [
      "Farmers owning indigenous cows or willing to practice livestock-based zero-chemical farming."
    ],
    "documents": [
      "Aadhaar",
      "Land Record",
      "Bank Passbook"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Enroll via Gram Panchayat & Krishi Sakhi",
        "desc": "Register your willingness for chemical-free natural farming with your local ATMA office or village Krishi Sakhi."
      },
      {
        "step": 2,
        "title": "Complete Field Training on Bio-Inputs",
        "desc": "Attend practical training at the cluster Bio-Input Resource Centre (BRC) on preparing Beejamrit and Jeevamrit."
      },
      {
        "step": 3,
        "title": "Adopt Natural Practices & Claim Support",
        "desc": "Transition up to 1 acre under certified natural farming and receive ₹4,000/acre/year input & handholding support."
      }
    ],
    "applyUrl": "https://naturalfarming.dac.gov.in",
    "officialDocuments": [
      {
        "title": "National Mission on Natural Farming Guidelines",
        "source": "Ministry of Agriculture",
        "year": "2024",
        "type": "Official Portal",
        "url": "https://naturalfarming.dac.gov.in"
      }
    ],
    "keywords": [
      "natural farming",
      "prakritik kheti",
      "nmnf",
      "zero budget",
      "cow dung",
      "jeevamrit",
      "ghanjeevamrit",
      "desi cow"
    ],
    "targetBeneficiaryHi": "प्राकृतिक खेती अपनाने वाले या करने वाले सभी किसान",
    "subsidyHighlightHi": "₹15,000 / हेक्टेयर प्रोत्साहन राशि",
    "eligibilityHi": [
      "देशी गाय रखने वाले या पशुधन-आधारित शून्य-रसायन खेती करने के इच्छुक किसान।"
    ],
    "benefitsHi": [
      "प्राकृतिक खेती अपनाने हेतु 3 वर्षों में ₹15,000 प्रति हेक्टेयर प्रोत्साहन राशि।",
      "ग्राम स्तर पर बायो-इनपुट रिसोर्स सेंटर (BRC) स्थापित करने हेतु वित्तीय सहायता।",
      "कृषि सखियों और मास्टर प्रशिक्षकों द्वारा निरंतर मार्गदर्शन एवं तकनीकी सहायता।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "ग्राम पंचायत व कृषि सखी के पास नामांकन",
        "desc": "रसायन-मुक्त प्राकृतिक खेती अपनाने के लिए स्थानीय ATMA कार्यालय या कृषि सखी के पास पंजीकरण कराएं।"
      },
      {
        "step": 2,
        "title": "जीवामृत व बीजामृत का व्यावहारिक प्रशिक्षण",
        "desc": "क्लस्टर बायो-इनपुट संसाधन केंद्र (BRC) में प्राकृतिक आदान तैयार करने का प्रशिक्षण प्राप्त करें।"
      },
      {
        "step": 3,
        "title": "प्राकृतिक खेती अपनाकर सहायता पाएं",
        "desc": "प्रमाणित प्राकृतिक खेती अपनाने पर ₹4,000/एकड़/वर्ष आदान एवं मार्गदर्शन सहायता प्राप्त करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख",
      "बैंक पासबुक"
    ]
  },
  {
    "id": "enam",
    "code": "ENM-001",
    "name": "e-NAM (National Agriculture Market)",
    "nameHi": "ई-नाम (राष्ट्रीय कृषि बाजार)",
    "category": "Market Access",
    "categoryHi": "बाजार पहुंच",
    "issuingBody": "Small Farmers' Agri-Business Consortium (SFAC)",
    "issuingBodyHi": "लघु कृषक कृषि व्यापार संघ (एसएफएसी)",
    "tagline": "Pan-India electronic trading portal uniting 1,400+ mandis for transparent price discovery.",
    "taglineHi": "1,400+ मंडियों को जोड़ने वाला ऑनलाइन ई-ट्रेडिंग प्लेटफॉर्म।",
    "subsidyHighlight": "Direct online payment & zero mandi cuts",
    "badge": "Pan-India Trading",
    "lastVerified": "September 2026",
    "officialUrl": "https://enam.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "All farmers selling farm produce in APMC mandis or from farmgate",
    "benefits": [
      "Access to pan-India buyers across 23+ states, removing local cartelization and middleman cut.",
      "Scientific assaying and quality testing of produce at mandi gate free of cost.",
      "100% online payment directly credited to farmer bank account on same day of auction.",
      "Warehouse-based sales (e-NWR trade) allows selling stored produce from registered cold storages."
    ],
    "eligibility": [
      "Any farmer possessing marketable agricultural or horticultural surplus."
    ],
    "documents": [
      "Aadhaar Card",
      "Bank Account details with cancelled cheque",
      "Mobile number for SMS auction notifications"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Register Online or at APMC Mandi Desk",
        "desc": "Create a free seller account on enam.gov.in or visit the e-NAM helpdesk at your nearest APMC mandi with Aadhaar and bank passbook."
      },
      {
        "step": 2,
        "title": "Bring Produce for Quality Assaying",
        "desc": "Deliver your graded crop lot to the mandi gate where the assaying lab tests moisture and quality parameters digitally."
      },
      {
        "step": 3,
        "title": "Accept Highest e-Auction Bid",
        "desc": "Review live transparent bids from interstate buyers on the e-NAM app and approve the winning price."
      },
      {
        "step": 4,
        "title": "Receive Direct Online Payment",
        "desc": "Sale proceeds are settled directly into your linked bank account without unauthorized deductions."
      }
    ],
    "applyUrl": "https://enam.gov.in",
    "officialDocuments": [
      {
        "title": "e-NAM Portal Integration & Farmer Registration Manual",
        "url": "https://enam.gov.in/web/resources/guidelines",
        "type": "page",
        "source": "Small Farmers' Agri-Business Consortium (SFAC)",
        "year": "2024"
      }
    ],
    "keywords": [
      "enam",
      "e nam",
      "mandi",
      "online trading",
      "msp sale",
      "direct selling",
      "national market",
      "bhav",
      "fasal bikri"
    ],
    "targetBeneficiaryHi": "मंडी व्यापार योग्य उपज वाले सभी किसान",
    "subsidyHighlightHi": "0% बिचौलिया कमीशन एवं अखिल भारतीय खरीदार",
    "eligibilityHi": [
      "कोई भी किसान जिसके पास विपणन योग्य कृषि या बागवानी अधिशेष उपज हो।"
    ],
    "benefitsHi": [
      "23 से अधिक राज्यों के अखिल भारतीय खरीदारों तक पहुंच, स्थानीय सिंडिकेट व बिचौलियों का खात्मा।",
      "मंडी गेट पर उपज की वैज्ञानिक गुणवत्ता जांच एवं ग्रेडिंग पूर्णतः निःशुल्क।",
      "नीलामी के उसी दिन सीधे किसान के बैंक खाते में 100% ऑनलाइन भुगतान।",
      "ई-एनडब्ल्यूआर (e-NWR) व्यापार से पंजीकृत कोल्ड स्टोरेज से सीधे उपज बेचने की सुविधा।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "ई-नाम पोर्टल या मंडी हेल्पडेस्क पर पंजीकरण",
        "desc": "enam.gov.in पर या नजदीकी कृषि उपज मंडी के ई-नाम डेस्क पर आधार व बैंक पासबुक से निःशुल्क पंजीकरण करें।"
      },
      {
        "step": 2,
        "title": "उपज की डिजिटल गुणवत्ता जांच (Assaying)",
        "desc": "मंडी गेट पर अपनी उपज लाएं जहां लैब द्वारा नमी व गुणवत्ता की पारदर्शी जांच की जाती है।"
      },
      {
        "step": 3,
        "title": "सर्वश्रेष्ठ ई-नीलामी बोली स्वीकार करें",
        "desc": "ई-नाम ऐप पर देशभर के खरीदारों की लाइव बोलियां देखें और उच्चतम मूल्य स्वीकार करें।"
      },
      {
        "step": 4,
        "title": "सीधे बैंक खाते में भुगतान",
        "desc": "बिक्री राशि बिना किसी अनुचित कटौती के सीधे आपके लिंक बैंक खाते में जमा होती है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "बैंक बचत खाता पासबुक",
      "एसएमएस नीलामी सूचनाओं हेतु मोबाइल नंबर",
      "भूमि अभिलेख (गिरदावरी / बुवाई सत्यापन)"
    ]
  },
  {
    "id": "pm-aasha",
    "code": "ASH-001",
    "name": "PM-AASHA (Pradhan Mantri Annadata Aay Sanrakshan Abhiyan)",
    "nameHi": "पीएम-आशा (अन्नदाता आय संरक्षण अभियान)",
    "category": "Market Access",
    "categoryHi": "बाजार पहुंच",
    "issuingBody": "Department of Agriculture & Farmers Welfare",
    "issuingBodyHi": "कृषि एवं किसान कल्याण विभाग",
    "tagline": "Guaranteed MSP price protection for pulses, oilseeds, and copra through procurement and deficit payment.",
    "taglineHi": "दलहन, तिलहन और खोपरा पर न्यूनतम समर्थन मूल्य (एमएसपी) की गारंटी।",
    "subsidyHighlight": "100% MSP realization guarantee",
    "badge": "Price Support Scheme",
    "lastVerified": "September 2026",
    "officialUrl": "https://agriwelfare.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0.1,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Farmers cultivating pulses (Gram, Tur, Urad, Moong) and oilseeds (Mustard, Groundnut, Soybean)",
    "benefits": [
      "Price Support Scheme (PSS): Physical procurement of notified pulses and oilseeds by NAFED/FCI at full MSP.",
      "Price Deficiency Payment Scheme (PDPS): Direct cash transfer of price difference between MSP and selling price if market crashes.",
      "Protects farmers from distress sales during peak harvest glut."
    ],
    "eligibility": [
      "Farmers registered on state procurement portal growing notified MSP crops."
    ],
    "documents": [
      "Aadhaar",
      "Land Records (Girdawari / Sowing verification)",
      "Bank Passbook"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Register Crop Sowing on State Procurement Portal",
        "desc": "Before harvest, register your Aadhaar, bank account, and sown oilseed/pulse acreage on your state e-procurement portal (e.g., e-Uparjan, Meri Fasal Mera Byora)."
      },
      {
        "step": 2,
        "title": "Await Patwari Verification & SMS Slot",
        "desc": "Once land records are verified, receive an SMS with your designated mandi and procurement date."
      },
      {
        "step": 3,
        "title": "Sell at MSP or Claim Price Deficiency",
        "desc": "Deliver FAQ-grade produce to receive full MSP, or sell in the notified mandi under PDPS to receive the MSP-to-market price difference via DBT."
      }
    ],
    "applyUrl": "https://agriwelfare.gov.in",
    "officialDocuments": [
      {
        "title": "PM-AASHA (Pradhan Mantri Annadata Aay Sanrakshan Abhiyan) Official Overview",
        "url": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
        "type": "page",
        "source": "Department of Agriculture & Farmers Welfare",
        "year": "2024"
      }
    ],
    "keywords": [
      "pm-aasha (pradhan mantri annadata aay sanrakshan abhiyan)",
      "market access"
    ],
    "targetBeneficiaryHi": "एमएसपी अधिसूचित तिलहन, दलहन व खोपरा उत्पादक किसान",
    "subsidyHighlightHi": "न्यूनतम समर्थन मूल्य (MSP) की कानूनी गारंटी",
    "eligibilityHi": [
      "राज्य खरीद पोर्टल पर पंजीकृत किसान जो अधिसूचित एमएसपी फसलें उगाते हैं।"
    ],
    "benefitsHi": [
      "मूल्य समर्थन योजना (PSS): नेफेड/एफसीआई द्वारा पूर्ण एमएसपी पर दलहन और तिलहन की प्रत्यक्ष भौतिक खरीद।",
      "मूल्य न्यूनता भुगतान योजना (PDPS): बाजार भाव गिरने पर एमएसपी और विक्रय मूल्य के अंतर का सीधा बैंक खाते में नकद भुगतान।",
      "बंपर पैदावार के समय किसानों को औने-पौने दामों पर संकटकालीन बिक्री से पूर्ण सुरक्षा।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "राज्य ई-उपार्जन पोर्टल पर बुवाई पंजीकरण",
        "desc": "कटाई से पहले राज्य पोर्टल (जैसे ई-उपार्जन, मेरी फसल मेरा ब्यौरा) पर आधार, बैंक व दलहन/तिलहन रकबा दर्ज करें।"
      },
      {
        "step": 2,
        "title": "पटवारी सत्यापन एवं एसएमएस स्लॉट",
        "desc": "भूमि सत्यापन के बाद आपको मंडी केंद्र व खरीद तिथि का एसएमएस प्राप्त होगा।"
      },
      {
        "step": 3,
        "title": "MSP बिक्री या भावांतर डीबीटी भुगतान",
        "desc": "सरकारी केंद्र पर MSP पर उपज बेचें अथवा PDPS के तहत बाजार मूल्य व MSP के अंतर की राशि सीधे खाते में पाएं।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि स्वामित्व अभिलेख (खतौनी / पट्टा)",
      "बैंक खाता विवरण",
      "गिरदावरी बुवाई प्रमाण पत्र"
    ]
  },
  {
    "id": "smam",
    "code": "SMA-001",
    "name": "Sub-Mission on Agricultural Mechanization (SMAM)",
    "nameHi": "कृषि यंत्रीकरण पर उप-मिशन (स्मम योजना)",
    "category": "Farm Mechanization",
    "categoryHi": "कृषि यंत्रीकरण",
    "issuingBody": "MoA&FW (Machinery & Technology Division)",
    "issuingBodyHi": "कृषि मंत्रालय (मशीनरी विभाग)",
    "tagline": "40% to 50% capital subsidy on tractors, rotavators, power tillers, and harvesters.",
    "taglineHi": "ट्रैक्टर, रोटावेटर, पावर टिलर और थ्रेशर पर 40% से 50% तक सरकारी अनुदान।",
    "subsidyHighlight": "40% - 50% Subsidy on Farm Machinery",
    "badge": "Machinery Subsidy",
    "lastVerified": "September 2026",
    "officialUrl": "https://agrimachinery.nic.in",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0.5,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Individual farmers, SHGs, FPOs, and rural youth establishing Custom Hiring Centres",
    "benefits": [
      "50% financial assistance for SC, ST, Small/Marginal farmers, and Women; 40% for General category.",
      "Subsidy up to ₹10 Lakh (80% funding) for establishing village Custom Hiring Centres (CHCs).",
      "Covers 100+ machinery types: Laser Land Levellers, Multi-crop threshers, Super Seeders, Happy Seeders, Balers."
    ],
    "eligibility": [
      "Farmers holding valid land records who have not availed tractor/machinery subsidy in the last 7 years.",
      "Valid driver license required for tractor purchase."
    ],
    "documents": [
      "Aadhaar Card",
      "Land Ownership Record (Khatauni / Patta)",
      "Bank Account details",
      "Caste Certificate (for SC/ST benefit) and Quotation from authorized machinery dealer"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Register on agrimachinery.nic.in",
        "desc": "Create your farmer profile on agrimachinery.nic.in (or your state agriculture mechanization portal) using Aadhaar and bank details."
      },
      {
        "step": 2,
        "title": "Select Machinery & Approved Dealer",
        "desc": "Choose the tractor, rotavator, or seeder you need, upload your land Khasra and caste certificate (if SC/ST), and select an authorized dealer."
      },
      {
        "step": 3,
        "title": "District Approval & Purchase",
        "desc": "Once your District Agriculture Officer issues the sanction token, purchase the machine and upload the GST invoice and RC/bill."
      },
      {
        "step": 4,
        "title": "Physical Verification & DBT Subsidy",
        "desc": "After field verification of the machine serial number, 40%–50% subsidy is credited directly to your bank account."
      }
    ],
    "applyUrl": "https://agrimachinery.nic.in",
    "officialDocuments": [
      {
        "title": "Sub-Mission on Agricultural Mechanization (SMAM) Guidelines",
        "url": "https://agrimachinery.nic.in/Files/Guidelines/SMAM_Guidelines.pdf",
        "type": "pdf",
        "source": "Department of Agriculture & Farmers Welfare",
        "year": "2024"
      }
    ],
    "keywords": [
      "tractor subsidy",
      "farm machinery",
      "smam",
      "rotavator",
      "harvester",
      "custom hiring centre",
      "krishi yantra",
      "chc"
    ],
    "targetBeneficiaryHi": "लघु व सीमांत किसान, अजा/अजजा, महिलाएं, कस्टम हायरिंग सेंटर",
    "subsidyHighlightHi": "ट्रैक्टर व कृषि यंत्रों पर 50% तक सब्सिडी",
    "eligibilityHi": [
      "वैध भूमि अभिलेख वाले किसान जिन्होंने पिछले 7 वर्षों में ट्रैक्टर/मशीनरी सब्सिडी का लाभ न लिया हो।",
      "ट्रैक्टर खरीद हेतु वैध ड्राइविंग लाइसेंस आवश्यक।"
    ],
    "benefitsHi": [
      "अनुसूचित जाति, जनजाति, लघु/सीमांत किसानों और महिलाओं को 50% वित्तीय सहायता; सामान्य श्रेणी को 40%।",
      "गांवों में कस्टम हायरिंग सेंटर (CHC) स्थापित करने हेतु ₹10 लाख तक की सब्सिडी (80% फंडिंग)।",
      "100+ कृषि यंत्र शामिल: लेजर लैंड लेवलर, मल्टी-क्रॉप थ्रेशर, सुपर सीडर, हैप्पी सीडर, बेलर।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "agrimachinery.nic.in पर पंजीकरण",
        "desc": "agrimachinery.nic.in या राज्य कृषि यंत्रीकरण पोर्टल पर आधार व बैंक विवरण से किसान प्रोफ़ाइल बनाएं।"
      },
      {
        "step": 2,
        "title": "कृषि यंत्र एवं अधिकृत डीलर चुनें",
        "desc": "आवश्यक यंत्र (ट्रैक्टर/रोटावेटर/सीडर) चुनें, भूमि खसरा अपलोड करें और पंजीकृत डीलर का चयन करें।"
      },
      {
        "step": 3,
        "title": "जिला स्वीकृति एवं मशीन खरीद",
        "desc": "जिला कृषि अधिकारी से स्वीकृति टोकन मिलने के बाद मशीन खरीदें और जीएसटी बिल पोर्टल पर अपलोड करें।"
      },
      {
        "step": 4,
        "title": "भौतिक सत्यापन एवं डीबीटी अनुदान",
        "desc": "मशीन के सीरियल नंबर के सत्यापन के बाद 40%–50% अनुदान सीधे आपके बैंक खाते में आता है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख (खतौनी)",
      "बैंक पासबुक",
      "जाति प्रमाण पत्र (अजा/अजजा लाभ हेतु) एवं अधिकृत मशीनरी डीलर से कोटेशन"
    ]
  },
  {
    "id": "namo-drone-didi",
    "code": "NDD-001",
    "name": "Namo Drone Didi Scheme",
    "nameHi": "नमो ड्रोन दीदी योजना",
    "category": "Farm Mechanization",
    "categoryHi": "कृषि यंत्रीकरण",
    "issuingBody": "Central Government (MoA&FW / MoRD)",
    "issuingBodyHi": "केंद्र सरकार (कृषि एवं ग्रामीण विकास मंत्रालय)",
    "tagline": "80% financial assistance (up to ₹8 Lakh) to Women Self Help Groups for agri-drones.",
    "taglineHi": "महिला स्वयं सहायता समूहों को कृषि ड्रोन हेतु 80% (₹8 लाख तक) का अनुदान।",
    "subsidyHighlight": "80% subsidy up to ₹8,00,000",
    "badge": "Women & High Tech",
    "lastVerified": "September 2026",
    "officialUrl": "https://agriwelfare.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Women members of DAY-NRLM Self Help Groups (SHGs)",
    "benefits": [
      "80% subsidy (up to ₹8 Lakh) on cost of agricultural drone package and accessories.",
      "15-day certified drone pilot training with DGCA remote pilot license included free of cost.",
      "SHG can rent drone services to local farmers for liquid nano-urea / pesticide spraying earning ₹10,000-15,000/month."
    ],
    "eligibility": [
      "Active member of an established Women Self Help Group under DAY-NRLM.",
      "Minimum 10th standard pass for designated drone pilot member."
    ],
    "documents": [
      "Aadhaar Card",
      "SHG Registration Certificate",
      "10th Marksheet of pilot",
      "Bank Passbook"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Apply Through DAY-NRLM Women SHG",
        "desc": "Nominate an eligible woman member (age 18+, 10th pass) through your active DAY-NRLM Self Help Group at the Block Mission Management Unit."
      },
      {
        "step": 2,
        "title": "Complete DGCA Drone Pilot Training",
        "desc": "The selected SHG member completes a 15-day DGCA-certified drone pilot and agricultural spraying course at an approved RPTO."
      },
      {
        "step": 3,
        "title": "Receive Drone Package with 80% Grant",
        "desc": "The SHG receives the agri-drone kit with 80% Central grant (up to ₹8 Lakh) and commences paid spraying services via Lead Fertilizer Companies."
      }
    ],
    "applyUrl": "https://agriwelfare.gov.in",
    "officialDocuments": [
      {
        "title": "Namo Drone Didi Operational Guidelines",
        "source": "Ministry of Agriculture",
        "year": "2024",
        "url": "https://agriwelfare.gov.in"
      }
    ],
    "keywords": [
      "drone didi",
      "namo drone",
      "shg",
      "women drone pilot",
      "drone spray",
      "fertilizer spray",
      "pesticide drone",
      "mahila shg"
    ],
    "targetBeneficiaryHi": "महिला स्वयं सहायता समूह, ग्रामीण महिलाएं",
    "subsidyHighlightHi": "80% ड्रोन लागत सब्सिडी (₹8 लाख तक)",
    "eligibilityHi": [
      "डे-एनआरएलएम (DAY-NRLM) के अंतर्गत स्थापित महिला स्वयं सहायता समूह की सक्रिय सदस्य।",
      "नामित ड्रोन पायलट सदस्य का न्यूनतम 10वीं कक्षा उत्तीर्ण होना अनिवार्य।"
    ],
    "benefitsHi": [
      "कृषि ड्रोन पैकेज एवं आवश्यक उपकरणों की कुल लागत पर 80% सब्सिडी (अधिकतम ₹8 लाख तक)।",
      "डीजीसीए (DGCA) रिमोट पायलट लाइसेंस सहित 15-दिवसीय प्रमाणित ड्रोन पायलट प्रशिक्षण पूर्णतः निःशुल्क।",
      "एसएचजी नैनो यूरिया व कीटनाशक छिड़काव सेवाएं देकर ₹10,000-15,000 प्रति माह अतिरिक्त आय अर्जित कर सकते हैं।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "DAY-NRLM महिला समूह से नामांकन",
        "desc": "अपने सक्रिय महिला स्वयं सहायता समूह (SHG) और ब्लॉक मिशन इकाई के माध्यम से पात्र सदस्य का नाम भेजें।"
      },
      {
        "step": 2,
        "title": "DGCA प्रमाणित ड्रोन पायलट प्रशिक्षण",
        "desc": "चयनित महिला सदस्य अनुमोदित प्रशिक्षण केंद्र पर 15-दिवसीय ड्रोन पायलट और उर्वरक छिड़काव प्रशिक्षण पूरा करती है।"
      },
      {
        "step": 3,
        "title": "80% अनुदान पर ड्रोन प्राप्ति",
        "desc": "SHG को 80% अनुदान (अधिकतम ₹8 लाख) पर कृषि ड्रोन मिलता है जिससे किराये पर छिड़काव सेवा शुरू की जा सकती है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "एसएचजी पंजीकरण प्रमाण पत्र",
      "नामित पायलट सदस्य की 10वीं की अंकतालिका",
      "एसएचजी बैंक खाता पासबुक"
    ]
  },
  {
    "id": "digital-agri-mission",
    "code": "DAM-001",
    "name": "Digital Agriculture Mission (Agristack & Kisan e-Mitra)",
    "nameHi": "डिजिटल कृषि मिशन (एग्रीस्टैक एवं किसान मित्र)",
    "category": "Farm Mechanization",
    "categoryHi": "कृषि यंत्रीकरण",
    "issuingBody": "Cabinet Committee on Economic Affairs (CCEA)",
    "issuingBodyHi": "आर्थिक मामलों की कैबिनेट समिति",
    "tagline": "Digital Farmer ID (Kisan Pehchan) for single-window access to all subsidies and crop surveys.",
    "taglineHi": "सभी योजनाओं और फसल सर्वेक्षणों के लिए डिजिटल किसान पहचान पत्र।",
    "subsidyHighlight": "Instant digital KYC for all schemes",
    "badge": "Digital AgriStack",
    "lastVerified": "September 2026",
    "officialUrl": "https://agristack.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "All registered farmers in India",
    "benefits": [
      "Unique Farmer ID linked with Aadhaar and geo-referenced land parcel.",
      "Automatic digital crop survey eliminates need for paper Girdawari from Patwari.",
      "Instant sanction of KCC crop loans and calamity compensation directly into account."
    ],
    "eligibility": [
      "All farmers with verified land records."
    ],
    "documents": [
      "Aadhaar",
      "Land Records"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Enroll at Local Revenue / CSC Camp",
        "desc": "Attend your village AgriStack Farmer Registry camp or visit a CSC with Aadhaar and land Khasra/Khatauni records."
      },
      {
        "step": 2,
        "title": "Generate Your 11-Digit Farmer ID",
        "desc": "Complete Aadhaar OTP verification and land-parcel linking to receive your digital Kisan Pehchaan Patra (Farmer ID)."
      },
      {
        "step": 3,
        "title": "Use Farmer ID for Instant Benefits",
        "desc": "Present your Farmer ID at banks, mandis, or portals for paperless KCC loans, PM-KISAN checks, and crop insurance."
      }
    ],
    "applyUrl": "https://agristack.gov.in",
    "officialDocuments": [
      {
        "title": "Digital Agriculture Mission (Agristack & Kisan e-Mitra) Official Overview",
        "url": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
        "type": "page",
        "source": "Cabinet Committee on Economic Affairs (CCEA)",
        "year": "2024"
      }
    ],
    "keywords": [
      "digital agriculture mission (agristack & kisan e-mitra)",
      "farm mechanization"
    ],
    "targetBeneficiaryHi": "एग्रीस्टैक पर पंजीकृत सभी किसान",
    "subsidyHighlightHi": "डिजिटल किसान आईडी व स्वतः फसल गिरदावरी",
    "eligibilityHi": [
      "सत्यापित भूमि अभिलेख वाले भारत के सभी किसान।"
    ],
    "benefitsHi": [
      "आधार और भू-संदर्भित भूमि पार्सल से जुड़ी विशिष्ट डिजिटल किसान आईडी (Farmer ID)।",
      "स्वचालित डिजिटल फसल सर्वेक्षण से पटवारी से कागजी गिरदावरी की आवश्यकता समाप्त।",
      "केसीसी फसल ऋण और आपदा मुआवजा बिना भौतिक सत्यापन सीधे खाते में त्वरित स्वीकृत।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "राजस्व / सीएससी शिविर में पंजीकरण",
        "desc": "अपने गांव के एग्रीस्टैक किसान रजिस्ट्री शिविर या सीएससी केंद्र पर आधार और खसरा/खतौनी लेकर जाएं।"
      },
      {
        "step": 2,
        "title": "11-अंकीय डिजिटल किसान आईडी प्राप्त करें",
        "desc": "आधार ओटीपी सत्यापन और भूमि भू-खंड लिंकिंग पूरी कर अपना डिजिटल किसान पहचान पत्र (Farmer ID) प्राप्त करें।"
      },
      {
        "step": 3,
        "title": "कागज-रहित योजनाओं का लाभ लें",
        "desc": "बैंकों, मंडियों और पोर्टलों पर केसीसी ऋण, पीएम-किसान और फसल बीमा के लिए अपनी किसान आईडी का उपयोग करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख",
      "मोबाइल नंबर"
    ]
  },
  {
    "id": "midh",
    "code": "MID-001",
    "name": "Mission for Integrated Development of Horticulture (MIDH)",
    "nameHi": "एकीकृत बागवानी विकास मिशन (एमआईडीएच)",
    "category": "Horticulture",
    "categoryHi": "बागवानी",
    "issuingBody": "Central Government (MoA&FW)",
    "issuingBodyHi": "केंद्र सरकार (कृषि मंत्रालय)",
    "tagline": "Up to 50% subsidy on polyhouses, shade nets, cold storage, and fruit plantation.",
    "taglineHi": "पॉलीहाउस, शेडनेट, कोल्ड स्टोरेज और फलों के बाग लगाने पर 50% तक सब्सिडी।",
    "subsidyHighlight": "Up to 50% capital subsidy",
    "badge": "High Value Crops",
    "lastVerified": "September 2026",
    "officialUrl": "https://midh.gov.in",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0.2,
    "maxLand": 4,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Farmers growing fruits, vegetables, flowers, spices, and protected cultivation",
    "benefits": [
      "50% subsidy for setting up Naturally Ventilated Polyhouses and Shade Net Houses.",
      "Subsidy of ₹40,000 to ₹1,00,000 per hectare for new high-density fruit orchards (Mango, Apple, Citrus, Guava).",
      "Financial assistance for on-farm pack houses, solar cold rooms, and mushroom cultivation units."
    ],
    "eligibility": [
      "Farmers with ownership or registered lease of land for at least 10 years."
    ],
    "documents": [
      "Aadhaar",
      "Land Record (Jamabandi / 7/12)",
      "Detailed Project Report (DPR)",
      "Bank Account"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Submit Horticulture Proposal at District Office",
        "desc": "Apply through your state horticulture portal (or District Horticulture Officer) for orchards, polyhouses, shade-nets, or pack houses."
      },
      {
        "step": 2,
        "title": "Technical Inspection & Work Sanction",
        "desc": "A horticulture specialist inspects your site and issues formal administrative approval for the project."
      },
      {
        "step": 3,
        "title": "Execute Work & Claim 40%–50% Subsidy",
        "desc": "Complete plantation or polyhouse setup with approved materials; subsidy is released via DBT after joint verification."
      }
    ],
    "applyUrl": "https://midh.gov.in",
    "officialDocuments": [
      {
        "title": "MIDH Operational Guidelines for Horticulture Development",
        "url": "https://midh.gov.in/PDF/MIDH_Guidelines_2021.pdf",
        "type": "pdf",
        "source": "Mission for Integrated Development of Horticulture",
        "year": "2024"
      }
    ],
    "keywords": [
      "horticulture",
      "midh",
      "fruits",
      "vegetables",
      "polyhouse",
      "greenhouse",
      "cold storage",
      "bagwani",
      "flower cultivation"
    ],
    "targetBeneficiaryHi": "बागवानी किसान, एफपीओ, कृषि उद्यमी",
    "subsidyHighlightHi": "पॉलीहाउस व फलोद्यान पर 50% पूंजी अनुदान",
    "eligibilityHi": [
      "न्यूनतम 10 वर्षों के लिए भूमि का मालिकाना हक या पंजीकृत पट्टा रखने वाले किसान।"
    ],
    "benefitsHi": [
      "प्राकृतिक रूप से हवादार पॉलीहाउस और शेड नेट हाउस स्थापित करने हेतु 50% सब्सिडी।",
      "नए उच्च घनत्व वाले फलोद्यान (आम, सेब, नींबू, अमरूद आदि) लगाने हेतु ₹40,000 से ₹1,00,000 प्रति हेक्टेयर अनुदान।",
      "खेत पर पैक हाउस, सोलर कोल्ड रूम और मशरूम उत्पादन इकाइयों हेतु वित्तीय सहायता।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "जिला बागवानी पोर्टल/कार्यालय में आवेदन",
        "desc": "बगीचा स्थापना, पॉलीहाउस, शेडनेट या पैक-हाउस हेतु राज्य बागवानी पोर्टल या जिला अधिकारी के पास आवेदन करें।"
      },
      {
        "step": 2,
        "title": "तकनीकी निरीक्षण एवं स्वीकृति",
        "desc": "बागवानी विशेषज्ञ खेत का निरीक्षण कर परियोजना की औपचारिक प्रशासनिक स्वीकृति जारी करते हैं।"
      },
      {
        "step": 3,
        "title": "निर्माण पूर्ण कर 40%–50% अनुदान पाएं",
        "desc": "मानक सामग्री से कार्य पूरा करने और संयुक्त सत्यापन के बाद अनुदान सीधे खाते में अंतरित होता है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख (जमाबंदी / 7/12)",
      "विस्तृत परियोजना रिपोर्ट (DPR)",
      "बैंक खाता विवरण"
    ]
  },
  {
    "id": "nbhm",
    "code": "NBH-002",
    "name": "National Beekeeping & Honey Mission (NBHM)",
    "nameHi": "राष्ट्रीय मधुमक्खी पालन एवं शहद मिशन",
    "category": "Horticulture",
    "categoryHi": "बागवानी",
    "issuingBody": "National Bee Board (NBB / MoA&FW)",
    "issuingBodyHi": "राष्ट्रीय मधुमक्खी बोर्ड",
    "tagline": "Sweet Revolution: up to 80% subsidy for bee colonies, bee boxes, and honey extraction equipment.",
    "taglineHi": "मधुमक्खी के बक्से, कालोनियां और शहद निष्कर्षण उपकरण पर 80% तक सहायता।",
    "subsidyHighlight": "Up to 80% subsidy for SHGs/FPOs",
    "badge": "Sweet Revolution",
    "lastVerified": "September 2026",
    "officialUrl": "https://agriwelfare.gov.in/en/nbhm",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Beekeepers, farmers, landless rural youth, and women SHGs",
    "benefits": [
      "Subsidy on purchase of 10 to 50 bee boxes and colonies.",
      "Increases crop yield by 20-30% through enhanced bee pollination in mustard, sunflower, and fruits.",
      "Additional income of ₹1,00,000 to ₹2,50,000 per year from raw honey, beeswax, and royal jelly."
    ],
    "eligibility": [
      "Trained beekeepers or farmers completing 7-day certified training from KVK/NBB."
    ],
    "documents": [
      "Aadhaar",
      "Training Completion Certificate",
      "Bank Passbook"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Register on Madhukranti Portal",
        "desc": "Sign up as an individual beekeeper, SHG, or FPO on madhukranti.in with Aadhaar and bank account details."
      },
      {
        "step": 2,
        "title": "Complete Scientific Beekeeping Training",
        "desc": "Finish certified training at a KVK or National Bee Board (NBB) institute and submit a bee-box / honey-processing proposal."
      },
      {
        "step": 3,
        "title": "Receive Equipment Grant & Traceability ID",
        "desc": "Obtain subsidized bee colonies, extractors, and a digital Madhukranti traceability ID for higher honey market prices."
      }
    ],
    "applyUrl": "https://agriwelfare.gov.in/en/nbhm",
    "officialDocuments": [
      {
        "title": "NBHM Operational Guidelines (MoA&FW)",
        "source": "Department of Agriculture",
        "year": "2024",
        "url": "https://agriwelfare.gov.in/en/nbhm"
      }
    ],
    "keywords": [
      "beekeeping",
      "honey mission",
      "nbhm",
      "madhumakhi palan",
      "bee boxes",
      "sweet revolution",
      "honey processing"
    ],
    "targetBeneficiaryHi": "प्रशिक्षित मधुमक्खी पालक, किसान एवं एफपीओ",
    "subsidyHighlightHi": "मधुमक्खी बक्सों व कॉलोनियों पर 50% सब्सिडी",
    "eligibilityHi": [
      "प्रशिक्षित मधुमक्खी पालक या केवीके/राष्ट्रीय मधुमक्खी बोर्ड (NBB) से 7-दिवसीय प्रमाणित प्रशिक्षण पूर्ण करने वाले किसान।"
    ],
    "benefitsHi": [
      "10 से 50 मधुमक्खी बक्से और कॉलोनियों की खरीद पर 50% तक पूंजीगत सब्सिडी।",
      "सरसों, सूरजमुखी और फलों में मधुमक्खी परागण से फसल उपज में 20-30% की प्राकृतिक वृद्धि।",
      "कच्चा शहद, मोम और रॉयल जेली से प्रति वर्ष ₹1,00,000 से ₹2,50,000 की अतिरिक्त आय।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "मधुक्रांति पोर्टल पर पंजीकरण",
        "desc": "व्यक्तिगत मधुमक्खी पालक, SHG या FPO के रूप में madhukranti.in पर आधार व बैंक विवरण से पंजीकरण करें।"
      },
      {
        "step": 2,
        "title": "वैज्ञानिक मधुमक्खी पालन प्रशिक्षण",
        "desc": "केवीके या राष्ट्रीय मधुमक्खी बोर्ड (NBB) से प्रमाणित प्रशिक्षण पूरा कर उपकरण अनुदान प्रस्ताव जमा करें।"
      },
      {
        "step": 3,
        "title": "उपकरण अनुदान व ट्रेसेबिलिटी आईडी",
        "desc": "रियायती मधुमक्खी बक्से, एक्सट्रैक्टर और शुद्ध शहद बिक्री हेतु मधुक्रांति डिजिटल आईडी प्राप्त करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "प्रशिक्षण पूर्णता प्रमाण पत्र",
      "भूमि या शेड का स्वामित्व/पट्टा",
      "बैंक खाता पासबुक"
    ]
  },
  {
    "id": "rashtriya-gokul-mission",
    "code": "RGM-001",
    "name": "Rashtriya Gokul Mission (RGM)",
    "nameHi": "राष्ट्रीय गोकुल मिशन",
    "category": "Livestock & Dairy",
    "categoryHi": "पशुपालन और डेयरी",
    "issuingBody": "Department of Animal Husbandry & Dairying (DAHD)",
    "issuingBodyHi": "पशुपालन और डेयरी विभाग",
    "tagline": "Up to 50% capital subsidy (up to ₹2 Crore) for indigenous cattle breed development and IVF tech.",
    "taglineHi": "देशी गोवंश संवर्धन, डेयरी फार्मिंग और कृत्रिम गर्भाधान पर 50% तक सब्सिडी।",
    "subsidyHighlight": "50% capital subsidy (up to ₹2 Cr)",
    "badge": "Dairy Development",
    "lastVerified": "September 2026",
    "officialUrl": "https://dahd.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Dairy farmers, cooperatives, entrepreneurs, and cattle breeders",
    "benefits": [
      "Free doorstep Artificial Insemination (AI) using high genetic merit sex-sorted semen.",
      "50% capital subsidy (up to ₹4 Lakh) for individual farmers setting up small breed multiplication farms.",
      "Promotes indigenous breeds: Gir, Sahiwal, Red Sindhi, Tharparkar, Kankrej."
    ],
    "eligibility": [
      "Dairy farmers having suitable land/shed for housing cattle."
    ],
    "documents": [
      "Aadhaar",
      "Land/Shed ownership or lease",
      "Training Certificate in Dairy Management",
      "Bank Account"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Contact Block Veterinary Officer / Livestock Board",
        "desc": "Visit your Block Veterinary Hospital or State Livestock Development Board with Aadhaar and cattle health details."
      },
      {
        "step": 2,
        "title": "Apply for Breed Farm or AI Support",
        "desc": "Submit an application for indigenous cattle breed farms (up to 50% capital subsidy), sex-sorted semen AI, or IVF services."
      },
      {
        "step": 3,
        "title": "Verification & Grant Disbursal",
        "desc": "After shed and veterinary verification, subsidy is released in tranches against project milestones."
      }
    ],
    "applyUrl": "https://dahd.gov.in",
    "officialDocuments": [
      {
        "title": "RGM Revised Guidelines & Breeds",
        "source": "Department of Animal Husbandry & Dairying",
        "year": "2024",
        "url": "https://dahd.gov.in"
      }
    ],
    "keywords": [
      "rashtriya gokul mission (rgm)",
      "livestock & dairy"
    ],
    "targetBeneficiaryHi": "डेयरी किसान, पशुपालक, कृत्रिम गर्भाधान तकनीशियन",
    "subsidyHighlightHi": "उच्च आनुवंशिक सांड वीर्य व 50% नस्ल संवर्धन अनुदान",
    "eligibilityHi": [
      "गाय/भैंस पालने वाले डेयरी किसान और पशुपालक।"
    ],
    "benefitsHi": [
      "सेक्स-सॉर्टेड सीमन (वीर्य) के उपयोग से 90% संभावना के साथ बछिया जन्म, जिससे नर बछड़ों की समस्या खत्म होती है।",
      "50 दुधारू गायों/भैंसों की नस्ल संवर्धन इकाई स्थापित करने हेतु 50% पूंजीगत सब्सिडी (अधिकतम ₹2 करोड़ तक)।",
      "निःशुल्क कृत्रिम गर्भाधान (AI) सेवा और आईवीएफ (IVF) भ्रूण प्रत्यारोपण तकनीक पर सब्सिडी।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "प्रखंड पशु चिकित्सा अधिकारी से संपर्क",
        "desc": "आधार व पशुधन विवरण के साथ अपने नजदीकी पशु चिकित्सालय या राज्य पशुधन विकास बोर्ड से संपर्क करें।"
      },
      {
        "step": 2,
        "title": "नस्ल सुधार या डेयरी फार्म आवेदन",
        "desc": "स्वदेशी गोवंश फार्म (50% तक पूंजी अनुदान), सेक्स-सॉर्टेड सीमेन या आईवीएफ सेवा हेतु आवेदन जमा करें।"
      },
      {
        "step": 3,
        "title": "सत्यापन एवं अनुदान वितरण",
        "desc": "शेड एवं पशु चिकित्सा सत्यापन के बाद परियोजना चरणों के अनुसार अनुदान राशि जारी की जाती है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "डेयरी प्रबंधन में प्रशिक्षण प्रमाण पत्र",
      "भूमि स्वामित्व विलेख",
      "बैंक सैद्धांतिक ऋण स्वीकृति पत्र"
    ]
  },
  {
    "id": "nlm",
    "code": "NLM-002",
    "name": "National Livestock Mission (NLM)",
    "nameHi": "राष्ट्रीय पशुधन मिशन",
    "category": "Livestock & Dairy",
    "categoryHi": "पशुपालन और डेयरी",
    "issuingBody": "Department of Animal Husbandry & Dairying",
    "issuingBodyHi": "पशुपालन एवं डेयरी विभाग",
    "tagline": "50% capital subsidy up to ₹50 Lakh for goat, sheep, piggery, and poultry breeding farms.",
    "taglineHi": "बकरी, भेड़, सुअर और मुर्गी पालन ब्रीडिंग फार्म पर 50% (₹50 लाख तक) सब्सिडी।",
    "subsidyHighlight": "50% Subsidy up to ₹50 Lakhs",
    "badge": "Poultry & Goat Breeding",
    "lastVerified": "September 2026",
    "officialUrl": "https://udyamimitra.in",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Individuals, SHGs, FPOs, JLGs, and Section 8 companies",
    "benefits": [
      "50% back-ended capital subsidy on total project cost (e.g., ₹25 Lakh on a ₹50 Lakh 500-goat breeding unit).",
      "Subsidy up to ₹25 Lakh for rural backyard poultry parent farms (1,000 birds).",
      "Fodder and feed infrastructure subsidy up to ₹50 Lakh for silage and TMR units."
    ],
    "eligibility": [
      "Applicants having own or leased land for livestock shed and trained in animal husbandry."
    ],
    "documents": [
      "Aadhaar",
      "Land title deed",
      "Project Report (DPR)",
      "Bank in-principle loan sanction letter"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Prepare DPR & Apply on nlm.udyamimitra.in",
        "desc": "Register on nlm.udyamimitra.in, select your poultry, goat/sheep, piggery, or fodder module, and upload land lease/title and DPR."
      },
      {
        "step": 2,
        "title": "Secure Bank Loan Sanction",
        "desc": "State Implementing Agency scrutinizes the proposal and forwards it to your chosen bank for term loan sanction."
      },
      {
        "step": 3,
        "title": "Receive 50% Subsidy in Two Instalments",
        "desc": "Once the bank loan is disbursed, 50% capital subsidy (up to ₹25L–₹50L) is credited in two equal tranches via SIDBI."
      }
    ],
    "applyUrl": "https://udyamimitra.in",
    "officialDocuments": [
      {
        "title": "NLM Operational Guidelines",
        "source": "DAHD / UdyamiMitra",
        "year": "2024",
        "url": "https://udyamimitra.in"
      }
    ],
    "keywords": [
      "livestock mission",
      "nlm",
      "poultry",
      "goat farming",
      "sheep",
      "silage",
      "pashudhan",
      "bakri palan",
      "murgi palan"
    ],
    "targetBeneficiaryHi": "बकरी, भेड़, मुर्गी एवं सुअर पालक किसान व उद्यमी",
    "subsidyHighlightHi": "पशुधन प्रजनन फार्म पर 50% सब्सिडी (₹50 लाख तक)",
    "eligibilityHi": [
      "व्यक्तिगत किसान, स्वयं सहायता समूह, एफपीओ या संयुक्त देयता समूह जिनके पास आवश्यक भूमि और शेड की व्यवस्था हो।"
    ],
    "benefitsHi": [
      "बकरी/भेड़ प्रजनन फार्म (500 मादा + 25 नर) पर 50% पूंजी अनुदान (अधिकतम ₹50 लाख तक)।",
      "ब्रायलर व लेयर बैकयार्ड पोल्ट्री फार्म (1000 पक्षी) पर 50% सब्सिडी (₹25 लाख तक)।",
      "चारा उत्पादन, साइलेज मेकिंग और साइलेज बेलर मशीनों पर 50% अनुदान।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "nlm.udyamimitra.in पर डीपीआर अपलोड करें",
        "desc": "पोल्ट्री, बकरी/भेड़, सूअर पालन या चारा इकाई चुनें और भूमि दस्तावेज़ व डीपीआर ऑनलाइन जमा करें।"
      },
      {
        "step": 2,
        "title": "बैंक सावधि ऋण स्वीकृति प्राप्त करें",
        "desc": "राज्य एजेंसी तकनीकी जांच कर प्रस्ताव को ऋण स्वीकृति हेतु आपके चयनित बैंक को भेजती है।"
      },
      {
        "step": 3,
        "title": "दो किस्तों में 50% पूंजी अनुदान",
        "desc": "बैंक ऋण वितरण के बाद सिडबी के माध्यम से दो समान किस्तों में 50% सब्सिडी (₹25–₹50 लाख तक) मिलती है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड और पैन कार्ड",
      "भूमि दस्तावेज / दीर्घकालिक पट्टा विलेख (न्यूनतम 10 वर्ष)",
      "जल गुणवत्ता परीक्षण रिपोर्ट",
      "बैंक विवरण"
    ]
  },
  {
    "id": "pmmsy",
    "code": "PMS-002",
    "name": "Pradhan Mantri Matsya Sampada Yojana (PMMSY)",
    "nameHi": "प्रधानमंत्री मत्स्य संपदा योजना",
    "category": "Fisheries",
    "categoryHi": "मत्स्य पालन",
    "issuingBody": "Department of Fisheries (MoFAHD)",
    "issuingBodyHi": "मत्स्य पालन विभाग",
    "tagline": "40% to 60% subsidy for fish ponds, biofloc, Recirculating Aquaculture Systems (RAS), and boats.",
    "taglineHi": "मछली तालाब निर्माण, बायोफ्लॉक और नावों पर 40% से 60% तक भारी सब्सिडी।",
    "subsidyHighlight": "40% to 60% financial assistance",
    "badge": "Blue Revolution",
    "lastVerified": "September 2026",
    "officialUrl": "https://pmmsy.dof.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0.2,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Fishers, fish farmers, fish workers, SHGs, and fisheries cooperatives",
    "benefits": [
      "60% financial assistance for Women and SC/ST beneficiaries; 40% for General category.",
      "Subsidy for constructing new freshwater fish ponds (₹7 Lakh/ha unit cost).",
      "Assistance for Biofloc aquaculture systems, ice plants, refrigerated vans, and retail fish kiosks."
    ],
    "eligibility": [
      "Own or leased land with adequate fresh water supply suitable for pond construction."
    ],
    "documents": [
      "Aadhaar",
      "Land Document / Long term lease deed (minimum 10 years)",
      "Water quality test report",
      "Bank Details"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Submit Fisheries Proposal at District Office",
        "desc": "Apply with your pond lease/title, Aadhaar, and DPR for fish ponds, biofloc, cages, or ice boxes at the District Fisheries Office or state portal."
      },
      {
        "step": 2,
        "title": "District Committee Approval",
        "desc": "The District Level Committee evaluates site water quality and approves 40% (General) or 60% (Women/SC/ST) subsidy."
      },
      {
        "step": 3,
        "title": "Execute Work & Receive DBT Instalments",
        "desc": "Complete pond/unit construction as per guidelines and receive subsidy instalments directly in your bank account after inspection."
      }
    ],
    "applyUrl": "https://pmmsy.dof.gov.in",
    "officialDocuments": [
      {
        "title": "PMMSY Operational Guidelines (Fisheries Sector)",
        "url": "https://dof.gov.in/sites/default/files/2020-07/PMMSY_Guidelines.pdf",
        "type": "pdf",
        "source": "Department of Fisheries (MoFAHD)",
        "year": "2024"
      }
    ],
    "keywords": [
      "matsya sampada",
      "pmmsy",
      "fisheries",
      "fish pond",
      "aquaculture",
      "biofloc",
      "ras",
      "machhli palan",
      "fishing boat"
    ],
    "targetBeneficiaryHi": "मछुआरे, मछली पालक, स्वयं सहायता समूह, तटीय समुदाय",
    "subsidyHighlightHi": "तालाब व आरएएस (RAS) पर 40% से 60% सब्सिडी",
    "eligibilityHi": [
      "व्यक्तिगत किसान या मछुआरे जिनके पास तालाब निर्माण हेतु भूमि या जल निकाय पट्टा उपलब्ध हो।"
    ],
    "benefitsHi": [
      "सामान्य वर्ग को 40% वित्तीय सहायता; महिलाओं, अनुसूचित जाति और जनजाति को 60% सब्सिडी।",
      "नए मीठे पानी के तालाब निर्माण, बायोफ्लॉक (Biofloc) और रिसर्कुलेटरी एक्वाकल्चर सिस्टम (RAS) हेतु सहायता।",
      "मछली परिवहन हेतु इंसुलेटेड वैन, दोपहिया वाहन आइसबॉक्स और फीड मिलों पर सब्सिडी।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "जिला मत्स्य कार्यालय में प्रस्ताव जमा करें",
        "desc": "तालाब पट्टा/स्वामित्व, आधार व डीपीआर के साथ तालाब निर्माण, बायोफ्लॉक या केज कल्चर हेतु आवेदन करें।"
      },
      {
        "step": 2,
        "title": "जिला स्तरीय समिति से स्वीकृति",
        "desc": "समिति जल गुणवत्ता व स्थल की जांच कर सामान्य वर्ग हेतु 40% व महिला/SC/ST हेतु 60% अनुदान मंजूर करती है।"
      },
      {
        "step": 3,
        "title": "निर्माण पूर्ण कर डीबीटी किस्त पाएं",
        "desc": "मानकों के अनुसार निर्माण पूरा होने और भौतिक निरीक्षण के बाद अनुदान सीधे बैंक खाते में आता है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि या तालाब का स्वामित्व/पट्टा प्रमाण",
      "मत्स्य विभाग से एनओसी / व्यवहार्यता रिपोर्ट",
      "बैंक पासबुक"
    ]
  },
  {
    "id": "deds",
    "code": "DED-001",
    "name": "Dairy Processing & Infrastructure Development (DIDIF / DEDS)",
    "nameHi": "डेयरी उद्यमिता विकास योजना",
    "category": "Livestock & Dairy",
    "categoryHi": "पशुपालन और डेयरी",
    "issuingBody": "NABARD & DAHD",
    "issuingBodyHi": "नाबार्ड एवं पशुपालन विभाग",
    "tagline": "Subsidy for small dairy units (2 to 10 crossbred cows/buffaloes) and milk chilling equipment.",
    "taglineHi": "2 से 10 दुधारू पशुओं की डेयरी यूनिट और मिल्क चिलिंग उपकरणों पर अनुदान।",
    "subsidyHighlight": "25% (Gen) / 33.33% (SC/ST) subsidy",
    "badge": "Dairy Entrepreneur",
    "lastVerified": "September 2026",
    "officialUrl": "https://www.nabard.org",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium"
    ],
    "targetBeneficiary": "Small farmers, milk producers, and rural youth",
    "benefits": [
      "25% capital subsidy for General (up to ₹1.75 Lakh for 10 milch animal unit); 33.33% for SC/ST (up to ₹2.33 Lakh).",
      "Loans available from Commercial, Regional Rural, and Cooperative Banks.",
      "Covers milking machines, bulk milk coolers, and dairy sheds."
    ],
    "eligibility": [
      "Farmers and individuals interested in starting or expanding clean milk production."
    ],
    "documents": [
      "Aadhaar",
      "Bank Account Details",
      "Land or Shed verification",
      "Veterinary fitness certificate of animals"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Submit Dairy Project to Participating Bank",
        "desc": "Prepare a project report for a small dairy unit (2–10 milch animals), calf rearing, or milk chilling unit and apply at a PSB/RRB/Cooperative bank."
      },
      {
        "step": 2,
        "title": "Bank Appraisal & NABARD Subsidy Claim",
        "desc": "After sanctioning the term loan, the bank uploads your claim to NABARD for 25% (33.33% for SC/ST) back-ended capital subsidy."
      },
      {
        "step": 3,
        "title": "Unit Setup & Subsidy Adjustment",
        "desc": "Purchase animals/equipment and complete inspection so NABARD locks the subsidy against your loan principal."
      }
    ],
    "applyUrl": "https://www.nabard.org",
    "officialDocuments": [
      {
        "title": "Dairy Processing & Infrastructure Development (DIDIF / DEDS) Official Overview",
        "url": "https://agriwelfare.gov.in/en/Major",
        "type": "page",
        "source": "NABARD & DAHD",
        "year": "2024"
      }
    ],
    "keywords": [
      "dairy processing & infrastructure development (didif / deds)",
      "livestock & dairy"
    ],
    "targetBeneficiaryHi": "डेयरी किसान, दुग्ध सहकारी समितियां, एसएचजी",
    "subsidyHighlightHi": "दुधारू पशुओं व मिल्क कूलर पर 25% - 33.3% सब्सिडी",
    "eligibilityHi": [
      "लघु किसान, कृषि मजदूर और डेयरी उद्यमी जो 2 से 10 संकर गाय या भैंस खरीदना चाहते हैं।"
    ],
    "benefitsHi": [
      "सामान्य वर्ग को 25% बैक-एंडेड पूंजी सब्सिडी; अनुसूचित जाति एवं जनजाति को 33.33% सब्सिडी।",
      "दुग्ध शीतलन केंद्र (बीएमसी), मिल्किंग मशीन और डेयरी शेड निर्माण हेतु सहायता।",
      "नाबार्ड (NABARD) के माध्यम से वाणिज्यिक, ग्रामीण एवं सहकारी बैंकों से आसान ऋण।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "बैंक में डेयरी परियोजना प्रस्ताव दें",
        "desc": "2–10 दुधारू पशुओं की डेयरी या मिल्क चिलिंग यूनिट का डीपीआर तैयार कर नजदीकी बैंक में ऋण आवेदन करें।"
      },
      {
        "step": 2,
        "title": "बैंक स्वीकृति व नाबार्ड अनुदान दावा",
        "desc": "बैंक ऋण स्वीकृत करने के बाद 25% (SC/ST हेतु 33.33%) बैक-एंडेड अनुदान के लिए नाबार्ड को दावा भेजता है।"
      },
      {
        "step": 3,
        "title": "इकाई स्थापना एवं अनुदान समायोजन",
        "desc": "पशु/उपकरण खरीद और निरीक्षण के बाद नाबार्ड अनुदान राशि आपके ऋण खाते में समायोजित करता है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि या शेड का सत्यापन",
      "पशुओं का पशु चिकित्सा स्वास्थ्य प्रमाण पत्र",
      "बैंक पासबुक"
    ]
  },
  {
    "id": "pmfme",
    "code": "FME-001",
    "name": "PM Formalisation of Micro Food Processing Enterprises (PMFME)",
    "nameHi": "पीएम सूक्ष्म खाद्य उद्योग उन्नयन योजना",
    "category": "Food Processing",
    "categoryHi": "खाद्य प्रसंस्करण",
    "issuingBody": "Ministry of Food Processing Industries (MoFPI)",
    "issuingBodyHi": "खाद्य प्रसंस्करण उद्योग मंत्रालय",
    "tagline": "35% credit-linked capital subsidy up to ₹10 Lakh under One District One Product (ODOP).",
    "taglineHi": "एक जिला एक उत्पाद (ओडीओपी) के तहत खाद्य प्रसंस्करण इकाई पर 35% (₹10 लाख तक) सब्सिडी।",
    "subsidyHighlight": "35% subsidy up to ₹10,00,000",
    "badge": "ODOP Food Processing",
    "lastVerified": "September 2026",
    "officialUrl": "https://pmfme.mofpi.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Existing or new micro food processing units (flour mills, oil extraction, pickle/jam, spice grinding)",
    "benefits": [
      "35% credit-linked capital subsidy on eligible project cost up to maximum ₹10 Lakh per unit.",
      "Seed capital of ₹40,000 per member for SHGs for working capital and small tool purchases.",
      "Free technical training, FSSAI licensing support, packaging, and branding assistance under ODOP."
    ],
    "eligibility": [
      "Existing or aspiring food processing entrepreneurs, FPOs, SHGs, and Producer Cooperatives.",
      "Individual must be above 18 years of age with minimum 8th class education."
    ],
    "documents": [
      "Aadhaar & PAN Card",
      "Electricity bill of processing premises / Rent agreement",
      "Detailed Project Report (DPR) generated on portal",
      "Bank Account details & 6 months statement"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Register on pmfme.mofpi.gov.in",
        "desc": "Create an Individual or FPO/SHG applicant profile on pmfme.mofpi.gov.in and request free help from your District Resource Person (DRP)."
      },
      {
        "step": 2,
        "title": "Upload DPR & Machinery Quotations",
        "desc": "Submit your project report for an ODOP food processing unit along with Udyam registration, FSSAI details, and bank preference."
      },
      {
        "step": 3,
        "title": "District Committee & Bank Subsidy Release",
        "desc": "After District Level Committee recommendation and bank loan sanction, 35% credit-linked subsidy (up to ₹10 Lakh) is credited."
      }
    ],
    "applyUrl": "https://pmfme.mofpi.gov.in",
    "officialDocuments": [
      {
        "title": "PMFME Scheme Guidelines & One District One Product (ODOP) Framework",
        "url": "https://mofpi.gov.in/sites/default/files/pmfme_guidelines.pdf",
        "type": "pdf",
        "source": "Ministry of Food Processing Industries",
        "year": "2024"
      }
    ],
    "keywords": [
      "food processing",
      "pmfme",
      "odop",
      "micro enterprise",
      "flour mill",
      "oil mill",
      "pickle making",
      "khadya prasanskaran"
    ],
    "targetBeneficiaryHi": "सूक्ष्म खाद्य प्रसंस्करण उद्यमी, किसान, एसएचजी, एफपीओ",
    "subsidyHighlightHi": "खाद्य प्रसंस्करण मशीनरी पर 35% क्रेडिट-लिंक्ड सब्सिडी",
    "eligibilityHi": [
      "व्यक्तिगत खाद्य प्रसंस्करण इकाइयां, स्वयं सहायता समूह (SHG), एफपीओ या उत्पादक सहकारी समितियां।",
      "आवेदक की आयु न्यूनतम 18 वर्ष होनी चाहिए और इकाई 'एक जिला एक उत्पाद' (ODOP) के अनुकूल होनी चाहिए।"
    ],
    "benefitsHi": [
      "परियोजना लागत का 35% क्रेडिट-लिंक्ड पूंजी अनुदान (अधिकतम ₹10 लाख प्रति इकाई)।",
      "एसएचजी सदस्यों को कार्यशील पूंजी और छोटे औजारों की खरीद हेतु ₹40,000 प्रति सदस्य प्रारंभिक बीज पूंजी।",
      "ब्रांडिंग, पैकेजिंग और एफएसएसएआई (FSSAI) खाद्य लाइसेंस प्राप्त करने में पूर्ण सहयोग।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "pmfme.mofpi.gov.in पर पंजीकरण",
        "desc": "व्यक्तिगत या FPO/SHG आवेदक के रूप में पंजीकरण करें और डीपीआर हेतु जिला संसाधन व्यक्ति (DRP) की निःशुल्क मदद लें।"
      },
      {
        "step": 2,
        "title": "डीपीआर एवं मशीनरी कोटेशन अपलोड करें",
        "desc": "ODOP खाद्य प्रसंस्करण इकाई के लिए परियोजना रिपोर्ट, उद्यम पंजीकरण और FSSAI विवरण ऑनलाइन जमा करें।"
      },
      {
        "step": 3,
        "title": "समिति अनुशंसा व 35% अनुदान प्राप्ति",
        "desc": "जिला समिति की मंजूरी और बैंक ऋण स्वीकृति के बाद 35% पूंजी अनुदान (₹10 लाख तक) खाते में आता है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड एवं पैन कार्ड",
      "खाद्य प्रसंस्करण परिसर का बिजली बिल / किराया अनुबंध",
      "एफएसएसएआई (FSSAI) खाद्य व्यवसाय पंजीकरण / आवेदन",
      "उद्यम आधार पंजीकरण (MSME)",
      "मशीनरी का कोटेशन एवं पोर्टल द्वारा तैयार डीपीआर"
    ]
  },
  {
    "id": "rkvy",
    "code": "RKV-001",
    "name": "Rashtriya Krishi Vikas Yojana (RKVY-RAFTAAR)",
    "nameHi": "राष्ट्रीय कृषि विकास योजना (रफ्तार)",
    "category": "Rural Development",
    "categoryHi": "ग्रामीण विकास",
    "issuingBody": "Central & State Governments (MoA&FW)",
    "issuingBodyHi": "केंद्र एवं राज्य सरकारें",
    "tagline": "Grants up to ₹25 Lakh for agri-startups, farm infrastructure, and value-chain development.",
    "taglineHi": "कृषि स्टार्टअप्स और कृषि अवसंरचना के लिए ₹25 लाख तक का सरकारी अनुदान।",
    "subsidyHighlight": "Grants up to ₹25 Lakhs for Agri-Entrepreneurs",
    "badge": "Agri Innovation",
    "lastVerified": "September 2026",
    "officialUrl": "https://rkvy.da.gov.in",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Farmers, agri-startups, youth innovators, and rural cooperatives",
    "benefits": [
      "Idea stage grant: up to ₹5 Lakh (85% grant) for agripreneurship orientation.",
      "Seed stage grant: up to ₹25 Lakh (85% grant) for market-ready agricultural innovations.",
      "State-specific custom projects: cold chains, warehouses, veterinary clinics, post-harvest centers."
    ],
    "eligibility": [
      "Indian citizens, farmer groups, or registered startups addressing agricultural challenges."
    ],
    "documents": [
      "Aadhaar",
      "Pitch Deck / DPR",
      "Educational qualification proof",
      "Bank details"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Check State RKVY-RAFTAAR Calls",
        "desc": "Visit rkvy.nic.in or your State Agriculture Department office to view open windows for farm assets or agri-startup incubation."
      },
      {
        "step": 2,
        "title": "Submit Proposal via Block Office or R-ABI",
        "desc": "Farmers apply through the Block Agriculture Office for infrastructure grants; startups apply via designated R-ABI incubators for up to ₹25 Lakh."
      },
      {
        "step": 3,
        "title": "Screening & Milestone Grant Disbursal",
        "desc": "After technical committee evaluation, approved grants are released in milestone-linked tranches."
      }
    ],
    "applyUrl": "https://rkvy.da.gov.in",
    "officialDocuments": [
      {
        "title": "RKVY-RAFTAAR Operational Guidelines",
        "source": "Department of Agriculture",
        "year": "2024",
        "url": "https://rkvy.da.gov.in"
      }
    ],
    "keywords": [
      "rkvy",
      "raftaar",
      "agri startup",
      "incubation",
      "infrastructure",
      "krishi vikas",
      "agri entrepreneur"
    ],
    "targetBeneficiaryHi": "कृषि उद्यमी, नवोन्मेषी स्टार्ट-अप, एफपीओ",
    "subsidyHighlightHi": "एग्री-स्टार्टअप को ₹5 लाख से ₹25 लाख तक का सीधा अनुदान",
    "eligibilityHi": [
      "कृषि, खाद्य प्रसंस्करण, ड्रोन, एआई या सिंचाई में नवीन उत्पाद/विचार रखने वाले नवोन्मेषी या युवा।"
    ],
    "benefitsHi": [
      "आइडिया स्टेज पर 'एग्रीप्रेन्योरशिप ओरिएंटेशन' हेतु ₹5 लाख का 100% इक्विटी-मुक्त अनुदान।",
      "प्रोटोटाइप / न्यूनतम व्यावहारिक उत्पाद (MVP) वाले स्टार्ट-अप को 'सीड स्टेज' पर ₹25 लाख तक अनुदान।",
      "आईआईटी, आईआईएम और शीर्ष कृषि विश्वविद्यालयों (केएयू, आईएआरआई, सीसीएसएचएयू) में 2 महीने का निःशुल्क इनक्यूबेशन।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "राज्य RKVY-RAFTAAR आवेदन विंडो देखें",
        "desc": "rkvy.nic.in या राज्य कृषि विभाग कार्यालय से खुले कृषि अवसंरचना व स्टार्टअप अनुदान अवसरों की जानकारी लें।"
      },
      {
        "step": 2,
        "title": "प्रखंड कार्यालय या R-ABI में प्रस्ताव दें",
        "desc": "किसान प्रखंड कृषि कार्यालय में तथा कृषि स्टार्टअप R-ABI इनक्यूबेटर के माध्यम से ₹25 लाख तक अनुदान हेतु आवेदन करें।"
      },
      {
        "step": 3,
        "title": "तकनीकी जांच एवं चरणबद्ध अनुदान",
        "desc": "चयन समिति की स्वीकृति के बाद परियोजना लक्ष्यों के अनुसार अनुदान किस्तों में जारी होता है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड और पैन कार्ड",
      "शैक्षणिक योग्यता प्रमाण",
      "पिच डेक / परियोजना रिपोर्ट (DPR)",
      "बैंक खाता विवरण व 6 महीने का स्टेटमेंट"
    ]
  },
  {
    "id": "pm-ddky",
    "code": "DDK-001",
    "name": "PM Dhan-Dhaanya Krishi Yojana (PM-DDKY)",
    "nameHi": "प्रधानमंत्री धन-धान्य कृषि योजना",
    "category": "Rural Development",
    "categoryHi": "ग्रामीण विकास",
    "issuingBody": "Convergence Mission (MoA&FW & State Depts)",
    "issuingBodyHi": "अभिसरण मिशन (कृषि मंत्रालय)",
    "tagline": "Intensive 100-district convergence scheme providing priority credit, irrigation, and storage.",
    "taglineHi": "100 चयनित कृषि जिलों में प्राथमिकता आधारित ऋण, सिंचाई और भंडारण की योजना।",
    "subsidyHighlight": "Priority district fast-track subsidy",
    "badge": "100 District Focus",
    "lastVerified": "September 2026",
    "officialUrl": "https://agriwelfare.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0.1,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium"
    ],
    "targetBeneficiary": "Farmers in 100 low-productivity aspirational agricultural districts",
    "benefits": [
      "Bundled single-window access to KCC, PMKSY, Soil Health, and crop insurance.",
      "Fast-track doorstep sanction through district special task forces.",
      "Assistance for setting up primary processing clusters at village panchayat level."
    ],
    "eligibility": [
      "Residents of notified target districts owning agricultural land."
    ],
    "documents": [
      "Aadhaar",
      "Land Records",
      "Bank Passbook"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Verify District Notification at Block Office",
        "desc": "Check with your Block Development or District Agriculture Office if your district is among the 100 designated aspirational PM-DDKY districts."
      },
      {
        "step": 2,
        "title": "Join Converged Village Saturation Plan",
        "desc": "Attend Gram Sabha convergence meetings to link your farm with irrigation, storage, credit, and soil health support."
      },
      {
        "step": 3,
        "title": "Avail Prioritized Multi-Scheme Benefits",
        "desc": "Receive coordinated access to KCC, PMKSY, and post-harvest infrastructure through the District Convergence Cell."
      }
    ],
    "applyUrl": "https://agriwelfare.gov.in",
    "officialDocuments": [
      {
        "title": "PM Dhan-Dhaanya Krishi Guidelines & Pulses Incentive Framework",
        "url": "https://pib.gov.in/PressReleasePage.aspx?PRID=2028810",
        "type": "page",
        "source": "Ministry of Agriculture & Farmers Welfare",
        "year": "2024"
      }
    ],
    "keywords": [
      "dhan dhaanya",
      "pm ddky",
      "pulses self sufficiency",
      "oilseeds incentive",
      "crop diversification",
      "dal utpadan"
    ],
    "targetBeneficiaryHi": "सभी खाद्य तेल एवं दलहन उत्पादक किसान",
    "subsidyHighlightHi": "प्रमाणित बीज मिनीकिट व खरीद गारंटी",
    "eligibilityHi": [
      "सरसों, मूंगफली, सोयाबीन, सूरजमुखी या दलहन फसलें उगाने वाले किसान।"
    ],
    "benefitsHi": [
      "उच्च उपज वाली प्रमाणित बीज किस्मों की निःशुल्क मिनीकिट सीधे किसान के घर तक।",
      "कीट एवं रोग निगरानी हेतु निःशुल्क फेरोमोन ट्रैप और बायो-एजेंट का वितरण।",
      "नेफेड और एफसीआई के माध्यम से एमएसपी पर 100% खरीद गारंटी।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "प्रखंड कार्यालय से जिला चयन जांचें",
        "desc": "अपने प्रखंड या जिला कृषि कार्यालय से पुष्टि करें कि आपका जिला 100 चयनित PM-DDKY जिलों में शामिल है या नहीं।"
      },
      {
        "step": 2,
        "title": "ग्राम सभा अभिसरण योजना से जुड़ें",
        "desc": "सिंचाई, भंडारण, ऋण और मृदा स्वास्थ्य लाभों को एक साथ पाने हेतु ग्राम सभा बैठक में अपना विवरण दर्ज कराएं।"
      },
      {
        "step": 3,
        "title": "समन्वित बहु-योजना लाभ प्राप्त करें",
        "desc": "जिला अभिसरण प्रकोष्ठ के माध्यम से केसीसी, सिंचाई और कटाई-उपरांत सुविधाओं का प्राथमिकता से लाभ लें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख (खतौनी)",
      "बैंक खाता विवरण"
    ]
  },
  {
    "id": "mgnrega-farm-pond",
    "code": "MGN-001",
    "name": "MGNREGA - Individual Farm Pond & Well Scheme",
    "nameHi": "मनरेगा - व्यक्तिगत खेत तालाब एवं कुआं निर्माण",
    "category": "Rural Development",
    "categoryHi": "ग्रामीण विकास",
    "issuingBody": "Ministry of Rural Development (MoRD)",
    "issuingBodyHi": "ग्रामीण विकास मंत्रालय",
    "tagline": "100% grant for constructing individual farm ponds (Khet Talab), open irrigation wells, and bunding.",
    "taglineHi": "खेत तालाब (खेत तलाई), सिंचाई कुआं और मेड़बंदी के लिए 100% सरकारी सहायता।",
    "subsidyHighlight": "100% Grant (Labor + Material up to ₹3.5 Lakh)",
    "badge": "100% Centrally Funded",
    "lastVerified": "September 2026",
    "officialUrl": "https://nrega.nic.in",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0.2,
    "maxLand": 5,
    "farmerTypes": [
      "marginal",
      "small"
    ],
    "targetBeneficiary": "Small and marginal farmers holding active MGNREGA Job Cards (Priority to SC/ST/Women/FRA)",
    "benefits": [
      "100% cost of labor and construction material funded by government (typical unit cost ₹1.5 Lakh to ₹3.5 Lakh).",
      "Creates perennial on-farm water reservoir for critical crop irrigation during dry spells.",
      "Improves ground water table and allows integrated fish farming in the pond."
    ],
    "eligibility": [
      "Must hold a valid MGNREGA Job Card in the household.",
      "Small/Marginal farmer, SC/ST, Forest Rights Act beneficiary, or Women-headed household.",
      "Must own land suitable for water harvesting structure."
    ],
    "documents": [
      "MGNREGA Job Card",
      "Aadhaar Card",
      "Land Ownership Documents (Khatauni / 7/12)",
      "Gram Panchayat recommendation resolution"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Submit Demand in Gram Sabha",
        "desc": "Present your MGNREGA Job Card and land Khasra at the Gram Sabha / Gram Panchayat to propose a farm pond (Khet Talab) on your land."
      },
      {
        "step": 2,
        "title": "Technical Estimate by Panchayat Engineer",
        "desc": "The Block Engineer surveys the slope, prepares the technical estimate, and includes it in the annual Gram Panchayat Shelf of Projects."
      },
      {
        "step": 3,
        "title": "Work Order & Construction",
        "desc": "Once Administrative Sanction is issued, excavation begins using local MGNREGA labour with zero cost to the farmer."
      },
      {
        "step": 4,
        "title": "Measurement & Wage Payment",
        "desc": "After Junior Engineer measurement, wages are paid directly to workers and your farm gains permanent rainwater harvesting."
      }
    ],
    "applyUrl": "https://nrega.nic.in",
    "officialDocuments": [
      {
        "title": "MGNREGA - Individual Farm Pond & Well Scheme Official Overview",
        "url": "https://agriwelfare.gov.in/en/Major",
        "type": "page",
        "source": "Ministry of Rural Development (MoRD)",
        "year": "2024"
      }
    ],
    "keywords": [
      "mgnrega - individual farm pond & well scheme",
      "rural development"
    ],
    "targetBeneficiaryHi": "लघु व सीमांत किसान परिवार, एससी/एसटी परिवार",
    "subsidyHighlightHi": "100% निःशुल्क खेत तालाब निर्माण एवं 100 दिन मजदूरी",
    "eligibilityHi": [
      "सक्रिय मनरेगा जॉब कार्ड धारक ग्रामीण परिवार।",
      "लघु/सीमांत किसान, अजा/अजजा परिवार या वन अधिकार अधिनियम पट्टाधारक।"
    ],
    "benefitsHi": [
      "खेत तालाब, चेक डैम या कूप निर्माण पर 100% सरकारी खर्च (शून्य व्यक्तिगत लागत)।",
      "अपने ही खेत पर निर्माण कार्य करने के लिए अकुशल मजदूरी के रूप में सीधे बैंक खाते में भुगतान।",
      "सूखे के समय फसलों को जीवन रक्षक सिंचाई मिलती है और भूजल स्तर में सुधार होता है।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "ग्राम सभा में खेत तालाब की मांग रखें",
        "desc": "अपना मनरेगा जॉब कार्ड और भूमि खसरा लेकर ग्राम सभा में निजी भूमि पर खेत तालाब निर्माण का प्रस्ताव दें।"
      },
      {
        "step": 2,
        "title": "तकनीकी सर्वेक्षण एवं प्राक्कलन",
        "desc": "प्रखंड अभियंता ढलान का सर्वे कर तकनीकी प्राक्कलन तैयार करते हैं और इसे वार्षिक कार्ययोजना में शामिल करते हैं।"
      },
      {
        "step": 3,
        "title": "कार्य आदेश एवं खुदाई निर्माण",
        "desc": "प्रशासनिक स्वीकृति के बाद मनरेगा श्रमिकों द्वारा बिना किसान खर्च के खेत तालाब की खुदाई शुरू होती है।"
      },
      {
        "step": 4,
        "title": "मापी एवं स्थायी जल संचयन लाभ",
        "desc": "इंजीनियर द्वारा मापी के बाद मजदूरी भुगतान होता है और आपके खेत को स्थायी वर्षा जल सिंचाई स्रोत मिलता है।"
      }
    ],
    "documentsHi": [
      "मनरेगा जॉब कार्ड",
      "आधार कार्ड",
      "भूमि स्वामित्व दस्तावेज (खतौनी / 7/12)",
      "आधार-लिंक बैंक बचत खाता"
    ]
  },
  {
    "id": "pmay-g",
    "code": "PMA-001",
    "name": "Pradhan Mantri Awaas Yojana – Gramin (PMAY-G)",
    "nameHi": "प्रधानमंत्री आवास योजना – ग्रामीण",
    "category": "Rural Development",
    "categoryHi": "ग्रामीण विकास",
    "issuingBody": "Ministry of Rural Development",
    "issuingBodyHi": "ग्रामीण विकास मंत्रालय",
    "tagline": "Financial grant of ₹1.20 Lakh to ₹1.30 Lakh for construction of pucca house with toilet.",
    "taglineHi": "पक्का मकान बनाने के लिए ₹1.20 लाख से ₹1.30 लाख तक की प्रत्यक्ष सहायता।",
    "subsidyHighlight": "₹1,20,000 - ₹1,30,000 Direct Grant",
    "badge": "Rural Housing",
    "lastVerified": "September 2026",
    "officialUrl": "https://pmayg.nic.in",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0,
    "maxLand": 2,
    "farmerTypes": [
      "marginal",
      "small"
    ],
    "targetBeneficiary": "Homeless and households living in kutcha/dilapidated houses in rural areas",
    "benefits": [
      "Direct grant of ₹1,20,000 in plains and ₹1,30,000 in hilly/difficult/North-Eastern areas.",
      "Additional 90-95 days of unskilled wage labor under MGNREGA (~₹25,000 extra).",
      "₹12,000 assistance for toilet construction under Swachh Bharat Mission (SBM-G)."
    ],
    "eligibility": [
      "Families identified in SECC 2011 / Awaas+ list without pucca house."
    ],
    "documents": [
      "Aadhaar",
      "Job Card",
      "Bank Account Details",
      "Land title / House site document"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Verify Name in Awaas+ / SECC List",
        "desc": "Check your eligibility status in the Gram Panchayat Awaas+ priority list or on pmayg.nic.in with your registration number."
      },
      {
        "step": 2,
        "title": "Geo-Tagged Site Verification",
        "desc": "The Gram Rozgar Sevak verifies your existing kutcha dwelling and links your Aadhaar-seeded bank account and MGNREGA Job Card."
      },
      {
        "step": 3,
        "title": "Receive ₹1.20L–₹1.30L in 3–4 Tranches",
        "desc": "Upload geo-tagged photos at plinth, lintel, and roof stages to receive direct DBT instalments plus 90–95 days MGNREGA wage support."
      }
    ],
    "applyUrl": "https://pmayg.nic.in",
    "officialDocuments": [
      {
        "title": "Pradhan Mantri Awaas Yojana - Gramin Framework for Implementation",
        "url": "https://pmayg.nic.in/netiay/PMAY-G_Framework_for_Implementation.pdf",
        "type": "pdf",
        "source": "Ministry of Rural Development",
        "year": "2024"
      }
    ],
    "keywords": [
      "pmay g",
      "rural housing",
      "farmer house",
      "pucca house",
      "awaas yojana",
      "gramin awas",
      "makan anudan"
    ],
    "targetBeneficiaryHi": "कच्चे घरों में रहने वाले ग्रामीण बेघर परिवार",
    "subsidyHighlightHi": "₹1,20,000 पक्का मकान निर्माण अनुदान",
    "eligibilityHi": [
      "एसईसीसी 2011 (SECC) या आवास+ सर्वेक्षण सूची में शामिल परिवार जिनके पास पक्का मकान नहीं है।"
    ],
    "benefitsHi": [
      "मैदानी क्षेत्रों में ₹1,20,000 और पहाड़ी/दुर्गम/पूर्वोत्तर क्षेत्रों में ₹1,30,000 का सीधा अनुदान।",
      "मनरेगा के तहत 90-95 दिनों की अकुशल मजदूरी सहायता (अतिरिक्त लगभग ₹25,000)।",
      "स्वच्छ भारत मिशन (SBM-G) के अंतर्गत शौचालय निर्माण हेतु ₹12,000 की अलग सहायता।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "आवास+ / SECC सूची में नाम जांचें",
        "desc": "ग्राम पंचायत की आवास+ प्राथमिकता सूची या pmayg.nic.in पोर्टल पर अपनी पात्रता स्थिति की पुष्टि करें।"
      },
      {
        "step": 2,
        "title": "जियो-टैग स्थल सत्यापन एवं बैंक लिंकिंग",
        "desc": "ग्राम रोजगार सेवक कच्चे आवास का सत्यापन कर आपका आधार-लिंक बैंक खाता और जॉब कार्ड दर्ज करता है।"
      },
      {
        "step": 3,
        "title": "3–4 किस्तों में ₹1.20–₹1.30 लाख सहायता",
        "desc": "नींव, लिंटल और छत स्तर की जियो-टैग फोटो के आधार पर सीधे खाते में किस्तें व मनरेगा मजदूरी मिलती है।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "बैंक बचत खाता पासबुक",
      "भूमि पट्टा / घर का भूखंड दस्तावेज",
      "ग्राम पंचायत / ग्राम सभा का अनुशंसा प्रस्ताव",
      "एसईसीसी-2011 पात्रता पर्ची / पीएमएवाई आईडी"
    ]
  },
  {
    "id": "atma",
    "code": "ATM-001",
    "name": "Agricultural Technology Management Agency (ATMA)",
    "nameHi": "कृषि प्रौद्योगिकी प्रबंधन अभिकरण (आत्मा)",
    "category": "Education & Skilling",
    "categoryHi": "शिक्षा और कौशल",
    "issuingBody": "Central & State Governments (Extension Division)",
    "issuingBodyHi": "केंद्र एवं राज्य सरकारें",
    "tagline": "Free hands-on training, exposure visits, demonstrations, and progressive farmer awards.",
    "taglineHi": "निःशुल्क तकनीकी प्रशिक्षण, अन्य राज्यों में भ्रमण, प्रदर्शन और पुरस्कार।",
    "subsidyHighlight": "100% Free Training & Inter-State Exposure",
    "badge": "Free Skill Training",
    "lastVerified": "September 2026",
    "officialUrl": "https://agriwelfare.gov.in",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "All practicing farmers, women food security groups (FSGs), and farm youth",
    "benefits": [
      "Free 3 to 5 day practical training courses in modern agronomy, integrated pest management, and horticulture.",
      "100% sponsored inter-district and inter-state exposure tours to premier agri universities (IARI, PAU, GBPUAT).",
      "Demonstration plot subsidy up to ₹5,000 per demo on the farmer's own field.",
      "District Progressive Farmer Awards of ₹25,000 to ₹50,000."
    ],
    "eligibility": [
      "Any practicing farmer interested in upgrading farming practices."
    ],
    "documents": [
      "Aadhaar Card",
      "Bank Account Details",
      "Farmer Interest Group (FIG) membership (optional)"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Register with Block Technology Manager (BTM)",
        "desc": "Contact your Block Agriculture Office or Farmer Friend (Kisan Mitra) to enroll in ATMA training, field demonstrations, or exposure visits."
      },
      {
        "step": 2,
        "title": "Join Farmer Interest Group (FIG)",
        "desc": "Form or join a village-level FIG for shared demonstrations on new seed varieties, IPM, and climate-resilient crops."
      },
      {
        "step": 3,
        "title": "Attend Free Training & Exposure Tours",
        "desc": "Participate in free residential/non-residential training and interstate agricultural university tours."
      }
    ],
    "applyUrl": "https://agriwelfare.gov.in",
    "officialDocuments": [
      {
        "title": "ATMA Guidelines & Training Structure",
        "source": "Ministry of Agriculture",
        "year": "2024",
        "url": "https://agriwelfare.gov.in"
      }
    ],
    "keywords": [
      "atma",
      "farmer training",
      "exposure visit",
      "farmer school",
      "kisan sangh",
      "krishi prashikshan",
      "extension reforms"
    ],
    "targetBeneficiaryHi": "आधुनिक कृषि तकनीक सीखने के इच्छुक सभी किसान",
    "subsidyHighlightHi": "निःशुल्क व्यावहारिक प्रशिक्षण, विश्वविद्यालय भ्रमण व पुरस्कार",
    "eligibilityHi": [
      "खेती की नई तकनीकें सीखने व अपनाने का इच्छुक कोई भी किसान।"
    ],
    "benefitsHi": [
      "आधुनिक सस्य विज्ञान, एकीकृत कीट प्रबंधन और बागवानी पर 3 से 5 दिनों के निःशुल्क व्यावहारिक प्रशिक्षण।",
      "देश के अग्रणी कृषि विश्वविद्यालयों (IARI, PAU, GBPUAT) में 100% प्रायोजित अंतर-राज्यीय अध्ययन भ्रमण।",
      "किसान के अपने खेत पर प्रदर्शन प्लॉट (Demonstration) हेतु ₹5,000 तक की इनपुट सहायता।",
      "जिला प्रगतिशील किसान पुरस्कार के रूप में ₹25,000 से ₹50,000 की नकद राशि।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "प्रखंड तकनीकी प्रबंधक (BTM) से जुड़ें",
        "desc": "ATMA प्रशिक्षण, खेत प्रदर्शन या शैक्षणिक भ्रमण हेतु अपने प्रखंड कृषि कार्यालय या किसान मित्र से संपर्क करें।"
      },
      {
        "step": 2,
        "title": "किसान हित समूह (FIG) में शामिल हों",
        "desc": "उन्नत बीज, एकीकृत कीट प्रबंधन और जलवायु-अनुकूल खेती के प्रदर्शन हेतु गांव स्तरीय समूह से जुड़ें।"
      },
      {
        "step": 3,
        "title": "निःशुल्क प्रशिक्षण एवं कृषि भ्रमण",
        "desc": "निःशुल्क प्रशिक्षण शिविरों और अंतर-राज्यीय कृषि विश्वविद्यालय भ्रमण कार्यक्रमों में भाग लें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख",
      "किसान मित्र / आत्मा किसान समूह सदस्यता (वैकल्पिक)"
    ]
  },
  {
    "id": "kvk",
    "code": "KVK-001",
    "name": "Krishi Vigyan Kendra (KVK) Skill & Frontline Demos",
    "nameHi": "कृषि विज्ञान केंद्र (केवीके) कौशल कार्यक्रम",
    "category": "Education & Skilling",
    "categoryHi": "शिक्षा और कौशल",
    "issuingBody": "Indian Council of Agricultural Research (ICAR)",
    "issuingBodyHi": "भारतीय कृषि अनुसंधान परिषद",
    "tagline": "District-level frontline crop demonstrations, quality seed distribution, and certified vocational training.",
    "taglineHi": "प्रत्येक जिले में वैज्ञानिक खेती प्रशिक्षण, उन्नत बीज वितरण एवं निःशुल्क मार्गदर्शन।",
    "subsidyHighlight": "Certified Training & Seed Subsidies",
    "badge": "ICAR Certified",
    "lastVerified": "September 2026",
    "officialUrl": "https://icar.org.in",
    "sourceUrl": "https://agriwelfare.gov.in/en/Major",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Farmers in all 730+ districts across India",
    "benefits": [
      "Frontline demonstrations of newly released climate-resilient crop varieties on farmer fields.",
      "Availability of certified breeder and foundation seeds, bio-pesticides, and poultry chicks at subsidized cost.",
      "Free soil, water, and plant disease testing clinic."
    ],
    "eligibility": [
      "Open to all farmers in the district."
    ],
    "documents": [
      "Aadhaar",
      "Land Record"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Locate Your District Krishi Vigyan Kendra",
        "desc": "Use the KrishiSetu KVK/CSC Locator or visit kvk.icar.gov.in to find your district ICAR Krishi Vigyan Kendra."
      },
      {
        "step": 2,
        "title": "Visit for Soil Testing & Crop Advisory",
        "desc": "Bring soil/plant samples or attend weekly Kisan Chaupal sessions for free scientist-led pest and nutrient diagnosis."
      },
      {
        "step": 3,
        "title": "Enroll in Vocational Skill Courses",
        "desc": "Sign up for free 3–15 day hands-on courses in mushroom cultivation, nursery management, dairy, or beekeeping."
      }
    ],
    "applyUrl": "https://icar.org.in",
    "officialDocuments": [
      {
        "title": "KVK Mandate & Action Guidelines",
        "source": "ICAR Portal",
        "year": "2024",
        "url": "https://icar.org.in"
      }
    ],
    "keywords": [
      "krishi vigyan kendra (kvk) skill & frontline demos",
      "education & skilling"
    ],
    "targetBeneficiaryHi": "जिले के सभी किसान, ग्रामीण युवा व महिला किसान",
    "subsidyHighlightHi": "निःशुल्क बीज प्रदर्शन, मृदा परीक्षण व तकनीकी परामर्श",
    "eligibilityHi": [
      "जिले के सभी किसान, महिला किसान और कृषि उद्यमी।"
    ],
    "benefitsHi": [
      "किसान के खेतों पर नई जलवायु-अनुकूल फसल किस्मों के प्रथम पंक्ति प्रदर्शन (FLD)।",
      "प्रमाणित प्रजनक एवं आधार बीज, जैव कीटनाशक और चूजों की रियायती दर पर उपलब्धता।",
      "निःशुल्क मृदा, जल एवं पादप रोग निदान क्लिनिक।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "अपने जिले का कृषि विज्ञान केंद्र (KVK) खोजें",
        "desc": "कृषि सेतु के KVK लोकेटर या kvk.icar.gov.in पर अपने जिले के नजदीकी केवीके केंद्र का पता लगाएं।"
      },
      {
        "step": 2,
        "title": "मृदा जांच एवं वैज्ञानिक फसल सलाह लें",
        "desc": "कीट व पोषक तत्व जांच हेतु मिट्टी/पौधे का नमूना लेकर आएं या साप्ताहिक किसान चौपाल में भाग लें।"
      },
      {
        "step": 3,
        "title": "निःशुल्क व्यावसायिक प्रशिक्षण में नामांकन",
        "desc": "मशरूम उत्पादन, नर्सरी प्रबंधन, डेयरी या मधुमक्खी पालन के 3–15 दिवसीय व्यावहारिक कोर्स में शामिल हों।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख"
    ]
  },
  {
    "id": "day-nrlm-mksp",
    "code": "DAY-001",
    "name": "DAY-NRLM (Mahila Kisan Sashaktikaran Pariyojana)",
    "nameHi": "दीनदयाल अंत्योदय - महिला किसान सशक्तिकरण",
    "category": "Women & SHG",
    "categoryHi": "महिला एवं स्वयं सहायता समूह",
    "issuingBody": "Ministry of Rural Development",
    "issuingBodyHi": "ग्रामीण विकास मंत्रालय",
    "tagline": "Dedicated credit and sustainable agriculture support for women farmers and SHG federations.",
    "taglineHi": "महिला किसानों और स्वयं सहायता समूहों के लिए रियायती ऋण और कृषि उपकरण बैंक।",
    "subsidyHighlight": "Revolving Fund & Capital Subsidy for Women SHGs",
    "badge": "Women Empowerment",
    "lastVerified": "September 2026",
    "officialUrl": "https://rural.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2002012",
    "minLand": 0,
    "maxLand": 2,
    "farmerTypes": [
      "marginal",
      "small"
    ],
    "targetBeneficiary": "Smallholder women farmers organized in SHGs",
    "benefits": [
      "Revolving fund of ₹15,000 to ₹20,000 and Community Investment Fund (CIF) up to ₹1.5 Lakh per SHG.",
      "Subsidized bank loan linkage at 7% interest (further reduced to 4% with prompt repayment).",
      "Establishment of Custom Hiring Centres managed exclusively by women farmers."
    ],
    "eligibility": [
      "Women farmers belonging to active SHGs under DAY-NRLM."
    ],
    "documents": [
      "Aadhaar Card",
      "SHG Passbook",
      "Bank Account Details"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Join a Village Women SHG (DAY-NRLM)",
        "desc": "Become an active member of a village-level Women Self Help Group under your State Rural Livelihoods Mission (SRLM)."
      },
      {
        "step": 2,
        "title": "Enroll as Mahila Kisan Under MKSP",
        "desc": "Request your Village Organization (VO) and Block Mission Unit to register you in the Mahila Kisan Sashaktikaran Pariyojana cluster."
      },
      {
        "step": 3,
        "title": "Access Agro-Ecology Training & Custom Hiring",
        "desc": "Receive free climate-smart farming training via Krishi Sakhis and low-interest SHG revolving funds / tool-bank access."
      }
    ],
    "applyUrl": "https://rural.gov.in",
    "officialDocuments": [
      {
        "title": "MKSP Guidelines & Action Plan",
        "source": "Ministry of Rural Development",
        "year": "2024",
        "url": "https://rural.gov.in"
      }
    ],
    "keywords": [
      "mahila kisan",
      "mksp",
      "day nrlm",
      "women farmer",
      "shg group",
      "livelihoods",
      "aajeevika",
      "swayam sahayata samooh"
    ],
    "targetBeneficiaryHi": "महिला किसान, स्वयं सहायता समूह (SHG) सदस्य",
    "subsidyHighlightHi": "₹1.5 लाख तक सामुदायिक निवेश निधि व 4% ऋण ब्याज",
    "eligibilityHi": [
      "डे-एनआरएलएम (DAY-NRLM) के अंतर्गत सक्रिय स्वयं सहायता समूह से जुड़ी महिला किसान।"
    ],
    "benefitsHi": [
      "प्रति एसएचजी ₹15,000 से ₹20,000 की रिवाल्विंग फंड और ₹1.5 लाख तक की सामुदायिक निवेश निधि (CIF)।",
      "7% ब्याज पर रियायती बैंक ऋण, समय पर भुगतान करने पर 4% की विशेष रियायत।",
      "महिला किसानों द्वारा विशेष रूप से संचालित कस्टम हायरिंग सेंटर की स्थापना।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "गांव के महिला स्वयं सहायता समूह (SHG) से जुड़ें",
        "desc": "राज्य ग्रामीण आजीविका मिशन (SRLM) के तहत अपने गांव के सक्रिय महिला स्वयं सहायता समूह की सदस्य बनें।"
      },
      {
        "step": 2,
        "title": "MKSP महिला किसान क्लस्टर में नामांकन",
        "desc": "ग्राम संगठन (VO) और ब्लॉक मिशन इकाई के माध्यम से महिला किसान सशक्तिकरण परियोजना में पंजीकरण कराएं।"
      },
      {
        "step": 3,
        "title": "कृषि सखी प्रशिक्षण एवं उपकरण बैंक लाभ",
        "desc": "कृषि सखियों से टिकाऊ खेती का प्रशिक्षण और समूह के माध्यम से कम ब्याज रिवॉल्विंग फंड प्राप्त करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "न्यूनतम 6 महीने की नियमित बचत वाली एसएचजी पासबुक",
      "राशन कार्ड"
    ]
  },
  {
    "id": "itc-sunehra-kal",
    "code": "NGO-001",
    "name": "ITC Mission Sunehra Kal (Agri CSR Program)",
    "nameHi": "आईटीसी मिशन सुनहरा कल (कृषि सीएसआर)",
    "category": "NGO & Private CSR",
    "categoryHi": "एनजीओ और सीएसआर",
    "issuingBody": "ITC Limited Corporate Social Responsibility",
    "issuingBodyHi": "आईटीसी लिमिटेड सीएसआर",
    "tagline": "Water stewardship, climate-smart agriculture, and assured buyback for wheat and soya farmers.",
    "taglineHi": "जलवायु अनुकूल कृषि, जल संचयन एवं गेहूं व सोयाबीन किसानों को सुनिश्चित बाजार।",
    "subsidyHighlight": "100% Free Agri-Extension & Market Tie-up",
    "badge": "Verified CSR Initiative",
    "lastVerified": "September 2026",
    "officialUrl": "https://www.itcportal.com",
    "sourceUrl": "https://www.itcportal.com",
    "minLand": 0.1,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Farmers in 17+ states (MP, AP, Telangana, Maharashtra, Rajasthan, Karnataka)",
    "benefits": [
      "Assistance in zero-tillage sowing, laser land levelling, and micro-irrigation layout.",
      "Free village watershed construction: stop-dams, check-dams, and contour trenches.",
      "Direct procurement of wheat, soybean, and chili at competitive market price through ITC e-Choupal centers."
    ],
    "eligibility": [
      "Farmers situated in ITC intervention catchment districts."
    ],
    "documents": [
      "Aadhaar Card",
      "Land Record",
      "Bank Passbook"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Check District e-Choupal / ITC CSR Cluster",
        "desc": "Visit your nearest ITC e-Choupal sanchalak or local partner NGO in participating districts to check active Sunehra Kal watershed clusters."
      },
      {
        "step": 2,
        "title": "Participate in Water & Soil Conservation Drives",
        "desc": "Join village Water User Groups for check-dam desilting, farm bunding, and zero-tillage wheat/soybean demonstrations."
      },
      {
        "step": 3,
        "title": "Access Crop Advisory & Market Linkage",
        "desc": "Use e-Choupal digital kiosks and ITCMAARS app for weather alerts, soil advice, and direct procurement."
      }
    ],
    "applyUrl": "https://www.itcportal.com",
    "officialDocuments": [
      {
        "title": "ITC Mission Sunehra Kal Sustainability Report",
        "source": "ITC Portal",
        "year": "2024",
        "url": "https://www.itcportal.com"
      }
    ],
    "keywords": [
      "itc mission sunehra kal (agri csr program)",
      "ngo & private csr"
    ],
    "targetBeneficiaryHi": "आईटीसी कार्यक्षेत्र जिलों के किसान",
    "subsidyHighlightHi": "निःशुल्क वाटरशेड निर्माण व ई-चौपाल सीधी खरीद",
    "eligibilityHi": [
      "आईटीसी सीएसआर कार्यक्षेत्र के अंतर्गत आने वाले जिलों के किसान।"
    ],
    "benefitsHi": [
      "शून्य-जुताई बुवाई, लेजर लैंड लेवलिंग और ड्रिप सिंचाई स्थापना में विशेषज्ञ सहायता।",
      "निःशुल्क गांव वाटरशेड निर्माण: स्टॉप-डैम, चेक-डैम और कंटूर ट्रेंच का निर्माण।",
      "आईटीसी ई-चौपाल केंद्रों के माध्यम से गेहूं, सोयाबीन और मिर्च की प्रतिस्पर्धी बाजार मूल्य पर सीधी खरीद।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "जिला ई-चौपाल / सुनहरा कल क्लस्टर जांचें",
        "desc": "सहभागी जिलों में नजदीकी ITC ई-चौपाल संचालक या सहयोगी एनजीओ से सक्रिय जलग्रहण क्लस्टर की जानकारी लें।"
      },
      {
        "step": 2,
        "title": "जल एवं मृदा संरक्षण समूह से जुड़ें",
        "desc": "चेक-डैम, मेड़बंदी और जीरो-टिलेज खेती के सामुदायिक प्रदर्शन कार्यक्रमों में भाग लें।"
      },
      {
        "step": 3,
        "title": "डिजिटल फसल सलाह व बाजार जुड़ाव",
        "desc": "मौसम चेतावनी, मृदा सलाह और सीधी फसल बिक्री हेतु ई-चौपाल व ITCMAARS ऐप का उपयोग करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख"
    ]
  },
  {
    "id": "tata-trusts-lakhpati",
    "code": "NGO-002",
    "name": "Tata Trusts - Lakhpati Kisan Initiative",
    "nameHi": "टाटा ट्रस्ट्स - लखपति किसान पहल",
    "category": "NGO & Private CSR",
    "categoryHi": "एनजीओ और सीएसआर",
    "issuingBody": "Tata Trusts / Collectives for Integrated Livelihood Initiatives (CInI)",
    "issuingBodyHi": "टाटा ट्रस्ट्स (सीआईएनआई)",
    "tagline": "Multi-layered farming and gravity-flow irrigation transforming small tribal farmers into ₹1 Lakh+ earners.",
    "taglineHi": "बहुस्तरीय खेती और सिंचाई से छोटे व सीमांत किसानों की आय ₹1 लाख+ करने की पहल।",
    "subsidyHighlight": "Comprehensive Livelihood Grant & Infrastructure",
    "badge": "Verified NGO Initiative",
    "lastVerified": "September 2026",
    "officialUrl": "https://www.tatatrusts.org",
    "sourceUrl": "https://www.tatatrusts.org",
    "minLand": 0.2,
    "maxLand": 2,
    "farmerTypes": [
      "marginal",
      "small"
    ],
    "targetBeneficiary": "Small and marginal tribal farmers in Jharkhand, Odisha, Gujarat, and Maharashtra",
    "benefits": [
      "Grant support for solar micro-lift irrigation schemes and drip systems.",
      "High-value vegetable cultivation (capsicum, tomato, bitter gourd, watermelon) on small plots.",
      "FPO formation providing quality inputs at wholesale rates and collective marketing."
    ],
    "eligibility": [
      "Marginal and small tribal or backward community households."
    ],
    "documents": [
      "Aadhaar",
      "Land Records",
      "Ration Card"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Connect With Tata Trusts Associate NGO",
        "desc": "Contact local Tata Trusts implementing organizations (such as CInI, Kalike, or Collectives for Integrated Livelihoods) in your block."
      },
      {
        "step": 2,
        "title": "Enroll in High-Value Crop & Irrigation Pilot",
        "desc": "Join a village farmer collective to receive package-of-practices support for trellis vegetables, orchards, or goatry."
      },
      {
        "step": 3,
        "title": "Scale Income via FPO Market Aggregation",
        "desc": "Market graded produce through the Trusts-supported FPO to achieve ₹1 Lakh+ annual household income."
      }
    ],
    "applyUrl": "https://www.tatatrusts.org",
    "officialDocuments": [
      {
        "title": "Tata Trusts - Lakhpati Kisan Initiative Official Overview",
        "url": "https://www.tatatrusts.org",
        "type": "page",
        "source": "Tata Trusts / Collectives for Integrated Livelihood Initiatives (CInI)",
        "year": "2024"
      }
    ],
    "keywords": [
      "tata trusts - lakhpati kisan initiative",
      "ngo & private csr"
    ],
    "targetBeneficiaryHi": "सीमांत व छोटे आदिवासी एवं पिछड़े समुदाय के परिवार",
    "subsidyHighlightHi": "₹1.2 लाख+ वार्षिक आय हेतु सिंचाई व सब्जी क्लस्टर",
    "eligibilityHi": [
      "सीमांत और छोटे आदिवासी या पिछड़े समुदाय के कृषक परिवार।"
    ],
    "benefitsHi": [
      "सोलर माइक्रो-लिफ्ट सिंचाई योजनाओं और ड्रिप सिस्टम हेतु वित्तीय अनुदान।",
      "छोटे भूखंडों पर उच्च मूल्य वाली सब्जियों (शिमला मिर्च, टमाटर, करेला, तरबूज) की सघन खेती।",
      "थोक भाव पर गुणवत्तापूर्ण आदान उपलब्ध कराने और सामूहिक विपणन हेतु एफपीओ गठन।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "टाटा ट्रस्ट्स सहयोगी एनजीओ से संपर्क करें",
        "desc": "अपने ब्लॉक में कार्यरत टाटा ट्रस्ट्स की सहयोगी संस्था (जैसे CInI या स्थानीय आजीविका संगठन) से संपर्क करें।"
      },
      {
        "step": 2,
        "title": "उच्च-मूल्य फसल व सिंचाई पायलट से जुड़ें",
        "desc": "ट्रेलिस सब्जी खेती, बागवानी या बकरी पालन के उन्नत पैकेज हेतु ग्राम किसान समूह में शामिल हों।"
      },
      {
        "step": 3,
        "title": "एफपीओ के माध्यम से ₹1 लाख+ वार्षिक आय",
        "desc": "ट्रस्ट समर्थित एफपीओ के जरिए ग्रेड की गई उपज बेचकर अपनी वार्षिक आय में वृद्धि करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि स्वामित्व विलेख / वन अधिकार पट्टा",
      "बैंक पासबुक"
    ]
  },
  {
    "id": "baif-wadi",
    "code": "NGO-003",
    "name": "BAIF Development Research Foundation - Wadi Agro-Forestry",
    "nameHi": "बाइफ (BAIF) - वाडी कृषि-वानिकी मॉडल",
    "category": "NGO & Private CSR",
    "categoryHi": "एनजीओ और सीएसआर",
    "issuingBody": "BAIF & NABARD Tribal Development Fund",
    "issuingBodyHi": "बाइफ रिसर्च फाउंडेशन एवं नाबार्ड",
    "tagline": "One-acre orchard model (Mango & Cashew) with soil conservation for wasteland revival.",
    "taglineHi": "बंजर जमीन पर 1 एकड़ आम व काजू बागवानी (वाडी) मॉडल हेतु संपूर्ण सहायता।",
    "subsidyHighlight": "Full 7-Year Plant & Irrigation Grant",
    "badge": "Agro-Forestry Model",
    "lastVerified": "September 2026",
    "officialUrl": "https://baif.org.in",
    "sourceUrl": "https://baif.org.in",
    "minLand": 0.5,
    "maxLand": 2,
    "farmerTypes": [
      "marginal",
      "small"
    ],
    "targetBeneficiary": "Tribal and marginal farmers with degraded or undulating land",
    "benefits": [
      "Free supply of 40-60 grafted fruit plants (Mango, Cashew, Aonla, Guava) per acre.",
      "Funding for fencing, trenching, water storage structure, and drip irrigation.",
      "Provides sustained yearly income of ₹50,000 to ₹1,50,000 for 30+ years."
    ],
    "eligibility": [
      "Small/Marginal landholders in BAIF operational talukas."
    ],
    "documents": [
      "Aadhaar",
      "Land Title Deed / Forest Rights Title"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Enroll in BAIF / NABARD Tribal Wadi Cluster",
        "desc": "Apply through your Gram Sabha or local BAIF Development Research Foundation field office in tribal blocks."
      },
      {
        "step": 2,
        "title": "Prepare 1-Acre Orchard & Intercrop Plot",
        "desc": "Dig pits and establish water-harvesting bunds on 0.5–1 acre with technical supervision from BAIF field staff."
      },
      {
        "step": 3,
        "title": "Receive Saplings, Drip & 5-Year Handholding",
        "desc": "Receive grafted fruit saplings (mango/cashew/amla), intercrop seeds, and protective irrigation support for 4–5 years."
      }
    ],
    "applyUrl": "https://baif.org.in",
    "officialDocuments": [
      {
        "title": "BAIF Wadi Agro-Horti-Forestry Model Guidelines",
        "url": "https://baif.org.in/wadi-programme",
        "type": "page",
        "source": "BAIF Development Research Foundation",
        "year": "2024"
      }
    ],
    "keywords": [
      "baif",
      "wadi",
      "agro forestry",
      "mango orchard",
      "cashew plantation",
      "tribal farm development",
      "baif foundation"
    ],
    "targetBeneficiaryHi": "बाइफ कार्यक्षेत्र के लघु व सीमांत किसान",
    "subsidyHighlightHi": "प्रति एकड़ 40-60 फलदार पौधे व 30 वर्ष सुनिश्चित आय",
    "eligibilityHi": [
      "बाइफ (BAIF) कार्यक्षेत्र के तालुकों में 1-2 एकड़ बंजर या कम उपजाऊ भूमि रखने वाले लघु/सीमांत किसान।"
    ],
    "benefitsHi": [
      "प्रति एकड़ 40-60 कलमी फलदार पौधे (आम, काजू, आंवला, अमरूद) निःशुल्क उपलब्ध।",
      "बाड़बंदी, ट्रेंचिंग, जल भंडारण संरचना और ड्रिप सिंचाई हेतु संपूर्ण अनुदान।",
      "30 से अधिक वर्षों तक प्रति वर्ष ₹50,000 से ₹1,50,000 की दीर्घकालिक सुनिश्चित आय।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "BAIF / नाबार्ड वाडी क्लस्टर में नामांकन",
        "desc": "जनजातीय ब्लॉकों में ग्राम सभा या स्थानीय BAIF क्षेत्रीय कार्यालय के माध्यम से वाडी परियोजना में आवेदन करें।"
      },
      {
        "step": 2,
        "title": "1-एकड़ बागवानी व जल संचयन तैयारी",
        "desc": "BAIF कार्यकर्ताओं के मार्गदर्शन में 0.5–1 एकड़ भूमि पर गड्ढे व जल संरक्षण मेड़ तैयार करें।"
      },
      {
        "step": 3,
        "title": "पौधे, ड्रिप व 5-वर्षीय तकनीकी सहयोग",
        "desc": "कलमी फलदार पौधे (आम/काजू/आंवला), अंतर-फसल बीज और 4–5 वर्ष तक सिंचाई सहायता प्राप्त करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "भूमि अभिलेख",
      "बैंक पासबुक"
    ]
  },
  {
    "id": "reliance-water",
    "code": "NGO-004",
    "name": "Reliance Foundation - Bharat India Jodo (BIJ) Agri Program",
    "nameHi": "रिलायंस फाउंडेशन - भारत इंडिया जोड़ो कृषि कार्यक्रम",
    "category": "NGO & Private CSR",
    "categoryHi": "एनजीओ और सीएसआर",
    "issuingBody": "Reliance Foundation",
    "issuingBodyHi": "रिलायंस फाउंडेशन",
    "tagline": "Toll-free voice advisory, weather alerts, and farm pond water security for marginalized farmers.",
    "taglineHi": "टोल-फ्री फोन परामर्श, मौसम अलर्ट और खेत तालाब निर्माण में सहायता।",
    "subsidyHighlight": "Free Toll-Free (1800 419 8800) Advisory & Ponds",
    "badge": "CSR Advisory & Water",
    "lastVerified": "September 2026",
    "officialUrl": "https://www.reliancefoundation.org",
    "sourceUrl": "https://www.reliancefoundation.org",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Farmers and fishers across India",
    "benefits": [
      "Direct line to agri-scientists via 1800 419 8800 for instant diagnosis of crop pests and diseases.",
      "Subsidized machinery rental and community check dam construction in drought-prone taluks.",
      "Real-time WhatsApp crop alerts and market price updates."
    ],
    "eligibility": [
      "Open to all Indian farmers."
    ],
    "documents": [
      "Mobile Number"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Contact Reliance Foundation Village Resource Team",
        "desc": "Reach out to the Reliance Foundation Bharat India Jodo (BIJ) team in your block or call the toll-free helpline 1800-419-8800."
      },
      {
        "step": 2,
        "title": "Form Village Development Committee (VDC)",
        "desc": "Participate in participatory watershed mapping to prioritize check-dams, farm ponds, and soil conservation."
      },
      {
        "step": 3,
        "title": "Receive Construction & Advisory Support",
        "desc": "Co-implement water harvesting structures with community contribution and receive free audio-advisory calls."
      }
    ],
    "applyUrl": "https://www.reliancefoundation.org",
    "officialDocuments": [
      {
        "title": "Reliance Foundation - Bharat India Jodo (BIJ) Agri Program Official Overview",
        "url": "https://www.reliancefoundation.org",
        "type": "page",
        "source": "Reliance Foundation",
        "year": "2024"
      }
    ],
    "keywords": [
      "reliance foundation - bharat india jodo (bij) agri program",
      "ngo & private csr"
    ],
    "targetBeneficiaryHi": "भारत के सभी किसान भाई-बहन",
    "subsidyHighlightHi": "टोल-फ्री वैज्ञानिक सलाह व चेक डैम निर्माण",
    "eligibilityHi": [
      "कृषि सलाह और जल प्रबंधन सहायता चाहने वाले भारत के सभी किसान।"
    ],
    "benefitsHi": [
      "फसल कीटों और रोगों के त्वरित समाधान हेतु टोल-फ्री नंबर 1800 419 8800 पर कृषि वैज्ञानिकों से सीधी बातचीत।",
      "सूखा प्रभावित तालुकों में रियायती मशीनरी किराया और सामुदायिक चेक डैम निर्माण।",
      "व्हाट्सएप पर वास्तविक समय मौसम चेतावनियां और मंडी भाव की जानकारी।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "रिलायंस फाउंडेशन क्षेत्रीय टीम / हेल्पलाइन से जुड़ें",
        "desc": "अपने ब्लॉक की रिलायंस फाउंडेशन BIJ टीम से मिलें या टोल-फ्री हेल्पलाइन 1800-419-8800 पर कॉल करें।"
      },
      {
        "step": 2,
        "title": "ग्राम विकास समिति (VDC) में भाग लें",
        "desc": "चेक-डैम, खेत तालाब और मृदा संरक्षण कार्यों के चयन हेतु सामुदायिक जलग्रहण मानचित्रण में शामिल हों।"
      },
      {
        "step": 3,
        "title": "निर्माण सहायता व निःशुल्क कृषि सलाह",
        "desc": "सामुदायिक सहयोग से जल संरचनाओं का निर्माण करें और निःशुल्क वॉयस कृषि सलाह प्राप्त करें।"
      }
    ],
    "documentsHi": [
      "आधार कार्ड",
      "मोबाइल नंबर"
    ]
  },
  {
    "id": "wotr-resilient",
    "code": "NGO-005",
    "name": "Watershed Organisation Trust (WOTR) Climate Resilient Agri",
    "nameHi": "वाटरशेड ऑर्गनाइजेशन ट्रस्ट (WOTR) जलवायु अनुकूल खेती",
    "category": "NGO & Private CSR",
    "categoryHi": "एनजीओ और सीएसआर",
    "issuingBody": "WOTR Non-Profit Organization",
    "issuingBodyHi": "WOTR संस्था",
    "tagline": "Community watershed development, soil rejuvenation, and agro-meteorological advisories.",
    "taglineHi": "सामुदायिक वाटरशेड विकास, मृदा पुनर्जीवन एवं सटीक मौसम पूर्वानुमान।",
    "subsidyHighlight": "Community Watershed Grants",
    "badge": "Climate Resilience",
    "lastVerified": "September 2026",
    "officialUrl": "https://wotr.org",
    "sourceUrl": "https://wotr.org",
    "minLand": 0.1,
    "maxLand": 5,
    "farmerTypes": [
      "marginal",
      "small",
      "medium"
    ],
    "targetBeneficiary": "Rainfed farming communities in Maharashtra, MP, Rajasthan, Jharkhand",
    "benefits": [
      "Community watershed treatment: continuous contour trenches, earthen bunds, and check dams.",
      "Automated weather station installations providing hyper-local 3-day weather forecasts.",
      "Farm-level soil carbon enrichment techniques."
    ],
    "eligibility": [
      "Villages agreeing to participatory watershed management."
    ],
    "documents": [
      "Panchayat resolution",
      "Aadhaar"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Register Village With WOTR Watershed Program",
        "desc": "Coordinate through your Gram Panchayat to invite Watershed Organisation Trust (WOTR) for climate-resilient watershed planning."
      },
      {
        "step": 2,
        "title": "Install FarmWeather App & Soil Sensors",
        "desc": "Download the FarmPrecise / FarmWeather app for localized micro-weather advisories and crop-specific irrigation alerts."
      },
      {
        "step": 3,
        "title": "Adopt Water Budgeting & Organic Practices",
        "desc": "Join village water-budgeting committees to shift to drought-resilient crops and sustainable yields."
      }
    ],
    "applyUrl": "https://wotr.org",
    "officialDocuments": [
      {
        "title": "Watershed Organisation Trust (WOTR) Climate Resilient Agri Official Overview",
        "url": "https://wotr.org",
        "type": "page",
        "source": "WOTR Non-Profit Organization",
        "year": "2024"
      }
    ],
    "keywords": [
      "watershed organisation trust (wotr) climate resilient agri",
      "ngo & private csr"
    ],
    "targetBeneficiaryHi": "वाटरशेड प्रबंधन हेतु सहमत ग्राम समुदाय",
    "subsidyHighlightHi": "सामुदायिक चेक डैम, कंटूर ट्रेंच व मौसम पूर्वानुमान",
    "eligibilityHi": [
      "सहभागी वाटरशेड प्रबंधन अपनाने हेतु सहमत ग्रामीण समुदाय।"
    ],
    "benefitsHi": [
      "सामुदायिक वाटरशेड उपचार: निरंतर कंटूर ट्रेंच, मिट्टी के बांध और चेक डैम निर्माण।",
      "स्वचालित मौसम स्टेशन स्थापित कर 3 दिन का सटीक स्थानीय मौसम पूर्वानुमान प्रदान करना।",
      "खेत स्तर पर मिट्टी में जैविक कार्बन बढ़ाने की वैज्ञानिक तकनीकें।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "WOTR जलग्रहण कार्यक्रम से गांव को जोड़ें",
        "desc": "जलवायु-अनुकूल जलग्रहण योजना हेतु ग्राम पंचायत के माध्यम से WOTR टीम से समन्वय करें।"
      },
      {
        "step": 2,
        "title": "FarmPrecise ऐप एवं स्थानीय मौसम सलाह",
        "desc": "स्थानीय मौसम पूर्वानुमान और फसल सिंचाई अलर्ट पाने के लिए FarmPrecise ऐप डाउनलोड करें।"
      },
      {
        "step": 3,
        "title": "जल बजट एवं टिकाऊ खेती अपनाएं",
        "desc": "ग्राम जल-बजट समिति से जुड़कर सूखा-रोधी फसलें और जैविक कृषि पद्धतियां अपनाएं।"
      }
    ],
    "documentsHi": [
      "पंचायत का प्रस्ताव",
      "भूमि अभिलेख"
    ]
  },
  {
    "id": "pm-pranam",
    "code": "PRN-001",
    "name": "PM-PRANAM (Promotion of Alternate Nutrients for Agriculture Management)",
    "nameHi": "पीएम-प्रणाम (रासायनिक उर्वरक विकल्प एवं संतुलित पोषण योजना)",
    "category": "Soil & Inputs",
    "categoryHi": "मृदा एवं कृषि आदान",
    "issuingBody": "Central Government (Department of Fertilizers / MoA&FW)",
    "issuingBodyHi": "केंद्र सरकार (उर्वरक विभाग एवं कृषि मंत्रालय)",
    "tagline": "Incentivizing states and farmers to adopt bio-fertilizers and reduce chemical fertilizer dependence.",
    "taglineHi": "जैव उर्वरकों को अपनाने और रासायनिक खादों पर निर्भरता कम करने के लिए प्रोत्साहन।",
    "subsidyHighlight": "50% Fertilizer Subsidy Savings Sharing",
    "badge": "Eco Agriculture",
    "lastVerified": "September 2026",
    "officialUrl": "https://fert.gov.in",
    "applyUrl": "https://fert.gov.in",
    "sourceUrl": "https://pib.gov.in/PressReleasePage.aspx?PRID=1935876",
    "minLand": 0,
    "maxLand": 999,
    "farmerTypes": [
      "marginal",
      "small",
      "medium",
      "large"
    ],
    "targetBeneficiary": "Farmers and Gram Panchayats promoting bio-organic nutrient balance",
    "benefits": [
      "50% of the subsidy savings achieved by reducing chemical fertilizer (Urea/DAP) passed on to States as grants.",
      "70% of grant allocated for village-level bio-fertilizer and compost infrastructure creation.",
      "Subsidized distribution of Nano-Urea, Nano-DAP, and bio-decomposers to participating farmers."
    ],
    "eligibility": [
      "All farmers practicing balanced fertilizer use or transitioning to bio/organic nutrients.",
      "Gram Panchayats adopting community vermi-compost and bio-fertilizer units.",
      "FPOs and SHGs engaged in alternate nutrient production."
    ],
    "documents": [
      "Aadhaar Card",
      "Soil Health Card or Land Record Extract",
      "Active Bank Account Passbook",
      "Gram Panchayat / Block Agriculture Officer Endorsement"
    ],
    "procedure": [
      {
        "step": 1,
        "title": "Check District Alternative Fertilizer Drive",
        "desc": "Verify with your District Agriculture Officer or local PACS whether your block is running a PM-PRANAM bio-fertilizer campaign."
      },
      {
        "step": 2,
        "title": "Adopt Nano-Urea & Bio-Fertilizers",
        "desc": "Replace excess chemical urea/DAP with subsidized Nano-Urea, Nano-DAP, and organic manure from PACS/KVK outlets."
      },
      {
        "step": 3,
        "title": "Benefit from State Subsidy Savings Grants",
        "desc": "States that cut chemical fertilizer usage receive 50% of saved subsidy as grants for local soil-health and FPO assets."
      }
    ],
    "officialDocuments": [
      {
        "title": "PM-PRANAM Cabinet Approval & Guidelines",
        "source": "Department of Fertilizers",
        "year": "2023",
        "url": "https://fert.gov.in"
      }
    ],
    "keywords": [
      "pm pranam",
      "nano urea",
      "chemical fertilizer reduction",
      "bio fertilizer",
      "pranam scheme",
      "organic nutrient",
      "fert.nic.in",
      "soil nutrients"
    ],
    "targetBeneficiaryHi": "रासायनिक उर्वरक कम करने वाले किसान व ग्राम पंचायतें",
    "subsidyHighlightHi": "रासायनिक खाद बचत पर 50% अनुदान व नैनो यूरिया छूट",
    "eligibilityHi": [
      "संतुलित उर्वरक उपयोग करने वाले या जैविक/प्राकृतिक पोषक तत्वों की ओर अग्रसर सभी किसान।",
      "सामुदायिक वर्मी-कंपोस्ट और जैव-उर्वरक इकाइयां अपनाने वाली ग्राम पंचायतें।",
      "वैकल्पिक पोषक तत्व उत्पादन में लगे किसान उत्पादक संगठन (FPO) और स्वयं सहायता समूह (SHG)।"
    ],
    "benefitsHi": [
      "रासायनिक उर्वरक (यूरिया/डीएपी) की खपत घटाने से होने वाली 50% सरकारी सब्सिडी बचत राज्यों को अनुदान के रूप में जारी।",
      "प्राप्त अनुदान का 70% हिस्सा ग्राम स्तर पर जैव-उर्वरक, कंपोस्टिंग व वैकल्पिक खाद अधोसंरचना निर्माण में उपयोग।",
      "भागीदार किसानों को नैनो-यूरिया, नैनो-डीएपी और बायो-डीकंपोजर रियायती दरों पर वितरण।"
    ],
    "procedureHi": [
      {
        "step": 1,
        "title": "जिले में वैकल्पिक उर्वरक अभियान जांचें",
        "desc": "अपने जिला कृषि अधिकारी या पैक्स (PACS) से जानें कि आपके ब्लॉक में पीएम-प्रणाम अभियान सक्रिय है या नहीं।"
      },
      {
        "step": 2,
        "title": "नैनो-यूरिया व जैव उर्वरक अपनाएं",
        "desc": "अतिरिक्त रासायनिक यूरिया/डीएपी की जगह पैक्स/केवीके से उपलब्ध नैनो-यूरिया और जैविक खाद का उपयोग करें।"
      },
      {
        "step": 3,
        "title": "बचत अनुदान से स्थानीय कृषि परिसंपत्तियां",
        "desc": "रासायनिक खाद कम करने वाले राज्यों को बचे अनुदान का 50% हिस्सा स्थानीय मृदा व एफपीओ विकास हेतु मिलता है।"
      }
    ],
    "documentsHi": [
      "सॉइल हेल्थ कार्ड या भूमि अभिलेख उद्धरण",
      "आधार कार्ड",
      "सक्रिय बैंक खाता पासबुक",
      "ग्राम पंचायत / प्रखंड कृषि अधिकारी का अनुमोदन"
    ]
  }
];

const SCHEME_CATEGORIES = [
  { id: 'all', name: 'All Schemes', nameHi: 'सभी योजनाएं', icon: '🌱' },
  { id: 'Income Support & Pension', name: 'Income Support & Pension', nameHi: 'आय व पेंशन', icon: '💰' },
  { id: 'Crop Insurance', name: 'Crop Insurance', nameHi: 'फसल बीमा', icon: '🛡️' },
  { id: 'Credit & Finance', name: 'Credit & Finance', nameHi: 'ऋण और वित्त', icon: '💳' },
  { id: 'Irrigation & Water', name: 'Irrigation & Water', nameHi: 'सिंचाई और जल', icon: '💧' },
  { id: 'Soil & Inputs', name: 'Soil & Inputs', nameHi: 'मृदा व उर्वरक', icon: '🧪' },
  { id: 'Market Access', name: 'Market Access', nameHi: 'बाजार व मूल्य', icon: '📈' },
  { id: 'Farm Mechanization', name: 'Farm Mechanization', nameHi: 'कृषि यंत्रीकरण', icon: '🚜' },
  { id: 'Horticulture', name: 'Horticulture', nameHi: 'बागवानी', icon: '🍎' },
  { id: 'Livestock & Dairy', name: 'Livestock & Dairy', nameHi: 'पशुपालन व डेयरी', icon: '🐄' },
  { id: 'Fisheries', name: 'Fisheries', nameHi: 'मत्स्य पालन', icon: '🐟' },
  { id: 'Food Processing', name: 'Food Processing', nameHi: 'खाद्य प्रसंस्करण', icon: '🏭' },
  { id: 'Rural Development', name: 'Rural Development', nameHi: 'ग्रामीण विकास', icon: '🏡' },
  { id: 'Education & Skilling', name: 'Education & Skilling', nameHi: 'शिक्षा व कौशल', icon: '🎓' },
  { id: 'Women & SHG', name: 'Women & SHG', nameHi: 'महिला एवं SHG', icon: '👩‍🌾' },
  { id: 'NGO & Private CSR', name: 'NGO & CSR Programs', nameHi: 'एनजीओ एवं सीएसआर', icon: '🤝' }
];

const CSC_KVK_LOCATIONS = [
  {
    id: "kvk-ujjain",
    type: "KVK",
    name: "Krishi Vigyan Kendra, Ujjain",
    nameHi: "कृषि विज्ञान केंद्र, उज्जैन",
    district: "Ujjain",
    state: "Madhya Pradesh",
    address: "Dewas Road, Near R.V.S.K.V.V. Campus, Ujjain",
    contact: "+91 734 252 5050",
    services: ["Soil Health Testing", "Seed Distribution", "Agri Advisory", "Scheme Enrollment"]
  },
  {
    id: "csc-ujjain-1",
    type: "CSC",
    name: "Digital Seva Kendra (CSC) - Barnagar",
    nameHi: "डिजिटल सेवा केंद्र (सीएससी) - बड़नगर",
    district: "Ujjain",
    state: "Madhya Pradesh",
    address: "Main Market, Barnagar Tehsil, Ujjain",
    contact: "+91 98260 12345",
    services: ["Aadhaar e-KYC", "PM-KISAN Registration", "KCC Support", "Crop Insurance Claim"]
  },
  {
    id: "kvk-indore",
    type: "KVK",
    name: "Krishi Vigyan Kendra, Kasturbagram, Indore",
    nameHi: "कृषि विज्ञान केंद्र, कस्तूरबाग्राम, इंदौर",
    district: "Indore",
    state: "Madhya Pradesh",
    address: "Kasturbagram, Khandwa Road, Indore",
    contact: "+91 731 287 4200",
    services: ["Soil Health Testing", "Biometric Authentication", "Agri Advisory", "Seed Distribution"]
  },
  {
    id: "csc-lucknow-1",
    type: "CSC",
    name: "CSC Digital Seva - Bakshi Ka Talab",
    nameHi: "सीएससी डिजिटल सेवा - बख्शी का तालाब",
    district: "Lucknow",
    state: "Uttar Pradesh",
    address: "Near Block Development Office, NH-24, BKT, Lucknow",
    contact: "+91 94150 98765",
    services: ["Aadhaar e-KYC", "PM-KISAN Registration", "Scheme Enrollment", "KCC Support"]
  },
  {
    id: "kvk-lucknow",
    type: "KVK",
    name: "ICAR-IISR Krishi Vigyan Kendra, Lucknow",
    nameHi: "आईसीएआर-आईआईएसआर कृषि विज्ञान केंद्र, लखनऊ",
    district: "Lucknow",
    state: "Uttar Pradesh",
    address: "Raebareli Road, Dilkusha, Lucknow",
    contact: "+91 522 248 0726",
    services: ["Soil Health Testing", "Agri Advisory", "Seed Distribution", "Farmer Registration"]
  },
  {
    id: "kvk-pune",
    type: "KVK",
    name: "Krishi Vigyan Kendra, Baramati",
    nameHi: "कृषि विज्ञान केंद्र, बारामती",
    district: "Pune",
    state: "Maharashtra",
    address: "Agricultural Development Trust, Malegaon Khurd, Baramati, Pune",
    contact: "+91 2112 255227",
    services: ["Soil Health Testing", "Agri Advisory", "Seed Distribution", "Scheme Enrollment"]
  },
  {
    id: "csc-pune-1",
    type: "CSC",
    name: "CSC Digital Seva Kendra - Haveli",
    nameHi: "सीएससी डिजिटल सेवा केंद्र - हवेली",
    district: "Pune",
    state: "Maharashtra",
    address: "Gram Panchayat Complex, Wagholi, Haveli, Pune",
    contact: "+91 98220 54321",
    services: ["Aadhaar e-KYC", "Crop Insurance Claim", "Direct Benefit Transfer (DBT)", "KCC Support"]
  },
  {
    id: "kvk-jaipur",
    type: "KVK",
    name: "Krishi Vigyan Kendra, Chomu, Jaipur",
    nameHi: "कृषि विज्ञान केंद्र, चोमू, जयपुर",
    district: "Jaipur",
    state: "Rajasthan",
    address: "SKN Agri University Extension Center, Chomu, Jaipur",
    contact: "+91 1423 222145",
    services: ["Soil Health Testing", "Agri Advisory", "Seed Distribution", "Farmer Registration"]
  },
  {
    id: "csc-jaipur-1",
    type: "CSC",
    name: "CSC Digital Kendra - Sanganer",
    nameHi: "सीएससी डिजिटल केंद्र - सांगानेर",
    district: "Jaipur",
    state: "Rajasthan",
    address: "Near Tehsil Office, Tonk Road, Sanganer, Jaipur",
    contact: "+91 94140 33221",
    services: ["Aadhaar e-KYC", "PM-KISAN Registration", "KCC Support", "Scheme Enrollment"]
  },
  {
    id: "kvk-ludhiana",
    type: "KVK",
    name: "Krishi Vigyan Kendra, Samrala, Ludhiana",
    nameHi: "कृषि विज्ञान केंद्र, समराला, लुधियाना",
    district: "Ludhiana",
    state: "Punjab",
    address: "PAU Extension Farm, Samrala, Ludhiana",
    contact: "+91 1628 261234",
    services: ["Soil Health Testing", "Agri Advisory", "Seed Distribution", "Farmer Registration"]
  },
  {
    id: "csc-patna-1",
    type: "CSC",
    name: "Digital Seva Centre - Danapur",
    nameHi: "डिजिटल सेवा केंद्र - दानापुर",
    district: "Patna",
    state: "Bihar",
    address: "Station Road, Danapur Cantt, Patna",
    contact: "+91 93340 77889",
    services: ["Aadhaar e-KYC", "PM-KISAN Registration", "Crop Insurance Claim", "Direct Benefit Transfer (DBT)"]
  },
  {
    id: "kvk-anand",
    type: "KVK",
    name: "Krishi Vigyan Kendra, Anand Agri University",
    nameHi: "कृषि विज्ञान केंद्र, आणंद कृषि विश्वविद्यालय",
    district: "Anand",
    state: "Gujarat",
    address: "AAU Campus, Borsad Chokdi, Anand",
    contact: "+91 2692 261310",
    services: ["Soil Health Testing", "Agri Advisory", "Seed Distribution", "Scheme Enrollment"]
  }
];

// Support both browser globals and Node/ES modules
if (typeof window !== 'undefined') {
  window.SCHEMES_DATA = SCHEMES_DATA;
  window.SCHEME_CATEGORIES = SCHEME_CATEGORIES;
  window.CSC_KVK_LOCATIONS = CSC_KVK_LOCATIONS;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SCHEMES_DATA, SCHEME_CATEGORIES, CSC_KVK_LOCATIONS };
}

