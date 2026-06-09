export interface IntegrationItem {
  id: string;
  name: string;
  type: string;
  badge: string;
  iconName: 'stripe' | 'slack' | 'database' | 'cpu' | 'github' | 'shopping-bag';
  activeCount: string;
  delay: number;
}

export interface FeatureItem {
  id: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  iconName: string;
  badgeEn: string;
  badgeUr: string;
  colorClass: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  roleEn: string;
  roleUr: string;
  company: string;
  feedbackEn: string;
  feedbackUr: string;
  rating: number;
  avatarSeed: string;
}

export interface FaqItem {
  id: string;
  questionEn: string;
  questionUr: string;
  answerEn: string;
  answerUr: string;
}

export const translations = {
  en: {
    navOverview: "Overview",
    navFeatures: "Features",
    navSandbox: "Sandbox Demo",
    navPricing: "Pricing Matrix",
    navFAQ: "FAQ",
    navContact: "Get in Touch",
    logoSubtext: "CLOUD AUTOMATION ENGINE",
    heroTagline: "✨ INTRODUCING AETHER AUTOMATION",
    heroHeadingBefore: "Automate your micro-workflows with ",
    heroHeadingHighlight: "AI precision",
    heroHeadingAfter: " & edge pipelines",
    heroSubheading: "Aether is the next-gen collaborative automation engine that connects your databases, custom webhooks, AI models, and communication systems instantly without server latency or custom logic overhead.",
    heroCTAStart: "Start Building Free",
    heroCTADemo: "Walkthrough Video",
    heroActiveNow: "Active Edge Pipelines",
    heroUptime: "Global Uptime Status",
    sandboxTitle: "Interactive Automation Sandbox",
    sandboxSub: "Test drive our live execution environment right on this page. Choose an incoming webhook trigger to watch the automation run in micro-seconds.",
    featuresTitle: "Engineered for High-Velocity Teams",
    featuresSub: "Launch instant workflows, synchronize cloud tables, and coordinate AI endpoints easily. Designed with a gorgeous drag-and-drop structural mental model.",
    calculatorTitle: "Interactive savings & Roi metric",
    calculatorSub: "Configure your monthly transactions capacity below to compute your saved engineer hours, server costs, and the ideal tier match.",
    pricingTitle: "Simple, Transparent Tiering",
    pricingSub: "Choose the scale that guarantees your execution speed. Scale up or scale down as you grow, with no hidden installation fees.",
    faqTitle: "Common Clear Queries",
    faqSub: "Find honest answers about API rate limits, self-hosting packages, custom triggers, and enterprise security guarantees.",
    contactTitle: "Initiate Dedicated SLA Consultation",
    contactSub: "Have complex distributed message needs? Our technical architect division is available for direct active onboarding onboarding.",
    bentoHeader: "SUPERIOR SaaS INFRASTRUCTURE",
    testimonialsTitle: "Trusted by Rapid Builders",
    testimonialsSub: "Read how leading engineering teams accelerated deployment cycles from months to milliseconds.",
    integrationsHeader: "COMPREHENSIVE ECOSYSTEM",
    integrationsTitle: "Connect absolute integrations in seconds",
    integrationsSub: "Plug Aether directly into the services your company already uses. No complex auth handshakes or painful setup procedures.",
    currencySymbol: "$",
    calculatedPlan: "Recommended Tier:",
    devHoursSaved: "Developer Hours Saved / mo",
    costSavings: "Estimated Cost Saved / mo",
    sliderLabel: "Active Monthly Transactions / events",
    billingToggleMonthly: "Monthly Billing",
    billingToggleYearly: "Yearly Billing (20% Off)",
    mostPopular: "Most Popular",
    getStartedButton: "Select Plan",
    customQuote: "Get Quote",
    faqSearchPlaceholder: "Search frequently asked questions...",
    formName: "Your Name",
    formEmail: "Work Email Address",
    formTarget: "Main Work Integration Target",
    formMessage: "Tell us about your team's workflow requirements",
    formSubmit: "Book My Architectural Call",
    formSubmitting: "Securing Connection Node...",
    formSuccess: "Architectural Call Scheduled!",
    formSuccessDesc: "Our systems have routed your request. A senior DevOps expert will reach out directly on your work email in 2 hours.",
    operationsText: "Operations",
    completedText: "Completed",
    failedText: "Engine Error",
    activeText: "Processing",
    selectTriggerPrompt: "Click a trigger webhook block to simulate pipeline",
    terminalTitle: "Incoming webhook dynamic log viewer",
    terminalClear: "Clear Logs",
    logsTitle: "Active Webhook Logs",
    pipelineHeader: "Pipeline Execution Flow",
  },
  ur: {
    navOverview: "Sarsari Nazar",
    navFeatures: "Khaasiyaat",
    navSandbox: "Live Tajruba / Sandbox",
    navPricing: "Qemat Matrix",
    navFAQ: "Sawaal Jawaab",
    navContact: "Rabta Karein",
    logoSubtext: "CLOUD AUTOMATION ENGINE",
    heroTagline: "✨ INTRODUCING AETHER AUTOMATION",
    heroHeadingBefore: "Apne tamaam workflows ko ",
    heroHeadingHighlight: "AI ki chatak",
    heroHeadingAfter: " aur edge pipelines se automatic banayein",
    heroSubheading: "Aether agalay zamane ka collaborative automation system hai jo apke database, webhooks, aur AI models ko bina kisi server latency ya mushkil custom programming ke aapas mein jor deta hai.",
    heroCTAStart: "Muft Shuru Karein",
    heroCTADemo: "Walkthrough Video Dekhein",
    heroActiveNow: "Chaltay Huway Edge Pipelines",
    heroUptime: "Global Uptime Status",
    sandboxTitle: "Interactive Automation Sandbox (Tajrubagah)",
    sandboxSub: "Humara live platform abhi azmayein. Ek webhook trigger select karein aur millisecond cloud action ki live simulation dekhein.",
    featuresTitle: "Tez-Raftaar Teams Ke Liye Khas Toor Par Tayyar",
    featuresSub: "Behtareen visual editor ki madad se automatic workflows bachaen aur cloud database sync chalaen. Ghanton ka mushkil kaam ab minutes mein.",
    calculatorTitle: "Interactive Savings aur Bachat Calculator",
    calculatorSub: "Neeche diye slider se apne mahana transactions ya events select karein, aur andazan bache hue paise aur bache hue ghante dekhein.",
    pricingTitle: "Asaan aur Saaf Suthri Qematein",
    pricingSub: "Apni zaroorat ke mutabiq sahi package dhoondein. Kisi bhi waqt cancel karein, koi hidden fees nahi hai.",
    faqTitle: "Aam Tor Par Pooche Jane Wale Sawaal",
    faqSub: "Apni tasalli ke liye hamare clear aur nihayat hi asaan sawalat aur jawabat parhein.",
    contactTitle: "Humari SLA Support Team Se Rabta Karein",
    contactSub: "Koi sawaal hai ya baray scale ka system banana chahte hain? Humari technical team aapki madad ke liye har waqt hazir hai.",
    bentoHeader: "BEHTAREEN SaaS INFRASTRUCTURE",
    testimonialsTitle: "Humare Khush-haal Users",
    testimonialsSub: "Dekhein ke kaise doosri companies ne apna kaam asan aur 10-guna tez kiya.",
    integrationsHeader: "BAHUT BARI INTEGRATIONS COALITION",
    integrationsTitle: "Apne pasandeeda tools ko seconds mein jorein",
    integrationsSub: "Aether ko un services se connect karein jo aap pehle se use kar rahe hain. Baghair kisi mushkil authorization ya lamba-chaura intezar ke.",
    currencySymbol: "Rs ",
    calculatedPlan: "Aap ke liye sahi package:",
    devHoursSaved: "Developer Ke Bache Hue Ghante / mahana",
    costSavings: "Mahana Bachat Ka Andaza",
    sliderLabel: "Mahana Active Event Transactions",
    billingToggleMonthly: "Mahana Billing",
    billingToggleYearly: "Salana Billing (20% Bachat)",
    mostPopular: "Zayada Biknay Wala",
    getStartedButton: "Plan Select Karein",
    customQuote: "Hisaab Lagayein",
    faqSearchPlaceholder: "Sawaalaat mein dhoondein...",
    formName: "Aap ka Naam",
    formEmail: "Email Address",
    formTarget: "Pasandida Integration Tool",
    formMessage: "Apni software requirements ke bare mein likhein",
    formSubmit: "Humari Architectural Call Book Karein",
    formSubmitting: "Connection Node Secure Ho Raha Hai...",
    formSuccess: "Architectural Call Schedule Ho Gayi!",
    formSuccessDesc: "Aap ki request humare systems tak pahunch gayi hai. Ek senior DevOps expert aglay 2 ghante mein aap se raabta karega.",
    operationsText: "Operations",
    completedText: "Mukammal",
    failedText: "Sytem Error",
    activeText: "Chalu Hai",
    selectTriggerPrompt: "Simulation chalane ke liye trigger block par click karein",
    terminalTitle: "Incoming webhook dynamic log viewer",
    terminalClear: "Screen Saaf Karein",
    logsTitle: "Active Webhook Logs",
    pipelineHeader: "Pipeline Execution Flow",
  }
};

export const integrationsList: IntegrationItem[] = [
  { id: 'int-stripe', name: 'Stripe API Gateway', type: 'Payments & Billing', badge: 'v4 Native', iconName: 'stripe', activeCount: '2.4M Runs/day', delay: 100 },
  { id: 'int-slack', name: 'Slack Webhooks v2', type: 'Instant Notifications', badge: 'SSE Async', iconName: 'slack', activeCount: '8.1M Runs/day', delay: 200 },
  { id: 'int-postgres', name: 'Postgres Supabase Engine', type: 'Durable Sync Storage', badge: 'Row-Level Locked', iconName: 'database', activeCount: '15.2M Runs/day', delay: 300 },
  { id: 'int-openai', name: 'Cognitive OpenAI Node', type: 'AI Semantic Execution', badge: 'GPT-o3 Core', iconName: 'cpu', activeCount: '1.8M Runs/day', delay: 400 },
  { id: 'int-github', name: 'GitHub Action Trigger', type: 'Continuous Platform Deployment', badge: 'SSH Direct', iconName: 'github', activeCount: '4.5M Runs/day', delay: 500 },
  { id: 'int-shopify', name: 'Shopify Storefront Sync', type: 'E-commerce Webhook Handlers', badge: 'REST / GraphQL', iconName: 'shopping-bag', activeCount: '6.2M Runs/day', delay: 600 }
];

export const featureItems: FeatureItem[] = [
  {
    id: 'feat-sync',
    titleEn: '100ms Event Synchronization',
    titleUr: '100ms Fauri Event Syncing',
    descriptionEn: 'Sync user data, payments, and system states globally under 100 milliseconds using edge clusters.',
    descriptionUr: 'User data, payments, aur system states ko global star pe 100ms ke andar sync karein bina latency ke.',
    iconName: 'database',
    badgeEn: 'Edge Powered',
    badgeUr: 'Nihayat Tez',
    colorClass: 'from-emerald-500/20 to-teal-500/5 hover:border-emerald-500/40'
  },
  {
    id: 'feat-ai',
    titleEn: 'Cognitive Semantic Logic Router',
    titleUr: 'Cognitive Semantic Logic Router',
    descriptionEn: 'Let AI dynamically triage, classify, and execute code pathways based on raw customer actions automatically.',
    descriptionUr: 'Apna system AI ke hawalay karein jo customer ke inputs ko dekh kar automatic code routes chala sake.',
    iconName: 'cpu',
    badgeEn: 'AI Intelligence',
    badgeUr: 'Ameer Dimaghi AI',
    colorClass: 'from-violet-500/20 to-purple-500/5 hover:border-violet-500/40'
  },
  {
    id: 'feat-secure',
    titleEn: 'Cryptographic Credential Safe',
    titleUr: 'Cryptographic Vault Safety',
    descriptionEn: 'Your secrets and access keys are sealed inside physical HSM hardware using double-wrap secure AES-256 shields.',
    descriptionUr: 'Aap ke tamaam API keys aur passwords hardware systems ke andar double-wrap secure AES-256 encrypted rahete hain.',
    iconName: 'shield',
    badgeEn: 'Military Vault',
    badgeUr: 'Poori Hifazat',
    colorClass: 'from-amber-500/20 to-orange-500/5 hover:border-amber-500/40'
  },
  {
    id: 'feat-pipeline',
    titleEn: 'Visual Multi-Node Builder',
    titleUr: 'Visual Multi-Node Builder',
    descriptionEn: 'Create powerful execution plans using an interactive nodes drag workflow that transforms to clean JSON code configurations.',
    descriptionUr: 'Asaan visual blocks ki tarah nodes rachein jo automatic system execution schema mein badal jate hain.',
    iconName: 'workflow',
    badgeEn: 'No-Code Canvas',
    badgeUr: 'Bina Code Editor',
    colorClass: 'from-blue-500/20 to-cyan-500/5 hover:border-blue-500/40'
  }
];

export const testimonialItems: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    roleEn: 'VP of Platform Infrastructure',
    roleUr: 'VP Platform Infrastructure',
    company: 'DevFlow Systems',
    feedbackEn: 'Aether completely reshuffled our pipeline deployment architecture. We replaced over 4,000 lines of custom trigger and auth logic with a clean visual node setup that just scales.',
    feedbackUr: 'Aether ne hamare pipelines ke puray tareeqe ko badal diya. Hum ne 4,000 lines se zyada ganda custom sync code hata kar inka asan aur behtareen node system chalaya jo fauri scale hota hai.',
    rating: 5,
    avatarSeed: 'sarah'
  },
  {
    id: 'test-2',
    name: 'Zia-ur-Rahman',
    roleEn: 'Chief Architect Officer',
    roleUr: 'Chief Technical Architect',
    company: 'PakData Solutions',
    feedbackEn: 'The low-latency edge caching and instant local webhook response in Roman Urdu and English configs was a lifesaver for our regional multi-lingual systems. Highly recommended template.',
    feedbackUr: 'Kam latency aur fauri webhook response ne humare double zuban (English, Urdu) systems ko boht faida diya. Ye modern SaaS template behtareen craftsmanship ki sachi misal hai.',
    rating: 5,
    avatarSeed: 'zia'
  },
  {
    id: 'test-3',
    name: 'Liam Chen',
    roleEn: 'Lead Software Engineer',
    roleUr: 'Senior Software Director',
    company: 'SoraLabs AI',
    feedbackEn: 'The real-time terminal sandbox debugger lets us test operations directly with dynamic data. It works faster than other market orchestrators. A brilliant SaaS landing page execution!',
    feedbackUr: 'Inka real-time debug sandbox hamare teams ko live data check karne deta hai bina code deploy kiye. Kisi bhi doosre platform se boht behtar aur boht zyada responsive hai.',
    rating: 5,
    avatarSeed: 'liam'
  }
];

export const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    questionEn: 'Is Aether secure enough for production enterprise databases?',
    questionUr: 'Kya Aether production-level database ke liye bilkul secure hai?',
    answerEn: 'Yes, Aether enforces end-to-end TLS 1.3 connectivity, encrypts connection keys in physical vault hardware HSM, and complies with SOC-2 standard rules.',
    answerUr: 'Ji haan, Aether end-to-end TLS 1.3 encryption use karta hai aur aap ke sensitive security keys ko physical HSM hardware me save kiya jata hai taake security tight rahe.'
  },
  {
    id: 'faq-2',
    questionEn: 'How does the monthly slider billing rate compute?',
    questionUr: 'Slider pe jo rate aata hai, uski calculation kaise hoti hai?',
    answerEn: 'We measure the active volume of server operations that enter Aether. Free tier includes up to 10,000 operations per month, while Pro scales custom operations with flat micro-fees.',
    answerUr: 'Hum mahana operations (chalti hui triggers) ki ginti karte hain. Free package me har mahine 10,000 operations muft miltay hain, aur Pro package me sasti fee ke sath mazeed operations milte hain.'
  },
  {
    id: 'faq-3',
    questionEn: 'Can we self-host Aether nodes inside virtual private clouds?',
    questionUr: 'Kya hum Aether ko apne Private Cloud engine par self-host kar sakte hain?',
    answerEn: 'Our Enterprise package offers official Kubernetes Helm charts that allow deployment directly inside AWS (EKS), GCP (GKE), or local edge nodes safely.',
    answerUr: 'Bilkul! Humare Enterprise deal me aapko Kubernetes ki absolute Helm charts milti hain jis se aap ise aasani se AWS, Google Cloud ya apne private edge nodes par chala saktay hain.'
  },
  {
    id: 'faq-4',
    questionEn: 'What happens if we reach our active transaction limits mid-month?',
    questionUr: 'Agar limit mahiney ke darmiyan me poori ho jaye to system band ho jayega?',
    answerEn: 'Aether never shuts down your live operations. Instead, we transition to a comfortable soft-limit status, and send email warning alerts with 3 days of buffering before invoicing.',
    answerUr: 'Aether aap ke chalte hue connections ko hargiz band nahi karta. Hum aapko ek "soft limit" buffering period dete hain aur 3 din pehle email pe notify karte hain taake aap up-grade kar sakein.'
  }
];

export interface SandboxTrigger {
  id: string;
  nameEn: string;
  nameUr: string;
  iconName: 'user-plus' | 'mail' | 'credit-card' | 'slack';
  payload: object;
}

export const sandboxTriggers: SandboxTrigger[] = [
  {
    id: 'trig-user',
    nameEn: 'User Joined standard Hook',
    nameUr: 'Naye User Dakhla Event',
    iconName: 'user-plus',
    payload: {
      event: "user.created",
      timestamp: 1780564200,
      data: {
        userId: "usr_9f2a4",
        email: "karim.ismail@gmail.com",
        plan: "Enterprise_Trial",
        geo: "Karachi, PK"
      }
    }
  },
  {
    id: 'trig-ai',
    nameEn: 'Generate Support Reply Token',
    nameUr: 'AI Answer Automation Token',
    iconName: 'mail',
    payload: {
      event: "ai.completion",
      prompt: "Can we downgrade?",
      data: {
        ticketId: "tck_7831ac",
        sentiment: "neutral_concern",
        suggestedPlan: "Pro_Yearly"
      }
    }
  },
  {
    id: 'trig-stripe',
    nameEn: 'Process Stripe Payment Guard',
    nameUr: 'Stripe Payment Recieved Event',
    iconName: 'credit-card',
    payload: {
      event: "payment.charge_success",
      gateway: "stripe_v3",
      data: {
        invoiceId: "inv_450s19",
        amountCents: 4900,
        currency: "usd",
        status: "succeeded"
      }
    }
  },
  {
    id: 'trig-slack',
    nameEn: 'Publish Slack Team Alert',
    nameUr: 'Slack Notification Alert Hook',
    iconName: 'slack',
    payload: {
      event: "slack.post_message",
      channel: "#dev-pipeline",
      data: {
        text: "⚡ CRITICAL PIPELINE RESOLVED: inv_450s19 processed under 43ms. Status code: 200.",
        mention: "@devops-leads"
      }
    }
  }
];
