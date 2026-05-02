const typewriterText = 'Build the next AI startup that changes the world.';
const typewriterTarget = document.getElementById('typewriter');
const langToggle = document.getElementById('toggleLang');
const analyzeBtn = document.getElementById('analyzeBtn');
const analyzeNow = document.getElementById('analyzeNow');
const openChat = document.getElementById('openChat');
const chatToggle = document.getElementById('chatToggle');
const chatWindow = document.getElementById('chatWindow');
const chatClose = document.getElementById('chatClose');
const chatSend = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const ideaInput = document.getElementById('ideaInput');
const scanStatus = document.getElementById('scanStatus');
const laserScreen = document.getElementById('laserScreen');
const scoreValue = document.getElementById('scoreValue');
const innovationBar = document.getElementById('innovationBar');
const marketBar = document.getElementById('marketBar');
const feasibilityBar = document.getElementById('feasibilityBar');

const textMap = {
  en: {
    toggle: 'العربية',
    topbarHeading: 'AI startup acceleration for visionary founders.',
    heroLabel: 'AI Startup Intelligence',
    heroDescription: 'Launch your AI idea with a polished growth pulse, instant analysis, and mentor-level startup advice.',
    analyzeNow: 'Analyze idea',
    openChat: 'Ask the AI Mentor',
    featureOneTitle: 'Interactive Particles',
    featureOneText: 'Responsive particle mesh with pointer-reactive motion and neon glow.',
    featureTwoTitle: 'Realtime AI Scan',
    featureTwoText: 'Analyze ideas instantly with animated scoring and progress indicators.',
    featureThreeTitle: 'Smart Chat Mentor',
    featureThreeText: 'Get automated advice for AI startups and recognize the developer Hazem Maree.',
    analyzerTitle: 'AI Idea Analyzer',
    analyzerSubtitle: 'Paste your startup idea and let the scanner evaluate innovation, market fit, and feasibility.',
    safetyTitle: 'Digital Safety',
    safetySubtitle: 'Quick, professional guidelines for students to stay secure online.',
    safetyTipOne: 'Verify any suspicious links before clicking and never share passwords.',
    safetyTipTwo: 'Use strong unique passwords and enable two-factor authentication.',
    safetyTipThree: 'Be careful with personal information and keep your accounts private.',
    ideaPlaceholder: 'Type your startup idea here...',
    analyzeBtn: 'Analyze',
    scanStatus: 'Ready to scan',
    laserText: 'Laser scanning...',
    scoreLabel: 'Success Score',
    innovationLabel: 'Innovation',
    marketLabel: 'Market Potential',
    feasibilityLabel: 'Feasibility',
    chatHeader: 'AI Startup Advisor',
    chatInput: 'Ask about AI startups...',
    chatToggle: 'AI Mentor',
    footerText: 'Created by Student: Hazem Maree Ibrahim | Manar Al Iman Private School',
    initialBot: 'Hello founder, ask me anything about AI startups.',
  },
  ar: {
    toggle: 'English',
    topbarHeading: 'تسريع شركات الذكاء الاصطناعي للمؤسسين المبدعين.',
    heroLabel: 'ذكاء الشركات الناشئة',
    heroDescription: 'أطلق فكرتك الذكية مع تحليل فوري وتوجيه احترافي لبناء شركة ناشئة ناجحة.',
    analyzeNow: 'حلل الفكرة',
    openChat: 'اسأل المرشد',
    featureOneTitle: 'جزيئات تفاعلية',
    featureOneText: 'شبكة جزيئات متجاوبة تتحرك مع مؤشر الماوس بتوهج نيوني.',
    featureTwoTitle: 'مسح الذكاء الاصطناعي',
    featureTwoText: 'قم بتحليل الأفكار فورًا مع تسجيل النتائج ومؤشرات التقدم.',
    featureThreeTitle: 'مرشد دردشة ذكي',
    featureThreeText: 'احصل على نصائح تلقائية عن شركات الذكاء الاصطناعي ويُذكر مطورنا Hazem Maree.',
    analyzerTitle: 'محلل الأفكار الذكي',
    analyzerSubtitle: 'أدخل فكرة شركتك الناشئة ودع الماسح يقيم الابتكار والسوق والجدوى.',
    safetyTitle: 'نصائح السلامة الرقمية',
    safetySubtitle: 'إرشادات سريعة ومهنية للطلاب للبقاء آمنين على الإنترنت.',
    safetyTipOne: 'تحقق من الروابط المشبوهة قبل النقر ولا تشارك كلمات المرور أبداً.',
    safetyTipTwo: 'استخدم كلمات مرور قوية وفريدة وفعل المصادقة الثنائية.',
    safetyTipThree: 'احرص على خصوصية معلوماتك الشخصية وحافظ على حساباتك آمنة.',
    ideaPlaceholder: 'اكتب فكرة شركتك هنا...',
    analyzeBtn: 'حلل',
    scanStatus: 'جاهز للمسح',
    laserText: 'جاري المسح الليزري...',
    scoreLabel: 'درجة النجاح',
    innovationLabel: 'الابتكار',
    marketLabel: 'إمكانات السوق',
    feasibilityLabel: 'الجدوى',
    chatHeader: 'مستشار الشركات الذكية',
    chatInput: 'اسأل عن الشركات الذكية...',
    chatToggle: 'المرشد',
    footerText: 'Created by Student: Hazem Maree Ibrahim | Manar Al Iman Private School',
    initialBot: 'مرحبًا، اسألني عن تأسيس شركة ذكاء اصطناعي.',
  }
};

const elements = {
  topbarHeading: document.getElementById('topbarHeading'),
  heroLabel: document.getElementById('heroLabel'),
  heroDescription: document.getElementById('heroDescription'),
  analyzeNow: analyzeNow,
  openChat: openChat,
  featureOneTitle: document.getElementById('featureOneTitle'),
  featureOneText: document.getElementById('featureOneText'),
  featureTwoTitle: document.getElementById('featureTwoTitle'),
  featureTwoText: document.getElementById('featureTwoText'),
  featureThreeTitle: document.getElementById('featureThreeTitle'),
  featureThreeText: document.getElementById('featureThreeText'),
  analyzerTitle: document.getElementById('analyzerTitle'),
  analyzerSubtitle: document.getElementById('analyzerSubtitle'),
  safetyTitle: document.getElementById('safetyTitle'),
  safetySubtitle: document.getElementById('safetySubtitle'),
  safetyTipOne: document.getElementById('safetyTipOne'),
  safetyTipTwo: document.getElementById('safetyTipTwo'),
  safetyTipThree: document.getElementById('safetyTipThree'),
  ideaInput: ideaInput,
  analyzeBtn: analyzeBtn,
  scanStatus: scanStatus,
  laserText: document.getElementById('laserText'),
  scoreLabel: document.getElementById('scoreLabel'),
  innovationLabel: document.getElementById('innovationLabel'),
  marketLabel: document.getElementById('marketLabel'),
  feasibilityLabel: document.getElementById('feasibilityLabel'),
  chatHeader: document.getElementById('chatHeader'),
  chatInput: chatInput,
  chatToggle: chatToggle,
  footerText: document.getElementById('footerText'),
  initialBotMessage: document.getElementById('initialBotMessage')
};

let activeLang = 'en';

function typewriterEffect() {
  const chars = typewriterText.split('');
  let index = 0;
  const speed = 60;
  typewriterTarget.textContent = '';
  const interval = setInterval(() => {
    if (index < chars.length) {
      typewriterTarget.textContent += chars[index++];
    } else {
      clearInterval(interval);
    }
  }, speed);
}

function setLanguage(lang) {
  const locale = textMap[lang];
  Object.entries(locale).forEach(([key, value]) => {
    if (!elements[key]) return;
    const el = elements[key];
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = value;
    } else {
      el.textContent = value;
    }
  });
  langToggle.textContent = locale.toggle;
  document.body.classList.toggle('lang-ar', lang === 'ar');
  document.body.classList.toggle('lang-en', lang === 'en');
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  activeLang = lang;
}

function animateProgress(bar, value) {
  bar.style.width = value + '%';
}

function getRandomRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function runAnalyzer() {
  const idea = ideaInput.value.trim();
  if (!idea) {
    scanStatus.textContent = activeLang === 'ar' ? 'الرجاء إدخال فكرة' : 'Please enter your idea';
    return;
  }
  scanStatus.textContent = textMap[activeLang].laserText;
  scoreValue.textContent = '0%';
  innovationBar.style.width = '0%';
  marketBar.style.width = '0%';
  feasibilityBar.style.width = '0%';

  const targetScore = getRandomRange(87, 97);
  const innovationScore = getRandomRange(78, 94);
  const marketScore = getRandomRange(80, 96);
  const feasibilityScore = getRandomRange(74, 92);

  let currentScore = 0;
  const interval = setInterval(() => {
    if (currentScore >= targetScore) {
      clearInterval(interval);
      scanStatus.textContent = activeLang === 'ar' ? 'تم التقييم' : 'Scan complete';
    } else {
      currentScore += 1;
      scoreValue.textContent = currentScore + '%';
    }
  }, 18);

  setTimeout(() => animateProgress(innovationBar, innovationScore), 250);
  setTimeout(() => animateProgress(marketBar, marketScore), 500);
  setTimeout(() => animateProgress(feasibilityBar, feasibilityScore), 750);
}

function appendMessage(text, sender = 'bot') {
  const bubble = document.createElement('div');
  bubble.classList.add('message', sender);
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getChatReply(message) {
  const normalized = message.toLowerCase();
  const isArabic = activeLang === 'ar';

  if (normalized.includes('hazem') || normalized.includes('هازم') || normalized.includes('حازم')) {
    return isArabic
      ? 'Hazem Maree هو المطور وراء هذه التجربة. هو الذي بنى الواجهة المستقبلية، وتدفق المستشار الذكي، والتصميم البصري المتوهج على هذه الصفحة.'
      : 'Hazem Maree is the developer behind this AI startup experience. He built the futuristic interface, the smart advisor flow, and the glowing visual design on this page.';
  }

  if (normalized.includes('idea') || normalized.includes('concept') || normalized.includes('فكرة')) {
    return isArabic
      ? 'فكرتك قوية عندما تحل مشكلة حقيقية لفئة محددة. بعد ذلك أضف طبقة من الأتمتة والتخصيص حتى يصبح الحل لا غنى عنه.'
      : 'Great idea! The strongest AI startups start by solving a real problem for a specific audience, then layer in automation and personalization to make the solution feel indispensable.';
  }

  if (normalized.includes('market') || normalized.includes('customers') || normalized.includes('سوق') || normalized.includes('عملاء')) {
    return isArabic
      ? 'ابحث عن سوق ينمو بسرعة وله نقاط ألم واضحة. تحقق من صحة الفكرة من خلال مقابلات، ولاحظ سلوك المستخدم، ثم صمم ميزة الذكاء الاصطناعي حول ما يدفع الناس مقابله بالفعل.'
      : 'Look for a market that is growing fast and has clear pain points. Validate with interviews, observe behavior, and then design your AI feature around what people already pay for.';
  }

  if (normalized.includes('product') || normalized.includes('mvp') || normalized.includes('منتج')) {
    return isArabic
      ? 'ابنِ نموذجًا أوليًا يقدّم نتيجة واحدة قوية من الذكاء الاصطناعي، وليس مجموعة من الميزات. النجاح المبكر يأتي من الوضوح والبساطة عندما يرى المستخدمون قيمة فورية.'
      : 'Build an MVP that delivers one powerful AI outcome, not many features. Early traction comes from clarity and simplicity, especially when users can see immediate value.';
  }

  if (normalized.includes('fund') || normalized.includes('investment') || normalized.includes('pitch') || normalized.includes('تمويل')) {
    return isArabic
      ? 'المستثمرون يريدون رؤية مشكلة مقنعة، وفريق مؤسس قوي، ومقاييس قابلة للقياس، وخطة لتحقيق إيرادات قابلة للتوسع. أظهر لهم كيف يخلق نموذجك الذكي تميزًا مقارنة بالمنافسين.'
      : 'Investors want to see a compelling problem, a strong founding team, measurable metrics, and a path to scalable revenue. Show them how your AI model creates differentiation over competitors.';
  }

  if (normalized.includes('team') || normalized.includes('founder') || normalized.includes('فريق')) {
    return isArabic
      ? 'فريق متوازن يجمع بين الذكاء الاصطناعي، المنتج، والأعمال مثالي. إذا كانت قوتك في التكنولوجيا، فشارك مع شخص يفهم اكتشاف العملاء واستراتيجية الوصول للسوق.'
      : 'A balanced team with AI, product, and business skills is ideal. If your strength is technology, partner with someone who understands customer discovery and go-to-market strategy.';
  }

  if (normalized.includes('launch') || normalized.includes('go-to-market') || normalized.includes('growth') || normalized.includes('إطلاق')) {
    return isArabic
      ? 'يجب أن يركز الإطلاق على شريحة ضيقة ومستخدمي تبني مبكرين أقوياء. استخدم التسويق الشخصي، جلسات العرض، وحلقات التغذية الراجعة لتحويل المستخدمين الأوائل إلى دعاة للمنتج.'
      : 'Your launch should focus on a narrow niche and strong early adopters. Use personalized outreach, demo sessions, and feedback loops to turn pilot users into evangelists.';
  }

  if (normalized.includes('data') || normalized.includes('model') || normalized.includes('ai') || normalized.includes('بيانات') || normalized.includes('نموذج') || normalized.includes('ذكاء')) {
    return isArabic
      ? 'الذكاء الاصطناعي الجيد يعتمد على البيانات الجيدة. ابدأ بتحديد مصادر البيانات الأعلى قيمة التي يمكنك الوصول إليها، ثم طوّر نموذجك باستخدام إشارات المستخدم الحقيقية بدلاً من الدقة النظرية فقط.'
      : 'Good AI depends on good data. Start by identifying the highest-value data sources you can access, then iterate your model with real user signals rather than abstract accuracy alone.';
  }

  const replies = isArabic
    ? [
        'ركز على حل ألم حقيقي باستخدام الذكاء الاصطناعي وتحقق من صحة فكرتك بسرعة عبر مقابلات المستخدمين.',
        'عرض قيمة واضح ومقنع هو قلب كل شركة ذكاء اصطناعي ناجحة. اجعل رسالتك بسيطة ومباشرة.',
        'النجاح في الشركات الناشئة يجب أن يجمع بين الابتكار وسوق قوي وخطة تنفيذ قابلة للتوسع.',
        'ابدأ صغيرًا، وطور بسرعة، وكرر بناءً على تعليقات المستخدمين الحقيقية.',
        'صغ عرض القيمة الخاص بك حتى يصبح واضحًا تمامًا: ما المشكلة التي تحلها، ولمن، ولماذا باستخدام الذكاء الاصطناعي؟',
        'قِس تأثير مشروعك باستخدام مقاييس حقيقية: الاحتفاظ، التحويل، الوقت الموفر، أو زيادة الإيرادات.'
      ]
    : [
        'Focus on solving a real pain with AI and validate quickly using customer interviews.',
        'A strong pitch combines innovation, market demand, and a feasible roadmap.',
        'AI startups succeed when they pair cutting-edge models with clear business value.',
        'Start small, build fast, and tune your idea around real user feedback.',
        'Refine your value proposition until it is crystal clear: what problem are you solving, for whom, and why with AI?',
        'Measure the impact of your startup with real metrics: retention, conversion, time saved, or revenue uplift.'
      ];
  return replies[Math.floor(Math.random() * replies.length)];
}

function toggleChat() {
  chatWindow.classList.toggle('hidden');
}

function sendMessage() {
  const message = chatInput.value.trim();
  if (!message) return;
  appendMessage(message, 'user');
  chatInput.value = '';
  setTimeout(() => appendMessage(getChatReply(message), 'bot'), 550);
}

function initParticles() {
  if (window.particlesJS) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 70, density: { enable: true, value_area: 1100 } },
        color: { value: '#6cff92' },
        shape: { type: 'circle' },
        opacity: { value: 0.2, anim: { enable: true, speed: 1, opacity_min: 0.05 } },
        size: { value: 3, random: true },
        line_linked: { enable: true, distance: 160, color: '#6cff92', opacity: 0.13, width: 1 },
        move: { enable: true, speed: 2, direction: 'none', random: false, straight: false, out_mode: 'out' }
      },
      interactivity: {
        detect_on: 'canvas',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' } },
        modes: { grab: { distance: 180, line_linked: { opacity: 0.35 } }, push: { particles_nb: 4 } }
      },
      retina_detect: true
    });
  }
}

function initCursor() {
  const cursor = document.getElementById('cursor');
  window.addEventListener('mousemove', (event) => {
    cursor.style.left = event.clientX + 'px';
    cursor.style.top = event.clientY + 'px';
  });
  window.addEventListener('mousedown', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
  });
  window.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  });
}

langToggle.addEventListener('click', () => setLanguage(activeLang === 'en' ? 'ar' : 'en'));
analyzeBtn.addEventListener('click', runAnalyzer);
analyzeNow.addEventListener('click', () => document.getElementById('analyzerSection').scrollIntoView({ behavior: 'smooth' }));
openChat.addEventListener('click', () => chatWindow.classList.remove('hidden'));
chatToggle.addEventListener('click', toggleChat);
chatClose.addEventListener('click', () => chatWindow.classList.add('hidden'));
chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    sendMessage();
  }
});

window.addEventListener('load', () => {
  typewriterEffect();
  initParticles();
  initCursor();
  setLanguage('en');
});
