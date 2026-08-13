export type Language = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';
export type Theme = 'dark' | 'light';

export const TRANSLATIONS = {
  en: {
    // Top Bar
    systemName: "ALI PORTFOLIO",
    version: "v2.0",
    welcome: "WELCOME, ALI",
    statusOnline: "ONLINE",
    systemStatus: "PORTFOLIO STATUS",
    recruiterMode: "RECRUITER MODE",
    terminal: "TERMINAL",
    aiAssistant: "AI ASSISTANT",
    langCode: "EN",
    runBoot: "RUN BOOT",

    // Sidebar Nav
    sidebarTitle: "NAVIGATION",
    dashboard: "DASHBOARD",
    about: "ABOUT",
    projects: "PROJECTS",
    aiLab: "AI LAB",
    building: "GRADUATION LAB",
    education: "EDUCATION",
    certificates: "CERTIFICATES",
    activity: "BUILD LOG",
    contact: "CONTACT",

    // Navigation & Folder Exit
    backToDashboard: "← BACK TO DASHBOARD",
    backToDashboardAr: "الرجوع إلى لوحة التحكم ←",

    // Hero Section
    personName: "ALI ABU SALAH",
    systemVersionBadge: "ALI PORTFOLIO v2.0 — AI & DATA SCIENCE",
    operatingSystemTag: "AI ENGINEER & DATA SCIENTIST PORTFOLIO",
    roles: [
      "AI ENGINEER",
      "DATA SCIENTIST",
      "MACHINE LEARNING RESEARCHER",
      "COMPUTER VISION RESEARCHER"
    ],
    heroBio: "I build practical AI systems from raw data to end-user applications, focusing on LLMs, RAG, Computer Vision, and Data Analytics.",
    capsuleUcas: "UCAS — Data Science & AI",
    capsuleLlm: "LLMs & Computer Vision",
    capsuleCreator: "Founder — SkillAI Academy",
    capsuleLocation: "Gaza, Palestine",
    viewProjects: "VIEW PROJECTS",
    downloadCV: "DOWNLOAD CV",
    openFullCLI: "OPEN FULL CLI",
    whoamiCmd: "whoami",
    whoamiOutput: "ali_abu_salah — AI Engineer & Data Scientist",
    catFocusCmd: "cat focus.txt",
    catFocusOutput: [
      "• LLM Applications & RAG Systems",
      "• Natural Language to SQL Translation — SmartSQL",
      "• Computer Vision (YOLO12) Damage Assessment"
    ],
    locateCmd: "locate ali",
    locateOutput: "Gaza, Palestine 📍",
    lsProjectsCmd: "ls projects/",
    terminalLsOutput: "rag-pdf-image-understanding/  smartsql-ai/  ai-pricing-assistant/",

    // Stats Bar
    statProjects: "5+ AI & DATA PROJECTS",
    statProjectsSub: "GitHub Repositories",
    statDomains: "4 CORE TECH DOMAINS",
    statDomainsSub: "RAG, Vision, NLP, Data Science",
    statGrad: "GRADUATION RESEARCH",
    statGradSub: "Building Damage Assessment",
    statDegree: "4TH YEAR / SENIOR",
    statDegreeSub: "Data Science & AI",

    // Marquee
    marqueeTexts: [
      "OPEN TO AI & DATA SCIENCE OPPORTUNITIES — AVAILABLE FOR WORK",
      "LEARN → BUILD → TEST → SHARE",
      "SKILLAI ACADEMY INITIATIVE",
      "GRADUATION RESEARCH: BUILDING DAMAGE ASSESSMENT"
    ],

    // Tech Arsenal
    techArsenalTitle: "TECH ARSENAL & PROOF OF WORK",
    exploreAILab: "EXPLORE AI LAB →",

    // Folders & Featured Projects
    desktopFoldersTitle: "SYSTEM DIRECTORY FOLDERS",
    featuredProjectsTitle: "FEATURED PROJECTS — LIVE PREVIEW",
    viewAllProjects: "VIEW ALL",
    inspectRepo: "INSPECT REPOSITORY",

    // System Overview
    systemOverviewTitle: "SYSTEM OVERVIEW",
    profileSummaryFile: "PROFILE_SUMMARY.TXT",
    readFullAbout: "READ FULL ABOUT ME",
    academicsFile: "ACADEMIC_DEGREES.SYS",
    inspectAcademics: "INSPECT ACADEMICS",
    initiativeFile: "SKILLAI_ACADEMY.INITIATIVE",
    visitInitiative: "VISIT @skillai_academy",
    contactFounder: "CONTACT FOUNDER",
    followTheBuild: "FOLLOW THE BUILD",

    // Module Page Titles & Subtitles
    aboutModuleTitle: "ABOUT ALI ABU SALAH",
    aboutModuleSub: "MODULE 01 // BIOGRAPHY & CORE PHILOSOPHY",
    aboutBioHeader: "PHILOSOPHY & APPROACH",
    aboutFullText: `I build practical AI systems from raw data to end-user applications, focusing on LLMs, RAG, Computer Vision, and Data Analytics.

I work on end-to-end solutions combining model development, API engineering, data pipelines, and transforming models into usable tools.

Learn → Build → Test → Share.`,
    systemSpecsHeader: "SYSTEM SPECIFICATIONS",
    specTitle: "ROLE",
    specEducation: "EDUCATION",
    specLocation: "LOCATION",
    specStatus: "STATUS",

    projectsModuleTitle: "ALL FEATURED PROJECTS",
    projectsModuleSub: "MODULE 02 // REPOSITORIES & PREVIEWS",
    verifiedReposCount: "6 PROJECT REPOSITORIES",

    aiLabModuleTitle: "AI LAB & MODEL ARCHITECTURES",
    aiLabModuleSub: "MODULE 03 // INTELLIGENCE PIPELINES & SKILLS",
    aiLabIntro: "Interactive map of AI capabilities, vector retrieval workflows, and technical skill matrices.",

    buildingModuleTitle: "GRADUATION RESEARCH LAB",
    buildingModuleSub: "MODULE 04 // COMPUTER VISION RESEARCH",
    buildingProjectName: "AI-Based Building Damage Assessment",

    educationModuleTitle: "EDUCATION & DEGREE PROGRAM",
    educationModuleSub: "MODULE 05 // ACADEMIC BACKGROUND",
    focusAreasHeader: "FOCUS AREAS & SPECIALIZATIONS:",

    certificatesModuleTitle: "CERTIFICATES & LEARNING RECORDS",
    certificatesModuleSub: "MODULE 06 // CREDENTIALS & CERTIFICATIONS",

    activityModuleTitle: "SYSTEM BUILD LOG",
    activityModuleSub: "MODULE 07 // DEVELOPMENT CHRONOLOGY",

    contactModuleTitle: "GET IN TOUCH WITH ALI",
    contactModuleSub: "MODULE 08 // COMMUNICATION CHANNEL",
    contactIntro: "Open for AI & Data Science roles, research collaborations, contract engineering, and content initiatives. Let's build something useful.",
    primaryEmail: "PRIMARY EMAIL",
    sendEmail: "SEND EMAIL",
    linkedinProfile: "LINKEDIN PROFILE",
    connectLinkedin: "CONNECT ON LINKEDIN",
    githubRepos: "GITHUB REPOSITORIES",
    inspectCode: "INSPECT CODE",
    xProfile: "X / TWITTER",
    visitX: "VISIT @alikamalsalah",

    // Footer
    footerStatus: "ALL SYSTEMS OPERATIONAL",
    footerCopyright: "DESIGNED FOR ALI ABU SALAH • AI ENGINEER & DATA SCIENTIST",

    // Modals
    closeWindow: "CLOSE",
    recruiterTitle: "RECRUITER & HIRING MANAGER DASHBOARD",
    recruiterSub: "Quick executive summary for hiring teams",
    candidate: "CANDIDATE",
    keyQualifications: "KEY QUALIFICATIONS",
    targetRoles: "TARGET ROLES",
    viewResumePDF: "VIEW RESUME PDF",

    cvViewerTitle: "CURRICULUM VITAE / RESUME",
    cvViewerSub: "Verified Academic & Engineering Record",
    downloadPDF: "DOWNLOAD PDF",

    terminalTitle: "ALI OS COMMAND LINE INTERFACE",
    terminalHelpText: "Type 'help' to view available system commands.",

    aiAssistantTitle: "ALI OS INTELLIGENT ASSISTANT",
    aiAssistantSub: "AI Chat Interface powered by Gemini",
    askAssistantPlaceholder: "Ask Ali's AI Assistant anything about his experience, projects, or skills...",

    projectDetailTitle: "SYSTEM DEEP DIVE & OVERVIEW",
    projectPipelineHeader: "SYSTEM ARCHITECTURE & DATA FLOW PIPELINE",
    projectTechHeader: "COMPLETE TECHNOLOGY STACK",
    projectStatus: "STATUS: COMPLETED"
  },

  ar: {
    // Top Bar
    systemName: "بورتفوليو علي",
    version: "v2.0",
    welcome: "مرحبًا، علي",
    statusOnline: "متصل",
    systemStatus: "حالة البورتفوليو",
    recruiterMode: "وضع التوظيف",
    terminal: "واجهة الأوامر",
    aiAssistant: "المساعد الذكي",
    langCode: "ع",
    runBoot: "تشغيل BOOT",

    // Sidebar Nav
    sidebarTitle: "قائمة التنقل",
    dashboard: "لوحة التحكم",
    about: "نبذة عني",
    projects: "المشاريع",
    aiLab: "مختبر AI",
    building: "مختبر التخرج",
    education: "التعليم",
    certificates: "الشهادات",
    activity: "سجل البناء",
    contact: "تواصل معي",

    // Navigation & Folder Exit
    backToDashboard: "الرجوع إلى لوحة التحكم ←",
    backToDashboardAr: "الرجوع إلى لوحة التحكم ←",

    // Hero Section
    personName: "علي أبو صلاح",
    systemVersionBadge: "علي أبو صلاح — بورتفوليو v2.0",
    operatingSystemTag: "بورتفوليو هندسة الذكاء الاصطناعي وعلم البيانات",
    roles: [
      "مهندس ذكاء اصطناعي",
      "عالم بيانات",
      "باحث في تعلم الآلة",
      "باحث في الرؤية الحاسوبية"
    ],
    heroBio: "أبني أنظمة ذكاء اصطناعي عملية تبدأ من البيانات وتنتهي بتطبيق قابل للاستخدام، مع تركيز على LLMs وRAG والرؤية الحاسوبية وتحليل البيانات.",
    capsuleUcas: "UCAS — علوم البيانات والذكاء الاصطناعي",
    capsuleLlm: "النماذج اللغوية والرؤية الحاسوبية",
    capsuleCreator: "مؤسس SkillAI Academy",
    capsuleLocation: "غزة، فلسطين",
    viewProjects: "عرض المشاريع",
    downloadCV: "تحميل السيرة الذاتية",
    openFullCLI: "فتح واجهة الأوامر",
    whoamiCmd: "whoami",
    whoamiOutput: "علي أبو صلاح — مهندس ذكاء اصطناعي وعالم بيانات",
    catFocusCmd: "cat focus.txt",
    catFocusOutput: [
      "• تطبيقات LLM وأنظمة RAG",
      "• تحويل اللغة الطبيعية إلى SQL — SmartSQL",
      "• كشف أضرار المباني بالرؤية الحاسوبية (YOLO12)"
    ],
    locateCmd: "locate ali",
    locateOutput: "غزة، فلسطين 📍",
    lsProjectsCmd: "ls projects/",
    terminalLsOutput: "rag-pdf-image-understanding/  smartsql-ai/  ai-pricing-assistant/",

    // Stats Bar
    statProjects: "5+ مشاريع AI & Data",
    statProjectsSub: "مستودعات موثقة على GitHub",
    statDomains: "4 مجالات تقنية رئيسية",
    statDomainsSub: "RAG, Computer Vision, NLP, Data Science",
    statGrad: "مشروع التخرج",
    statGradSub: "كشف أضرار المباني",
    statDegree: "السنة الأكاديمية",
    statDegreeSub: "علوم البيانات والذكاء الاصطناعي",

    // Marquee
    marqueeTexts: [
      "متاح لفرص العمل في الذكاء الاصطناعي وعلم البيانات — OPEN TO OPPORTUNITIES",
      "أتعلم ← أبني ← أختبر ← أشارك",
      "مبادرة SkillAI Academy",
      "بحث التخرج: تقييم أضرار المباني بالرؤية الحاسوبية"
    ],

    // Tech Arsenal
    techArsenalTitle: "ترسانة التقنيات وأدلة الإنجاز",
    exploreAILab: "استكشف مختبر AI ←",

    // Folders & Featured Projects
    desktopFoldersTitle: "مجلدات النظام",
    featuredProjectsTitle: "المشاريع المميزة — المعاينة الحية",
    viewAllProjects: "عرض الكل",
    inspectRepo: "معاينة المستودع",

    // System Overview
    systemOverviewTitle: "نظرة عامة على النظام",
    profileSummaryFile: "PROFILE_SUMMARY.TXT",
    readFullAbout: "قراءة التفاصيل الكاملة",
    academicsFile: "ACADEMIC_DEGREES.SYS",
    inspectAcademics: "فحص المؤهلات الأكاديمية",
    initiativeFile: "SKILLAI_ACADEMY.INITIATIVE",
    visitInitiative: "زيارة @skillai_academy",
    contactFounder: "تواصل مع المؤسس",
    followTheBuild: "متابعة مسار البناء",

    // Module Page Titles & Subtitles
    aboutModuleTitle: "عن علي أبو صلاح",
    aboutModuleSub: "الوحدة 01 // الفلسفة والرؤية العملية",
    aboutBioHeader: "طريقة التفكير والعمل",
    aboutFullText: `أبني أنظمة ذكاء اصطناعي عملية تبدأ من البيانات وتنتهي بتطبيق قابل للاستخدام، مع تركيز على LLMs وRAG والرؤية الحاسوبية وتحليل البيانات.

أعمل على مشاريع تجمع بين تطوير النماذج، بناء الـ APIs، هندسة البيانات، وتحويل النماذج إلى أدوات عملية.

أتعلم ← أبني ← أختبر ← أشارك.`,
    systemSpecsHeader: "مواصفات النظام",
    specTitle: "المسمى الوظيفي",
    specEducation: "التعليم",
    specLocation: "الموقع",
    specStatus: "الحالة",

    projectsModuleTitle: "جميع المشاريع المميزة",
    projectsModuleSub: "الوحدة 02 // المستودعات والمعاينات",
    verifiedReposCount: "6 مشاريع تقنية",

    aiLabModuleTitle: "مختبر الذكاء الاصطناعي وهندسة النماذج",
    aiLabModuleSub: "الوحدة 03 // أنابيب الذكاء والمهارات",
    aiLabIntro: "خريطة تفاعلية لإمكانيات الذكاء الاصطناعي، مسارات البحث الموجه، ومصفوفات المهارات التقنية.",

    buildingModuleTitle: "مختبر بحث التخرج",
    buildingModuleSub: "الوحدة 04 // أبحاث الرؤية الحاسوبية",
    buildingProjectName: "نظام تقييم أضرار المباني بالذكاء الاصطناعي",

    educationModuleTitle: "التعليم والبرنامج الأكاديمي",
    educationModuleSub: "الوحدة 05 // الخلفية الأكاديمية",
    focusAreasHeader: "مجالات التركيز والتخصص:",

    certificatesModuleTitle: "الشهادات وسجلات التعلم",
    certificatesModuleSub: "الوحدة 06 // المؤهلات والشهادات",

    activityModuleTitle: "سجل بناء النظام",
    activityModuleSub: "الوحدة 07 // التسلسل الزمني للتطوير",

    contactModuleTitle: "تواصل مع علي",
    contactModuleSub: "الوحدة 08 // قنوات الاتصال",
    contactIntro: "هل لديك مشروع أو فرصة؟ لنتحدث. متاح لوظائف الذكاء الاصطناعي وعلوم البيانات، التعاون البحثي، والمشاريع التقنية.",
    primaryEmail: "البريد الإلكتروني الرئيسي",
    sendEmail: "إرسال بريد إلكتروني",
    linkedinProfile: "الملف الشخصي على LINKEDIN",
    connectLinkedin: "التواصل عبر LINKEDIN",
    githubRepos: "مستودعات GITHUB",
    inspectCode: "فحص الكود",
    xProfile: "حساب X (تويتر)",
    visitX: "متابعة alikamalsalah@",

    // Footer
    footerStatus: "جميع الأنظمة تعمل بنجاح",
    footerCopyright: "تصميم لعلي أبو صلاح • مهندس ذكاء اصطناعي وعالم بيانات",

    // Modals
    closeWindow: "إغلاق",
    recruiterTitle: "لوحة مسؤول التوظيف",
    recruiterSub: "ملخص تنفيذي سريع لفرق التوظيف",
    candidate: "المرشح",
    keyQualifications: "المؤهلات الرئيسية",
    targetRoles: "الأدوار المستهدفة",
    viewResumePDF: "معاينة السيرة الذاتية PDF",

    cvViewerTitle: "السيرة الذاتية / CV",
    cvViewerSub: "السجل الأكاديمي والهندسي الموثق",
    downloadPDF: "تحميل PDF",

    terminalTitle: "واجهة سطر الأوامر (CLI)",
    terminalHelpText: "اكتب 'help' لعرض الأوامر المتاحة.",

    aiAssistantTitle: "مساعد علي الذكي",
    aiAssistantSub: "مساعد تفاعلي مدعوم بـ Gemini",
    askAssistantPlaceholder: "اسأل المساعد الذكي أي شيء عن خبرات علي، مشاريعه، أو مهاراته...",

    projectDetailTitle: "التحليل العميق وبنية النظام",
    projectPipelineHeader: "معمارية النظام ومسار تدفق البيانات",
    projectTechHeader: "الحزمة التقنية الكاملة",
    projectStatus: "الحالة: مكتمل"
  }
};

