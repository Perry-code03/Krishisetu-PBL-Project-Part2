/**
 * KrishiSetu - Grounded RAG-based AI Assistant ("Krishi Mitra / कृषि मित्र")
 * Strict retrieval over SCHEMES_DATA, intent detection, keyword cluster scoring,
 * session context tracking, bilingual response generation, and Spring Boot backend integration.
 */

// Stopwords excluded from scheme/loan token scoring so filler words never trigger false matches
const ASSISTANT_STOPWORDS = new Set([
  'the', 'is', 'am', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
  'do', 'does', 'did', 'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might',
  'must', 'what', 'whats', "what's", 'which', 'who', 'whom', 'whose', 'where', 'when', 'why',
  'how', 'your', 'yours', 'you', 'me', 'my', 'mine', 'we', 'our', 'ours', 'they', 'their',
  'this', 'that', 'these', 'those', 'there', 'here', 'for', 'from', 'with', 'about', 'into',
  'onto', 'upon', 'and', 'but', 'not', 'yes', 'please', 'tell', 'give', 'show', 'need',
  'want', 'know', 'get', 'got', 'make', 'made', 'like', 'just', 'some', 'any', 'all', 'old',
  'age', 'name', 'live', 'doing', 'going', 'hai', 'hain', 'kya', 'kaise', 'kaun', 'kab',
  'kahan', 'kyun', 'mera', 'meri', 'mere', 'aap', 'aapka', 'aapki', 'tum', 'tumhara',
  'tumhari', 'batao', 'bataiye', 'chahiye', 'mujhe', 'hum', 'hamara', 'ke', 'ki', 'ka',
  'ko', 'se', 'mein', 'me', 'par', 'aur', 'ya', 'ek', 'do'
]);

// Domain signals confirming a query is within KrishiSetu's agricultural & app scope
const APP_DOMAIN_SIGNALS = [
  'scheme', 'schemes', 'yojana', 'yojna', 'subsidy', 'subvention', 'anudan', 'grant',
  'loan', 'loans', 'credit', 'kcc', 'rin', 'karz', 'byaj', 'interest', 'collateral', 'emi',
  'repayment', 'tenure', 'farmer', 'farmers', 'kisan', 'kisano', 'krishi', 'agri',
  'agriculture', 'agricultural', 'farming', 'farm', 'crop', 'crops', 'fasal', 'kheti',
  'harvest', 'sowing', 'seed', 'seeds', 'fertilizer', 'urvarak', 'khad', 'soil', 'mitti',
  'irrigation', 'drip', 'sprinkler', 'sinchai', 'pump', 'solar', 'kusum', 'water', 'borewell',
  'insurance', 'bima', 'pmfby', 'pm-kisan', 'pmkisan', 'pmksy', 'pm-kmy', 'pmkmy', 'smam',
  'pkvy', 'midh', 'pmmsy', 'nabard', 'jansamarth', 'tractor', 'machinery', 'equipment',
  'drone', 'organic', 'jaivik', 'horticulture', 'fruit', 'vegetable', 'dairy', 'milk',
  'cattle', 'cow', 'buffalo', 'pashu', 'gokul', 'fish', 'fisheries', 'matsya', 'pond',
  'warehouse', 'storage', 'cold storage', 'polyhouse', 'greenhouse', 'fpo', 'shg', 'jlg',
  'eligible', 'eligibility', 'patra', 'patrata', 'document', 'documents', 'dastavez',
  'kaagaz', 'kagaz', 'aadhaar', 'aadhar', 'khasra', 'khatauni', 'bhulekh', 'passbook',
  'apply', 'application', 'aavedan', 'register', 'registration', 'portal', 'csc', 'bank',
  'locator', 'compare', 'comparison', 'dashboard', 'saved', 'pipeline', 'pension', 'installment',
  'krishisetu', 'krishi mitra', 'beneficiary', 'landholding', 'hectare', 'acre', 'bigha'
];

// Domain Keyword Clusters for Accurate Intent & Topic Matching
const KEYWORD_CLUSTERS = {
  irrigation: ['irrigation', 'drip', 'sprinkler', 'water', 'sinchai', 'jal', 'micro irrigation', 'per drop', 'pdmc', 'borewell', 'tubewell'],
  solar: ['solar', 'pump', 'kusum', 'renewable', 'saur', 'urja', 'energy', 'grid'],
  insurance: ['insurance', 'bima', 'crop insurance', 'fasal bima', 'premium', 'coverage', 'pmfby', 'claim', 'loss', 'flood', 'drought'],
  credit: ['credit', 'loan', 'kcc', 'kisan credit', 'interest', 'rin', 'byaj', 'subsidy loan', 'nabard', 'subvention'],
  income: ['income', 'pm kisan', 'pm-kisan', 'direct benefit', 'aay', 'pension', 'samman nidhi', 'maan dhan', 'dbt'],
  mechanization: ['tractor', 'machine', 'equipment', 'smam', 'farm machinery', 'krishi yantra', 'drone', 'harvester', 'rotavator', 'drone didi'],
  organic: ['organic', 'jaivik', 'natural farming', 'zero budget', 'paramparagat', 'pkvy', 'compost', 'chemical free'],
  horticulture: ['horticulture', 'fruit', 'vegetable', 'phal', 'sabzi', 'midh', 'bagwani', 'flower', 'polyhouse', 'greenhouse'],
  dairy: ['dairy', 'milk', 'cattle', 'dugdh', 'pashu', 'animal husbandry', 'cow', 'buffalo', 'gokul', 'dairy farming'],
  fisheries: ['fish', 'fisheries', 'matsya', 'aquaculture', 'pmmsy', 'pond', 'marine', 'fisherman'],
  soil: ['soil', 'soil health', 'mitti', 'urvarak', 'fertilizer', 'shc', 'testing', 'card']
};

class KrishiAIAssistant {
  constructor() {
    this.isOpen = false;
    this.isStreaming = false;
    this.chatHistory = [];
    this.lastContextScheme = null; // Memory for multi-turn conversations
    this.lastMatchedList = []; // Alternative schemes from last query
    this.userProfile = { landHectares: null, landLabel: null, farmerType: null };
    this.sessionId = 'km_session_' + Math.random().toString(36).substring(2, 10);
    this.chatCard = document.getElementById("aiChatCard");
    this.launcherBtn = document.getElementById("aiLauncherBtn");
    this.messagesContainer = document.getElementById("aiMessagesContainer");
    this.inputField = document.getElementById("aiInputField");
    this.sendBtn = document.getElementById("aiSendBtn");
    this.closeBtn = document.getElementById("aiCloseBtn");

    this.init();
  }

  init() {
    if (!this.launcherBtn || !this.chatCard) return;

    this.launcherBtn.addEventListener("click", () => this.toggleOpen());
    if (this.closeBtn) this.closeBtn.addEventListener("click", () => this.toggleOpen(false));

    if (this.sendBtn && this.inputField) {
      this.sendBtn.addEventListener("click", () => this.handleUserSend());
      this.inputField.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          this.handleUserSend();
        }
      });
    }

    // Bind quick chips
    document.querySelectorAll(".ai-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const query = chip.getAttribute("data-query");
        if (query) {
          this.sendMessage(query);
        }
      });
    });

    // Restore chat history from sessionStorage
    const savedChat = sessionStorage.getItem("krishi_ai_chat_history");
    if (savedChat && this.messagesContainer) {
      try {
        const msgs = JSON.parse(savedChat);
        if (Array.isArray(msgs) && msgs.length > 0) {
          this.chatHistory = msgs;
          this.messagesContainer.innerHTML = "";
          msgs.forEach(m => {
            if (m.role === "user") {
              this.appendUserMessage(m.text, false);
            } else {
              this.appendBotMessage(m.text, false, false);
            }
          });
        } else {
          this.renderGreeting();
        }
      } catch (e) {
        this.renderGreeting();
      }
    } else if (this.messagesContainer && this.messagesContainer.children.length === 0) {
      this.renderGreeting();
    }
  }

  saveMessageToHistory(role, text) {
    this.chatHistory.push({ role, text });
    try {
      sessionStorage.setItem("krishi_ai_chat_history", JSON.stringify(this.chatHistory.slice(-25)));
    } catch (e) {}
  }

  toggleOpen(forceState = null) {
    this.isOpen = forceState !== null ? forceState : !this.isOpen;
    this.chatCard.classList.toggle("open", this.isOpen);
    if (this.isOpen) {
      setTimeout(() => this.inputField.focus(), 200);
    }
  }

  openWithContext(scheme) {
    this.toggleOpen(true);
    this.lastContextScheme = scheme;
    const isHi = AppState.currentLang === 'hi';
    const query = isHi 
      ? `मुझे ${scheme.nameHi} के बारे में संपूर्ण विवरण और पात्रता बताएं।`
      : `Explain the eligibility, benefits, and documents required for ${scheme.name}.`;
    this.sendMessage(query, scheme);
  }

  renderGreeting() {
    const isHi = AppState.currentLang === 'hi';
    const greetingText = isHi
      ? `नमस्ते! 🙏 मैं **कृषि मित्र** हूँ, आपका AI कृषि योजना सहायक।\n\nमैं भारत सरकार, राज्य सरकारों व एनजीओ की 36+ योजनाओं, सब्सिडी दरों (जैसे 80% ड्रिप सब्सिडी, पीएम-किसान ₹6000, कुसुम सोलर पंप, 4% केसीसी ऋण), आवश्यक दस्तावेज़ों और आवेदन प्रक्रिया की 100% सत्यापित जानकारी देता हूँ।\n\n*उदाहरण: "सिंचाई के लिए योजनाएं", "PM-KISAN documents", या "फसल बीमा कैसे करें"*`
      : `Hello! 🙏 I am **Krishi Mitra**, your verified AI agricultural assistant.\n\nI provide 100% grounded answers regarding subsidies, required documents, eligibility, and step-by-step procedures for 36+ agricultural schemes (PM-KISAN, KCC, PMFBY, PM-KUSUM, drip irrigation, drone subsidies, etc.).\n\n*Try asking: "I need a scheme for irrigation", "What documents for KCC loan?", or "Check my saved schemes"*`;

    this.appendBotMessage(greetingText, false);
  }

  handleUserSend() {
    const text = this.inputField.value.trim();
    if (!text || this.isStreaming) return;

    this.inputField.value = "";
    this.sendMessage(text);
  }

  async sendMessage(userQuery, injectedScheme = null) {
    this.appendUserMessage(userQuery);
    const thinkingElement = this.appendThinkingState();

    // Try backend REST API first if available and online
    if (typeof KrishiApi !== 'undefined' && KrishiApi.isBackendOnline && KrishiApi.isBackendOnline()) {
      try {
        const lang = (typeof AppState !== 'undefined' && AppState.currentLang) ? AppState.currentLang : 'en';
        const apiRes = await KrishiApi.sendChatMessage(userQuery, this.sessionId, lang, this.chatHistory.slice(-8));
        if (apiRes && apiRes.success && apiRes.data && apiRes.data.reply) {
          thinkingElement.remove();
          const actionLinks = [];
          const matchedId = apiRes.data.matchedSchemeSlug ||
            (Array.isArray(apiRes.data.relevantSchemes) && apiRes.data.relevantSchemes[0] && apiRes.data.relevantSchemes[0].id);
          if (matchedId && typeof openSchemeDetail === 'function') {
            actionLinks.push({
              label: lang === 'hi' ? 'विवरण देखें' : 'View Scheme',
              action: () => openSchemeDetail(matchedId)
            });
          }
          if (apiRes.data.actionUrl) {
            actionLinks.push({
              label: apiRes.data.actionLabel || (lang === 'hi' ? 'पेज खोलें →' : 'Open Page →'),
              action: () => window.location.href = apiRes.data.actionUrl
            });
          }
          this.streamBotResponse(apiRes.data.reply, actionLinks);
          return;
        }
      } catch (err) {
        console.warn('Backend assistant API request failed, falling back to local retrieval:', err);
      }
    }

    // Client-side grounded retrieval fallback (Strict Grounded RAG over SCHEMES_DATA)
    setTimeout(() => {
      thinkingElement.remove();
      const response = this.generateGroundedResponse(userQuery, injectedScheme);
      this.streamBotResponse(response.text, response.actionLinks);
    }, 600);
  }

  // Escape special regex characters
  escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Whole-word match helper so short tokens like "age" never match "storage" or "average"
  hasWholeWord(text, word) {
    if (!text || !word) return false;
    const regex = new RegExp(`(^|[^a-z0-9\\u0900-\\u097F])${this.escapeRegex(word)}([^a-z0-9\\u0900-\\u097F]|$)`, 'i');
    return regex.test(text);
  }

  // Check if query contains at least one KrishiSetu domain signal
  hasDomainSignal(query) {
    const q = query.toLowerCase();
    if (APP_DOMAIN_SIGNALS.some(sig => this.hasWholeWord(q, sig) || (sig.includes(' ') && q.includes(sig)))) {
      return true;
    }
    if (typeof SCHEMES_DATA !== 'undefined' && Array.isArray(SCHEMES_DATA)) {
      const matchesScheme = SCHEMES_DATA.some(s =>
        this.hasWholeWord(q, s.id.toLowerCase()) ||
        this.hasWholeWord(q, s.code.toLowerCase()) ||
        q.includes(s.name.toLowerCase()) ||
        (s.nameHi && q.includes(s.nameHi.toLowerCase()))
      );
      if (matchesScheme) return true;
    }
    if (typeof LOANS_DATA !== 'undefined' && Array.isArray(LOANS_DATA)) {
      const matchesLoan = LOANS_DATA.some(l =>
        this.hasWholeWord(q, l.id.toLowerCase()) ||
        this.hasWholeWord(q, l.code.toLowerCase()) ||
        q.includes(l.name.toLowerCase()) ||
        (l.nameHi && q.includes(l.nameHi.toLowerCase()))
      );
      if (matchesLoan) return true;
    }
    return false;
  }

  // Detect query language (Hindi vs English)
  detectLanguage(text) {
    const devanagariPattern = /[\u0900-\u097F]/;
    if (devanagariPattern.test(text)) return 'hi';
    const hindiTranslit = ['kya', 'kaise', 'batao', 'chahiye', 'yojana', 'kisano', 'kisan', 'sinchai', 'fasal', 'bima', 'anudan', 'patrata', 'dastavez', 'tumhari', 'umar', 'kaun', 'aapka'];
    const words = text.toLowerCase().split(/\s+/);
    if (words.some(w => hindiTranslit.includes(w))) return 'hi';
    return (typeof AppState !== 'undefined' && AppState.currentLang) ? AppState.currentLang : 'en';
  }

  // Intent Classification Engine with Strict Scope Guardrails
  classifyIntent(query) {
    const q = query.toLowerCase().trim();
    const hasDomain = this.hasDomainSignal(q);

    // 1. Greetings
    if (/^(hi|hello|hey|namaste|pranam|ram ram|kese ho|kaise ho|how are you|good morning|good afternoon|good evening|hii+|hola)[\s!?.]*$/i.test(q)) {
      return 'greeting';
    }

    // 1b. Thanks / Acknowledgements
    if (/^(thanks|thank you|thx|ty|dhanyawad|shukriya|ok|okay|got it|great|nice|helpful|bahut badhiya|theek hai)[\s!?.]*$/i.test(q)) {
      return 'thanks';
    }

    // 1c. Follow-up on previous scheme/list ("tell me more", "other options", "what else")
    if (this.lastContextScheme && /\b(other options|another scheme|more schemes|what else|tell me more|more details|next option|aur batao|aur koi)\b/i.test(q)) {
      return 'follow_up';
    }

    // 2. Agent identity / personal questions (only when not asking about a scheme/farmer age limit)
    const isAskingAboutAgent =
      /\b(what'?s|what is|tell me)\s+(your|ur)\s+(age|name|gender|birthday|dob|location)\b/i.test(q) ||
      /\b(how old are you|who are you|who made you|who created you|are you human|are you a robot|are you real|are you ai)\b/i.test(q) ||
      /\b(what can you do|how can you help|what do you do)\b/i.test(q) ||
      /(tumhari umar|aapki umar|aap kaun|tum kaun|aapka naam|tumhara naam|kya kar sakte ho)/i.test(q);
    if (isAskingAboutAgent && !hasDomain) {
      return 'agent_meta';
    }

    // 3. Explicit Out-of-Scope topics (unless clearly tied to a verified agri domain term)
    const outOfScopePatterns = [
      /\b(weather|forecast|temperature|rain tomorrow|cricket|ipl|football|soccer|world cup|match score)\b/i,
      /\b(movie|movies|song|songs|music|netflix|youtube|actor|actress|bollywood|hollywood)\b/i,
      /\b(politics|election|vote|minister|prime minister|president|party|bjp|congress)\b/i,
      /\b(stock|stocks|share market|nifty|sensex|crypto|bitcoin|ethereum|forex)\b/i,
      /\b(python|javascript|java|c\+\+|html|css|coding|programming|algorithm|leetcode)\b/i,
      /\b(joke|poem|story|riddle|horoscope|astrology|zodiac|recipe|cook|biryani|pizza)\b/i,
      /\b(capital of|who invented|who discovered|2\+2|math|solve equation|translate)\b/i
    ];
    if (!hasDomain && outOfScopePatterns.some(rx => rx.test(q))) {
      return 'out_of_scope';
    }

    // 4. Saved Schemes / Dashboard Pipeline
    if (q.includes("my saved") || q.includes("saved scheme") || q.includes("mere saved") || q.includes("dashboard") || q.includes("my progress") || q.includes("application status")) {
      return 'my_saved';
    }

    // 5. App Navigation / Tools
    if (
      /\b(locator|nearest csc|nearest bank|csc center|bank branch|eligibility checker|check eligibility|compare schemes|compare loans)\b/i.test(q) ||
      /(नजदीकी बैंक|सीएससी केंद्र|पात्रता जांच|तुलना करें)/i.test(q)
    ) {
      return 'app_navigation';
    }

    // 6. Compare
    if (q.includes("compare") || q.includes("difference") || q.includes(" vs ") || q.includes("tulna")) {
      return 'compare';
    }

    // 7. Documents
    if (q.includes("document") || q.includes("paper") || q.includes("dastavez") || q.includes("kaagaz") || q.includes("kagaz") || q.includes("proof") || q.includes("certificate") || q.includes("aadhaar") || q.includes("aadhar")) {
      return 'documents';
    }

    // 8. How to Apply
    if (q.includes("apply") || q.includes("how to") || q.includes("procedure") || q.includes("step") || q.includes("process") || q.includes("kaise apply") || q.includes("aavedan")) {
      return 'how_to_apply';
    }

    // 9. Eligibility (including farmer age limits for schemes like PM-KMY)
    if (q.includes("eligible") || q.includes("eligibility") || q.includes("qualification") || q.includes("patra") || q.includes("who can apply") || q.includes("limit") || q.includes("acres") || q.includes("land") || (hasDomain && /\bage\b/i.test(q))) {
      return 'eligibility';
    }

    // 10. Benefits / Subsidy / Interest
    if (q.includes("subsidy") || q.includes("benefit") || q.includes("amount") || q.includes("money") || q.includes("paisa") || q.includes("kitna") || q.includes("interest rate") || q.includes("anudan")) {
      return 'benefits';
    }

    // 11. Gate: If there is NO domain signal AND no active context scheme for a follow-up, reject as out_of_scope
    if (!hasDomain && !this.lastContextScheme) {
      return 'out_of_scope';
    }

    return 'scheme_inquiry';
  }

  // Keyword Cluster & Scheme Scoring Engine (Whole-word + Stopword Filtered)
  scoreAndRankSchemes(query) {
    if (typeof SCHEMES_DATA === 'undefined' || !Array.isArray(SCHEMES_DATA)) return [];
    const q = query.toLowerCase();
    const tokens = q
      .split(/[\s,?.!'"()-]+/)
      .map(t => t.trim())
      .filter(t => t.length > 2 && !ASSISTANT_STOPWORDS.has(t));

    // Identify active domain clusters using whole-word / phrase matching
    const activeClusters = [];
    Object.entries(KEYWORD_CLUSTERS).forEach(([domain, words]) => {
      if (words.some(w => (w.includes(' ') ? q.includes(w) : this.hasWholeWord(q, w)))) {
        activeClusters.push(domain);
      }
    });

    if (tokens.length === 0 && activeClusters.length === 0) {
      return [];
    }

    const scored = SCHEMES_DATA.map(scheme => {
      let score = 0;
      const sId = scheme.id.toLowerCase();
      const sCode = scheme.code.toLowerCase();
      const sName = scheme.name.toLowerCase();
      const sNameHi = scheme.nameHi ? scheme.nameHi.toLowerCase() : '';
      const sCategory = scheme.category.toLowerCase();
      const sTagline = scheme.tagline.toLowerCase();
      const sKeywords = (scheme.keywords || []).map(k => k.toLowerCase());

      // Direct ID or Code exact match
      if (this.hasWholeWord(q, sId) || this.hasWholeWord(q, sCode)) score += 60;

      // Scheme Name Match
      if (q.includes(sName) || (sNameHi && q.includes(sNameHi))) score += 50;

      // Direct Whole-Word Token Matches (prevents "age" matching "storage")
      tokens.forEach(tok => {
        if (this.hasWholeWord(sName, tok)) score += 18;
        if (sKeywords.some(k => this.hasWholeWord(k, tok))) score += 12;
        if (this.hasWholeWord(sCategory, tok)) score += 10;
        if (this.hasWholeWord(sTagline, tok)) score += 6;
      });

      // Cluster overlap scoring
      activeClusters.forEach(cluster => {
        if (cluster === 'irrigation' && (sId.includes('pmksy') || sCategory.includes('irrigation') || sKeywords.includes('irrigation'))) score += 35;
        if (cluster === 'solar' && (sId.includes('kusum') || sKeywords.includes('solar'))) score += 40;
        if (cluster === 'insurance' && (sId.includes('pmfby') || sCategory.includes('insurance'))) score += 40;
        if (cluster === 'credit' && (sId.includes('kcc') || sId.includes('ainacf') || sCategory.includes('credit'))) score += 40;
        if (cluster === 'income' && (sId.includes('pm-kisan') || sId.includes('pm-kmy') || sCategory.includes('income'))) score += 40;
        if (cluster === 'mechanization' && (sId.includes('smam') || sId.includes('drone') || sCategory.includes('mechanization'))) score += 35;
        if (cluster === 'organic' && (sId.includes('pkvy') || sKeywords.includes('organic'))) score += 35;
        if (cluster === 'horticulture' && (sId.includes('midh') || sCategory.includes('horticulture'))) score += 35;
        if (cluster === 'dairy' && (sId.includes('gokul') || sCategory.includes('dairy'))) score += 35;
        if (cluster === 'fisheries' && (sId.includes('pmmsy') || sCategory.includes('fisheries'))) score += 40;
        if (cluster === 'soil' && (sId.includes('soil') || sKeywords.includes('soil'))) score += 40;
      });

      return { scheme, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.filter(s => s.score >= 18);
  }

  // Loan Scoring Engine over LOANS_DATA
  scoreAndRankLoans(query) {
    if (typeof LOANS_DATA === 'undefined' || !Array.isArray(LOANS_DATA)) return [];
    const q = query.toLowerCase();
    const tokens = q
      .split(/[\s,?.!'"()-]+/)
      .map(t => t.trim())
      .filter(t => t.length > 2 && !ASSISTANT_STOPWORDS.has(t));

    if (tokens.length === 0) return [];

    const scored = LOANS_DATA.map(loan => {
      let score = 0;
      const lId = loan.id.toLowerCase();
      const lCode = loan.code.toLowerCase();
      const lName = loan.name.toLowerCase();
      const lNameHi = loan.nameHi ? loan.nameHi.toLowerCase() : '';
      const lCategory = (loan.category || '').toLowerCase();
      const lTagline = (loan.tagline || '').toLowerCase();

      if (this.hasWholeWord(q, lId) || this.hasWholeWord(q, lCode)) score += 60;
      if (q.includes(lName) || (lNameHi && q.includes(lNameHi))) score += 50;

      tokens.forEach(tok => {
        if (this.hasWholeWord(lName, tok)) score += 18;
        if (this.hasWholeWord(lCategory, tok)) score += 10;
        if (this.hasWholeWord(lTagline, tok)) score += 6;
      });

      return { loan, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.filter(l => l.score >= 18);
  }

  // Extract farmer profile details (land size, farmer category) from natural language
  extractUserProfile(query) {
    const q = query.toLowerCase();
    const acreMatch = q.match(/(\d+(?:\.\d+)?)\s*(acre|acres|एकड़)/i);
    if (acreMatch) {
      const acres = parseFloat(acreMatch[1]);
      this.userProfile.landHectares = +(acres * 0.4047).toFixed(2);
      this.userProfile.landLabel = `${acres} acres (~${this.userProfile.landHectares} ha)`;
    }
    const haMatch = q.match(/(\d+(?:\.\d+)?)\s*(hectare|hectares|ha|हेक्टेयर)/i);
    if (haMatch) {
      const ha = parseFloat(haMatch[1]);
      this.userProfile.landHectares = ha;
      this.userProfile.landLabel = `${ha} hectares`;
    }
    if (/\b(marginal|सीमांत)\b/i.test(q)) this.userProfile.farmerType = 'marginal';
    else if (/\b(small|छोटे|लघु)\b/i.test(q)) this.userProfile.farmerType = 'small';
    else if (/\b(medium|मध्यम)\b/i.test(q)) this.userProfile.farmerType = 'medium';
    else if (/\b(large|बड़े)\b/i.test(q)) this.userProfile.farmerType = 'large';
  }

  // Response Generator with Strict Guardrails
  generateGroundedResponse(query, forcedScheme = null) {
    const lang = this.detectLanguage(query);
    const isHi = lang === 'hi';
    this.extractUserProfile(query);
    const intent = forcedScheme ? this.classifyIntent(query) : this.classifyIntent(query);

    // Intent 1: Greeting
    if (intent === 'greeting') {
      return {
        text: isHi
          ? `नमस्ते किसान भाई! 🙏 मैं कृषि सेतु का **कृषि मित्र** AI हूँ।\n\nआप मुझसे किसी भी योजना या किसान ऋण (जैसे पीएम-किसान, केसीसी ऋण, ड्रिप सब्सिडी, सोलर पंप, फसल बीमा) की पात्रता, आवश्यक कागजात या आवेदन प्रक्रिया पूछ सकते हैं। आप क्या जानना चाहते हैं?`
          : `Hello! 🙏 I am **Krishi Mitra**, your KrishiSetu agricultural assistant.\n\nI can help you with verified agricultural schemes, farmer loans, subsidies, eligibility, required documents, and navigating KrishiSetu tools. How may I assist you today?`
      };
    }

    // Intent 1b: Thanks / Acknowledgement
    if (intent === 'thanks') {
      const ctxName = this.lastContextScheme
        ? (isHi ? this.lastContextScheme.nameHi : this.lastContextScheme.name)
        : null;
      return {
        text: isHi
          ? `आपका स्वागत है! 🙏${ctxName ? ` यदि आपको **${ctxName}** या किसी अन्य कृषि योजना/ऋण के बारे में और जानकारी चाहिए, तो बेझिझक पूछें।` : ' यदि आपको किसी और कृषि योजना या ऋण की जानकारी चाहिए, तो पूछ सकते हैं।'}`
          : `You're welcome! 🙏${ctxName ? ` Let me know if you need documents, application steps, or anything else about **${ctxName}** or any other KrishiSetu scheme or loan.` : ' Feel free to ask anytime about agricultural schemes, farmer loans, or eligibility!'}`
      };
    }

    // Intent 1c: Follow-up ("tell me more", "other options", "what else")
    if (intent === 'follow_up') {
      const altList = this.lastMatchedList.filter(s => !this.lastContextScheme || s.id !== this.lastContextScheme.id);
      if (altList.length > 0) {
        const nextScheme = altList[0];
        this.lastContextScheme = nextScheme;
        return {
          text: isHi
            ? `यहाँ एक और उपयुक्त विकल्प है: **${nextScheme.nameHi} (${nextScheme.code})**\n\n💰 **मुख्य लाभ:** ${nextScheme.subsidyHighlightHi || nextScheme.subsidyHighlight}\n📝 **विवरण:** ${nextScheme.taglineHi || nextScheme.tagline}\n\nक्या आप इसके दस्तावेज़ या आवेदन प्रक्रिया देखना चाहेंगे?`
            : `Here is another matching option: **${nextScheme.name} (${nextScheme.code})**\n\n💰 **Key Benefit:** ${nextScheme.subsidyHighlight}\n📝 **Overview:** ${nextScheme.tagline}\n\nWould you like to see its required documents or how to apply?`,
          actionLinks: [
            { label: isHi ? 'दस्तावेज़ देखें' : 'View Documents', action: () => this.sendMessage(`Documents for ${nextScheme.name}`) },
            { label: isHi ? 'विवरण खोलें' : 'View Full Details', action: () => openSchemeDetail(nextScheme.id) }
          ]
        };
      }
      if (this.lastContextScheme) {
        return {
          text: isHi
            ? `**${this.lastContextScheme.nameHi}** के बारे में आप मुझसे ये पूछ सकते हैं:\n• इसके लिए कौनसे दस्तावेज़ चाहिए?\n• आवेदन कैसे करें?\n• क्या मैं पात्र हूँ?`
            : `For **${this.lastContextScheme.name}**, you can ask me:\n• What documents are required?\n• How do I apply step-by-step?\n• Am I eligible with my landholding?`,
          actionLinks: [
            { label: isHi ? 'दस्तावेज़' : 'Documents', action: () => this.sendMessage(`Documents for ${this.lastContextScheme.name}`) },
            { label: isHi ? 'आवेदन प्रक्रिया' : 'How to Apply', action: () => this.sendMessage(`How to apply for ${this.lastContextScheme.name}`) }
          ]
        };
      }
    }

    // Intent 2: Agent Identity / Meta Questions (e.g., "whats your age", "who are you")
    if (intent === 'agent_meta') {
      return {
        text: isHi
          ? `मैं **कृषि मित्र** हूँ — कृषि सेतु ऐप का AI सहायक, इसलिए मेरी कोई व्यक्तिगत उम्र नहीं है! 😊\n\nमैं केवल **कृषि सेतु** के दायरे में आने वाले विषयों पर उत्तर देता हूँ:\n• सरकारी कृषि योजनाएं और सब्सिडी (PM-KISAN, PMFBY, PM-KUSUM, PMKSY आदि)\n• किसान ऋण (KCC, ट्रैक्टर, डेयरी, कोल्ड स्टोरेज लोन)\n• पात्रता जांच, दस्तावेज़ सूची और आवेदन प्रक्रिया\n• ऐप टूल (पात्रता चेकर, तुलना, नज़दीकी CSC/बैंक लोकेटर)\n\nआप किस योजना या ऋण के बारे में जानना चाहते हैं?`
          : `I am **Krishi Mitra**, KrishiSetu's AI assistant — so I don't have a personal age! 😊\n\nI am strictly scoped to answer questions within the **KrishiSetu** app:\n• Government agricultural schemes & subsidies (PM-KISAN, PMFBY, PM-KUSUM, PMKSY, etc.)\n• Farmer & agricultural loans (KCC, tractor, dairy, warehouse/storage loans)\n• Eligibility criteria, required documents & step-by-step application guides\n• KrishiSetu tools (Eligibility Checker, Compare, CSC/Bank Locator, Dashboard)\n\nWhat scheme, loan, or app feature can I help you with?`
      };
    }

    // Intent 3: Out of Scope
    if (intent === 'out_of_scope') {
      return {
        text: isHi
          ? `क्षमा करें, मैं केवल **कृषि सेतु** ऐप के दायरे में आने वाले प्रश्नों (कृषि कल्याण योजनाएं, सब्सिडी, किसान ऋण, पात्रता, दस्तावेज़ और ऐप सुविधाएं) का उत्तर दे सकता हूँ।\n\nकृपया कृषि योजना, किसान ऋण या ऐप टूल से जुड़ा प्रश्न पूछें (उदाहरण: "PM-KISAN के दस्तावेज़", "KCC ऋण ब्याज दर", या "सोलर पंप सब्सिडी")।`
          : `I can only answer questions within the scope of the **KrishiSetu** app — Indian agricultural schemes, farmer loans, subsidies, eligibility, required documents, and app tools.\n\nPlease ask a question related to KrishiSetu (for example: *"PM-KISAN eligibility"*, *"KCC loan interest rate"*, *"PM-KUSUM solar pump subsidy"*, or *"Where is the CSC locator?"*).`
      };
    }

    // Intent 4: App Navigation
    if (intent === 'app_navigation') {
      const q = query.toLowerCase();
      if (q.includes('locator') || q.includes('csc') || q.includes('bank') || q.includes('नजदीकी') || q.includes('सीएससी')) {
        return {
          text: isHi
            ? `📍 आप **CSC एवं बैंक लोकेटर** पेज पर अपने नज़दीकी कॉमन सर्विस सेंटर (CSC) और कृषि बैंक शाखा की जानकारी देख सकते हैं।`
            : `📍 You can find nearby Common Service Centres (CSCs) and agricultural bank branches using our **CSC & Bank Locator** tool.`,
          actionLinks: [{ label: isHi ? 'लोकेटर खोलें →' : 'Open Locator →', action: () => window.location.href = 'locator.html' }]
        };
      }
      if (q.includes('loan') || q.includes('ऋण')) {
        return {
          text: isHi
            ? `🏦 आप **ऋण पात्रता चेकर** या **ऋण तुलना** टूल से अपने लिए सबसे उपयुक्त किसान ऋण खोज सकते हैं।`
            : `🏦 You can check your farmer loan eligibility or compare agricultural loans using KrishiSetu's dedicated loan tools.`,
          actionLinks: [
            { label: isHi ? 'ऋण पात्रता जांचें →' : 'Loan Eligibility →', action: () => window.location.href = 'loan-eligibility.html' },
            { label: isHi ? 'ऋण तुलना →' : 'Compare Loans →', action: () => window.location.href = 'loan-compare.html' }
          ]
        };
      }
      if (q.includes('compare') || q.includes('तुलना')) {
        return {
          text: isHi
            ? `⚖️ आप **तुलना (Compare)** पेज पर दो या अधिक कृषि योजनाओं या ऋणों की सब्सिडी और पात्रता की तुलना कर सकते हैं।`
            : `⚖️ You can compare subsidies, eligibility, and benefits side-by-side on our **Compare** pages.`,
          actionLinks: [
            { label: isHi ? 'योजना तुलना →' : 'Compare Schemes →', action: () => window.location.href = 'compare.html' },
            { label: isHi ? 'ऋण तुलना →' : 'Compare Loans →', action: () => window.location.href = 'loan-compare.html' }
          ]
        };
      }
      return {
        text: isHi
          ? `🎯 आप अपनी भूमि, राज्य और किसान श्रेणी के अनुसार **पात्रता चेकर (Eligibility Checker)** से उपयुक्त योजनाएं और ऋण खोज सकते हैं।`
          : `🎯 Use the **Eligibility Checker** to find schemes and loans tailored to your landholding, state, and farmer category.`,
        actionLinks: [
          { label: isHi ? 'योजना पात्रता →' : 'Scheme Eligibility →', action: () => window.location.href = 'eligibility.html' },
          { label: isHi ? 'ऋण पात्रता →' : 'Loan Eligibility →', action: () => window.location.href = 'loan-eligibility.html' }
        ]
      };
    }

    // Intent 3: Saved Schemes / Pipeline
    if (intent === 'my_saved') {
      const savedCount = AppState.savedSchemeIds.length;
      if (savedCount === 0) {
        return {
          text: isHi
            ? `आपके डैशबोर्ड में वर्तमान में कोई योजना सहेजी नहीं गई है। आप किसी भी योजना कार्ड पर दिल (❤️) आइकन दबाकर उसे सुरक्षित कर सकते हैं।`
            : `You have not saved any schemes to your dashboard yet. Browse the schemes catalog and click the ❤️ icon on any scheme card to track it.`
        };
      }
      const savedSchemes = AppState.savedSchemeIds.map(id => SCHEMES_DATA.find(x => x.id === id)).filter(Boolean);
      let text = isHi
        ? `आपके डैशबोर्ड में **${savedCount} योजनाएं** सहेजी गई हैं:\n\n`
        : `You have **${savedCount} schemes** in your pipeline:\n\n`;

      savedSchemes.forEach(s => {
        const st = AppState.applicationTracker[s.id] || 'not_started';
        const stLabel = {
          not_started: isHi ? 'शुरू नहीं हुआ' : 'Not Started',
          docs_pending: isHi ? 'दस्तावेज़ लंबित' : 'Docs Pending',
          applied: isHi ? 'पोर्टल पर आवेदन किया' : 'Applied',
          approved: isHi ? 'स्वीकृत' : 'Approved'
        }[st] || st;
        text += `• **${isHi ? s.nameHi : s.name}** [${s.code}]: *${stLabel}* (${s.subsidyHighlight})\n`;
      });
      text += `\n*Source: KrishiSetu User Pipeline*`;

      return {
        text,
        actionLinks: [
          { label: isHi ? 'डैशबोर्ड खोलें →' : 'Open Dashboard →', action: () => window.location.href = 'dashboard.html' }
        ]
      };
    }

    // Scheme & Loan Matching + Context Recovery
    let matches = this.scoreAndRankSchemes(query);
    let topMatch = forcedScheme || (matches.length > 0 ? matches[0].scheme : null);

    // If user is asking about a loan and no stronger scheme matched, check LOANS_DATA
    const loanMatches = this.scoreAndRankLoans(query);
    const topLoan = loanMatches.length > 0 ? loanMatches[0].loan : null;
    if (!forcedScheme && topLoan && (/\b(loan|loans|credit|kcc|emi|collateral|tenure|interest|rin|karz|ऋण|लोन)\b/i.test(query) || !topMatch || loanMatches[0].score > (matches[0] ? matches[0].score : 0))) {
      const lName = isHi ? (topLoan.nameHi || topLoan.name) : topLoan.name;
      const lRate = isHi ? (topLoan.interestRateHi || topLoan.interestRate) : topLoan.interestRate;
      const lMax = isHi ? (topLoan.maxLoanAmountHi || topLoan.maxLoanAmount) : topLoan.maxLoanAmount;
      const lColl = isHi ? (topLoan.collateralHi || topLoan.collateral) : topLoan.collateral;
      const lTenure = isHi ? (topLoan.repaymentTenureHi || topLoan.repaymentTenure) : topLoan.repaymentTenure;
      const lBenefits = (isHi && topLoan.benefitsHi) ? topLoan.benefitsHi : (topLoan.benefits || []);

      const loanText = isHi
        ? `🏦 **${lName} (${topLoan.code})**\n` +
          `🏛️ **जारीकर्ता:** ${topLoan.issuingBodyHi || topLoan.issuingBody}\n` +
          `💰 **ब्याज दर:** ${lRate}\n` +
          `📊 **अधिकतम ऋण सीमा:** ${lMax}\n` +
          `🔒 **गारंटी / कोलेटरल:** ${lColl}\n` +
          `⏳ **भुगतान अवधि:** ${lTenure}\n\n` +
          (lBenefits.length ? `✅ **मुख्य लाभ:**\n${lBenefits.slice(0, 3).map(b => `• ${b}`).join('\n')}\n\n` : '') +
          `🛡️ *Source: KrishiSetu Verified Loan Directory (Last verified: ${topLoan.lastVerified})*`
        : `🏦 **${lName} (${topLoan.code})**\n` +
          `🏛️ **Issuing Authority:** ${topLoan.issuingBody}\n` +
          `💰 **Interest Rate:** ${lRate}\n` +
          `📊 **Max Loan Amount:** ${lMax}\n` +
          `🔒 **Collateral:** ${lColl}\n` +
          `⏳ **Repayment Tenure:** ${lTenure}\n\n` +
          (lBenefits.length ? `✅ **Key Benefits:**\n${lBenefits.slice(0, 3).map(b => `• ${b}`).join('\n')}\n\n` : '') +
          `🛡️ *Source: KrishiSetu Verified Loan Directory (Last verified: ${topLoan.lastVerified})*`;

      const loanActions = [
        { label: isHi ? 'सभी ऋण देखें →' : 'Explore Loans →', action: () => window.location.href = 'loans.html' }
      ];
      if (topLoan.applyUrl) {
        loanActions.push({
          label: isHi ? 'आवेदन करें ↗' : 'Apply Directly ↗',
          action: () => window.open(topLoan.applyUrl, '_blank', 'noopener,noreferrer')
        });
      }
      return { text: loanText, actionLinks: loanActions };
    }

    // Handle follow-up queries using session memory
    if (matches.length > 0) {
      this.lastMatchedList = matches.slice(0, 3).map(m => m.scheme);
    }

    if (!topMatch && this.lastContextScheme && (intent === 'documents' || intent === 'how_to_apply' || intent === 'eligibility' || intent === 'benefits' || intent === 'compare')) {
      topMatch = this.lastContextScheme;
    } else if (topMatch) {
      this.lastContextScheme = topMatch;
    }

    // Intent: Side-by-side comparison of 2 schemes
    if (intent === 'compare' && matches.length >= 2) {
      const s1 = matches[0].scheme;
      const s2 = matches[1].scheme;
      const compareText = isHi
        ? `⚖️ **तुलना: ${s1.nameHi} बनाम ${s2.nameHi}**\n\n` +
          `1️⃣ **${s1.nameHi} (${s1.code})**\n• **सब्सिडी/लाभ:** ${s1.subsidyHighlightHi || s1.subsidyHighlight}\n• **भूमि सीमा:** ${s1.minLand}–${s1.maxLand >= 999 ? 'असीमित' : s1.maxLand + ' हेक्टेयर'}\n\n` +
          `2️⃣ **${s2.nameHi} (${s2.code})**\n• **सब्सिडी/लाभ:** ${s2.subsidyHighlightHi || s2.subsidyHighlight}\n• **भूमि सीमा:** ${s2.minLand}–${s2.maxLand >= 999 ? 'असीमित' : s2.maxLand + ' हेक्टेयर'}\n\n` +
          `💡 *विस्तृत तुलना के लिए आप हमारे Compare पेज का उपयोग कर सकते हैं।*`
        : `⚖️ **Comparison: ${s1.name} vs ${s2.name}**\n\n` +
          `1️⃣ **${s1.name} (${s1.code})**\n• **Benefit/Subsidy:** ${s1.subsidyHighlight}\n• **Landholding:** ${s1.minLand} to ${s1.maxLand >= 999 ? 'No upper limit' : s1.maxLand + ' ha'}\n• **Target:** ${s1.targetBeneficiary}\n\n` +
          `2️⃣ **${s2.name} (${s2.code})**\n• **Benefit/Subsidy:** ${s2.subsidyHighlight}\n• **Landholding:** ${s2.minLand} to ${s2.maxLand >= 999 ? 'No upper limit' : s2.maxLand + ' ha'}\n• **Target:** ${s2.targetBeneficiary}\n\n` +
          `💡 *Want to compare more fields? Open our side-by-side Compare tool.*`;
      return {
        text: compareText,
        actionLinks: [
          { label: isHi ? 'तुलना पेज खोलें →' : 'Open Compare Tool →', action: () => window.location.href = 'compare.html' },
          { label: s1.code, action: () => openSchemeDetail(s1.id) },
          { label: s2.code, action: () => openSchemeDetail(s2.id) }
        ]
      };
    }

    // No grounded match found
    if (!topMatch) {
      return {
        text: isHi
          ? `मुझे आपके प्रश्न के लिए डेटाबेस में कोई सत्यापित योजना नहीं मिली।\n\nकृषि सेतु पर 36+ योजनाएं उपलब्ध हैं। आप निम्न विषयों पर पूछ सकते हैं:\n• **सिंचाई**: पीएमकेएसवाई (80% सब्सिडी तक)\n• **सोलर पंप**: पीएम-कुसुम (60% सब्सिडी)\n• **ऋण**: केसीसी (4% रियायती ब्याज दर)\n• **फसल बीमा**: पीएमएफबीवाई\n• **आय सहायता**: पीएम-किसान (₹6,000/वर्ष)`
          : `I could not find a verified scheme in our database matching that specific query.\n\nAs a grounded AI assistant, I only provide verified official data. You can ask about:\n• **Irrigation**: PMKSY Drip & Sprinkler (up to 80% subsidy)\n• **Solar Pump**: PM-KUSUM (60% subsidy)\n• **Credit**: Kisan Credit Card (4% interest rate)\n• **Insurance**: PMFBY Crop Protection\n• **Income**: PM-KISAN (₹6,000/year direct cash)\n\n*Source: KrishiSetu Grounded Scheme Directory*`
      };
    }

    // Build Grounded Answer based on matched scheme and intent
    let responseText = "";
    const actionLinks = [
      {
        label: isHi ? "मार्गदर्शन व चरण देखें" : "View Steps & Guide",
        action: () => openSchemeDetail(topMatch.id)
      }
    ];

    if (topMatch.applyUrl) {
      actionLinks.push({
        label: isHi ? "सीधे आवेदन करें ↗" : "Apply Directly ↗",
        action: () => window.open(topMatch.applyUrl, "_blank", "noopener,noreferrer")
      });
    }

    const aiElig = (isHi && topMatch.eligibilityHi) ? topMatch.eligibilityHi : topMatch.eligibility;
    const aiBen = (isHi && topMatch.benefitsHi) ? topMatch.benefitsHi : topMatch.benefits;
    const aiProc = (isHi && topMatch.procedureHi) ? topMatch.procedureHi : topMatch.procedure;
    const aiDocs = (isHi && topMatch.documentsHi) ? topMatch.documentsHi : topMatch.documents;
    const aiSubsidy = isHi ? (topMatch.subsidyHighlightHi || topMatch.subsidyHighlight) : topMatch.subsidyHighlight;
    const aiTarget = isHi ? (topMatch.targetBeneficiaryHi || topMatch.targetBeneficiary) : topMatch.targetBeneficiary;

    if (intent === 'documents') {
      responseText = isHi
        ? `📋 **${topMatch.nameHi} (${topMatch.code})** के लिए आवश्यक दस्तावेज़:\n\n` +
          aiDocs.map(d => `• ${d}`).join('\n') +
          `\n\n💡 *सलाह: आप चेकलिस्ट प्रिंट करके सीएससी केंद्र ले जा सकते हैं।*`
        : `📋 **Required Documents for ${topMatch.name} (${topMatch.code}):**\n\n` +
          topMatch.documents.map(d => `• ${d}`).join('\n') +
          `\n\n💡 *Tip: You can print a physical verification checklist from the scheme detail page.*`;
    } else if (intent === 'how_to_apply') {
      responseText = isHi
        ? `🚀 **${topMatch.nameHi} (${topMatch.code}) - आवेदन प्रक्रिया:**\n\n` +
          aiProc.map(p => `**चरण ${p.step}: ${p.title}**\n${p.desc}`).join('\n\n')
        : `🚀 **How to Apply for ${topMatch.name} (${topMatch.code}):**\n\n` +
          topMatch.procedure.map(p => `**Step ${p.step}: ${p.title}**\n${p.desc}`).join('\n\n');
    } else if (intent === 'eligibility') {
      let profileNote = '';
      if (this.userProfile.landHectares !== null) {
        const ha = this.userProfile.landHectares;
        const fitsLand = ha >= topMatch.minLand && ha <= topMatch.maxLand;
        profileNote = isHi
          ? `\n\n✅ **आपकी भूमि (${this.userProfile.landLabel}) के अनुसार:** ${fitsLand ? 'आप भूमि सीमा के अंतर्गत पात्र हैं!' : `इस योजना की सीमा ${topMatch.minLand}–${topMatch.maxLand} हेक्टेयर है।`}`
          : `\n\n✅ **Based on your landholding (${this.userProfile.landLabel}):** ${fitsLand ? 'You meet the landholding requirement for this scheme!' : `Note: This scheme specifies ${topMatch.minLand} to ${topMatch.maxLand} hectares.`}`;
      }
      responseText = isHi
        ? `🎯 **${topMatch.nameHi} (${topMatch.code}) - पात्रता आवश्यकताएं (Requirements):**\n\n` +
          aiElig.map(e => `• ${e}`).join('\n') +
          `\n\n**लक्षित लाभार्थी:** ${aiTarget}\n` +
          `**भूमि सीमा:** ${topMatch.minLand} से ${topMatch.maxLand >= 999 ? 'कोई ऊपरी सीमा नहीं' : topMatch.maxLand + ' हेक्टेयर'}` +
          profileNote
        : `🎯 **Eligibility Criteria for ${topMatch.name} (${topMatch.code}):**\n\n` +
          topMatch.eligibility.map(e => `• ${e}`).join('\n') +
          `\n\n**Target Beneficiary:** ${topMatch.targetBeneficiary}\n` +
          `**Landholding:** ${topMatch.minLand} to ${topMatch.maxLand >= 999 ? 'No upper limit' : topMatch.maxLand + ' Hectares'}` +
          profileNote;
    } else if (intent === 'benefits') {
      responseText = isHi
        ? `💰 **${topMatch.nameHi} (${topMatch.code}) - वित्तीय लाभ एवं सब्सिडी:**\n\n` +
          `**मुख्य लाभ:** ${aiSubsidy}\n\n` +
          aiBen.map(b => `• ${b}`).join('\n')
        : `💰 **Financial Benefits & Subsidy for ${topMatch.name} (${topMatch.code}):**\n\n` +
          `**Key Subsidy:** ${topMatch.subsidyHighlight}\n\n` +
          topMatch.benefits.map(b => `• ${b}`).join('\n');
    } else {
      // General Inquiry / Overview
      responseText = isHi
        ? `🌾 **${topMatch.nameHi} (${topMatch.code})**\n` +
          `🏛️ **जारीकर्ता:** ${topMatch.issuingBodyHi}\n` +
          `💰 **मुख्य सब्सिडी / लाभ:** ${aiSubsidy}\n` +
          `📝 **विवरण:** ${topMatch.taglineHi}\n\n` +
          `🎯 **मुख्य पात्रता आवश्यकताएं:**\n` + aiElig.slice(0, 2).map(e => `• ${e}`).join('\n') + `\n\n` +
          `📋 **दस्तावेज़:** ${aiDocs.slice(0, 3).join(', ')} आदि।`
        : `🌾 **${topMatch.name} (${topMatch.code})**\n` +
          `🏛️ **Issuing Authority:** ${topMatch.issuingBody}\n` +
          `💰 **Key Subsidy:** ${topMatch.subsidyHighlight}\n` +
          `📝 **Overview:** ${topMatch.tagline}\n\n` +
          `🎯 **Key Eligibility:**\n` + topMatch.eligibility.slice(0, 2).map(e => `• ${e}`).join('\n') + `\n\n` +
          `📋 **Required Documents:** ${topMatch.documents.slice(0, 3).join(', ')}, etc.`;
    }

    // Append standard verification citation
    responseText += `\n\n🛡️ *Source: KrishiSetu Verified Scheme Database (Last verified: ${topMatch.lastVerified})*`;

    return {
      text: responseText,
      actionLinks
    };
  }

  appendUserMessage(text, save = true) {
    if (save) this.saveMessageToHistory("user", text);
    const msgDiv = document.createElement("div");
    msgDiv.className = "ai-msg user";
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    msgDiv.innerHTML = `
      <div class="ai-msg-bubble">${this.escapeHtml(text)}</div>
      <div class="ai-msg-time" style="text-align: right;">${timeStr}</div>
    `;
    this.messagesContainer.appendChild(msgDiv);
    this.scrollToBottom();
  }

  appendThinkingState() {
    const msgDiv = document.createElement("div");
    msgDiv.className = "ai-msg bot";
    msgDiv.id = "aiThinkingElement";
    msgDiv.innerHTML = `
      <div class="ai-msg-bubble" style="padding: 8px 14px;">
        <div class="matrix-dot-loader">
          <div class="matrix-dot"></div>
          <div class="matrix-dot"></div>
          <div class="matrix-dot"></div>
        </div>
      </div>
    `;
    this.messagesContainer.appendChild(msgDiv);
    this.scrollToBottom();
    return msgDiv;
  }

  appendBotMessage(markdownText, isStreaming = false, save = true) {
    if (save) this.saveMessageToHistory("bot", markdownText);
    const msgDiv = document.createElement("div");
    msgDiv.className = "ai-msg bot";
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    msgDiv.innerHTML = `
      <div class="ai-msg-bubble">${this.formatMarkdown(markdownText)}</div>
      <div class="ai-msg-time">${timeStr} · Krishi Mitra AI</div>
    `;
    this.messagesContainer.appendChild(msgDiv);
    this.scrollToBottom();
    return msgDiv;
  }

  streamBotResponse(fullText, actionLinks = []) {
    this.isStreaming = true;
    this.saveMessageToHistory("bot", fullText);
    const msgDiv = document.createElement("div");
    msgDiv.className = "ai-msg bot";
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const bubble = document.createElement("div");
    bubble.className = "ai-msg-bubble";
    msgDiv.appendChild(bubble);

    const timeDiv = document.createElement("div");
    timeDiv.className = "ai-msg-time";
    timeDiv.textContent = `${timeStr} · Krishi Mitra AI`;
    msgDiv.appendChild(timeDiv);

    this.messagesContainer.appendChild(msgDiv);

    let charIdx = 0;
    const streamInterval = setInterval(() => {
      charIdx += 6;
      const currentSub = fullText.slice(0, charIdx);
      bubble.innerHTML = this.formatMarkdown(currentSub) + `<span style="display:inline-block;width:6px;height:12px;background:var(--color-primary);margin-left:2px;"></span>`;
      this.scrollToBottom();

      if (charIdx >= fullText.length) {
        clearInterval(streamInterval);
        bubble.innerHTML = this.formatMarkdown(fullText);
        this.isStreaming = false;

        // Render Action Buttons if available
        if (actionLinks && actionLinks.length > 0) {
          const linksRow = document.createElement("div");
          linksRow.style.cssText = "display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px;";
          actionLinks.forEach(link => {
            const btn = document.createElement("button");
            btn.className = "btn-primary";
            btn.style.cssText = "font-size: 0.775rem; padding: 6px 12px; border-radius: var(--radius-sm);";
            btn.textContent = link.label;
            btn.onclick = link.action;
            linksRow.appendChild(btn);
          });
          bubble.appendChild(linksRow);
        }

        this.scrollToBottom();
      }
    }, 15);
  }

  scrollToBottom() {
    if (this.messagesContainer) {
      this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
  }

  formatMarkdown(text) {
    let html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>')
      .replace(/• (.*?)<br>/g, '<div style="margin-left:8px;">• $1</div>');
    return html;
  }

  escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

// Instantiate and attach to window
document.addEventListener("DOMContentLoaded", () => {
  window.KrishiAI = new KrishiAIAssistant();
});
