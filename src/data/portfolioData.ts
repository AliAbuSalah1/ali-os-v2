import { Project, TechSkill, SystemFolder, EducationRecord, CertificateRecord, BuildLogEntry } from '../types';

export const PROFILE_DATA = {
  name: "ALI ABU SALAH",
  systemName: "ALI OS",
  version: "v2.0",
  title: "AI Engineer & Data Scientist",
  tagline: "Turning data, ideas, and intelligent models into working systems.",
  location: "Gaza, Palestine",
  institution: "University College of Applied Sciences (UCAS)",
  program: "Data Science & Artificial Intelligence",
  status: "University Student / Open to Opportunities",
  availability: "Open to AI & Data Science Opportunities",
  email: "aliaabusalah0@gmail.com",
  github: "https://github.com/AliAbuSalah1",
  linkedin: "https://www.linkedin.com/in/ali-ai-ds/",
  twitter: "https://x.com/alikamalsalah",
  cvPath: "assets/Ali_Abu_Salah_CV.pdf",
  bio: "Ali Abu Salah is an AI Engineer and Data Scientist who builds practical AI systems from raw data to end-user applications, focusing on LLMs, RAG, Computer Vision (YOLO12), and Data Analytics.",
  initiative: {
    name: "SkillAI Academy",
    handle: "@skillai_academy",
    instagram: "https://www.instagram.com/skillai_academy/",
    badge: "FOUNDER PROJECT · EARLY STAGE",
    badgeAr: "مشروع ريادي · قيد التأسيس",
    status: "ACTIVE DEVELOPMENT",
    statusAr: "قيد الإنشاء والتطوير النشط",
    tagline: "Learn AI. Build Real Things.",
    taglineAr: "تعلم الذكاء الاصطناعي. وابنِ مشاريع حقيقية.",
    subTagline: "Building an Arabic-first learning initiative for AI & Data.",
    subTaglineAr: "بناء مبادرة تعليمية عربية لتبسيط الذكاء الاصطناعي وعلم البيانات.",
    vision: "An early-stage educational initiative focused on simplifying AI and Data Science for Arabic-speaking students and developers through practical content, real-world project breakdowns, and AI-powered learning tools.",
    visionAr: "مبادرة تعليمية تهدف إلى تبسيط الذكاء الاصطناعي وعلوم البيانات للطلاب والمطورين العرب من خلال محتوى عملي، مشاريع حقيقية، وتجارب تعلم مدعومة بالذكاء الاصطناعي.",
    focusAreas: [
      { en: "Generative AI & RAG", ar: "الذكاء الاصطناعي التوليدي وRAG" },
      { en: "Computer Vision & YOLO", ar: "الرؤية الحاسوبية ونماذج YOLO" },
      { en: "Python & Data Science", ar: "بايثون وعلم البيانات" },
      { en: "AI-Powered Learning", ar: "أدوات التعلّم بالذكاء الاصطناعي" }
    ],
    founder: "Ali Abu Salah",
    founderAr: "علي أبو صلاح",
    founderTitle: "FOUNDER & BUILDER",
    founderTitleAr: "المؤسس والمطور"
  }
};

export const SYSTEM_FOLDERS: SystemFolder[] = [
  {
    id: 'about',
    number: '01',
    name: 'ABOUT ME',
    nameAr: 'عن علي',
    itemCount: 5,
    color: 'white',
    description: 'System overview, background, focus areas, and quick information files.',
    descriptionAr: 'نظرة عامة على النظام، الخلفية، مجالات التركيز، وملفات المعلومات السريعة.'
  },
  {
    id: 'projects',
    number: '02',
    name: 'PROJECTS',
    nameAr: 'المشاريع',
    itemCount: 5,
    color: 'blue',
    description: 'Featured AI systems, RAG pipelines, SmartSQL, and data applications.',
    descriptionAr: 'أنظمة الذكاء الاصطناعي، أنابيب RAG، SmartSQL، وتطبيقات البيانات المميزة.'
  },
  {
    id: 'ailab',
    number: '03',
    name: 'AI LAB',
    nameAr: 'مختبر AI',
    itemCount: 15,
    color: 'purple',
    description: 'Tech arsenal, model architectures, vector search, and skill-to-project mappings.',
    descriptionAr: 'ترسانة التقنيات، معمارية النماذج، البحث الشعاعي، وخرائط المهارات.'
  },
  {
    id: 'building',
    number: '04',
    name: 'GRADUATION LAB',
    nameAr: 'مختبر التخرج',
    itemCount: 1,
    color: 'orange',
    description: 'Active research lab: Building Damage Detection using YOLO Computer Vision.',
    descriptionAr: 'مختبر البحث النشط: كشف أضرار المباني بالرؤية الحاسوبية ورصد الكوارث.'
  },
  {
    id: 'education',
    number: '05',
    name: 'EDUCATION',
    nameAr: 'التعليم',
    itemCount: 1,
    color: 'green',
    description: 'University College of Applied Sciences (UCAS) Data Science & AI records.',
    descriptionAr: 'السجل الأكاديمي في الكلية الجامعية للعلوم التطبيقية (UCAS).'
  },
  {
    id: 'certificates',
    number: '06',
    name: 'CERTIFICATES',
    nameAr: 'الشهادات',
    itemCount: 3,
    color: 'yellow',
    description: 'Archived learning records in Python, Machine Learning, and Data Analysis.',
    descriptionAr: 'سجل الشهادات والدورات المعتمدة في بايثون وتعلم الآلة وتحليل البيانات.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'building-damage',
    title: 'AI-Based Building Damage Assessment System',
    titleAr: 'نظام تقييم أضرار المباني بالذكاء الاصطناعي (مشروع التخرج)',
    shortDesc: 'Two-stage computer vision pipeline: YOLO12 element detection + EfficientNet/MobileNet damage classification for post-war reconstruction in Gaza.',
    shortDescAr: 'خط معالجة برؤية حاسوبية ثنائي المرحلة: كشف الأجزاء بنموذج YOLO12 + تصنيف الأضرار بنموذج EfficientNet/MobileNet لإعادة إعمار غزة.',
    fullDesc: 'An active graduation research project (~70% research & methodology completed). Integrates YOLO12 to detect indoor structural elements (walls, ceilings, doors, windows, floors) and EfficientNet/MobileNet to classify damaged vs. undamaged components. Currently performing rigorous Annotation Quality Assurance (QA).',
    fullDescAr: 'مشروع بحث تخرج نشط (إنجاز ~70% من الأطروحة والمنهجية). يدمج نموذج YOLO12 لكشف الأجزاء الإنشائية (الجدران، الأسقف، الأبواب، النوافذ، الأرضيات) ثم نموذج EfficientNet/MobileNet لتصنيف الضرر. مرحلة العمل الحالية: مراجعة جودة البيانات وترقيمها (Annotation QA).',
    category: 'Computer Vision',
    categoryAr: 'الرؤية الحاسوبية وأبحاث الذكاء الاصطناعي',
    technologies: ['YOLO12', 'EfficientNet', 'MobileNet', 'PyTorch', 'OpenCV', 'Roboflow', 'CVAT', 'Python'],
    githubUrl: 'https://github.com/AliAbuSalah1',
    featured: true,
    pipelineNodes: [
      { label: 'Indoor / Field Image', labelAr: 'صورة حقلية / داخلية', iconName: 'Camera', sub: 'Preprocessing', subAr: 'المعالجة الأولية' },
      { label: 'YOLO12 Detection', labelAr: 'كشف YOLO12', iconName: 'Eye', sub: 'Walls, Doors, Windows, Floors', subAr: 'الجدران والأبواب والنوافذ' },
      { label: 'Cropped Classification', labelAr: 'تصنيف الأجزاء المقطوعة', iconName: 'Activity', sub: 'EfficientNet / MobileNet', subAr: 'EfficientNet / MobileNet' },
      { label: 'Assessment Report', labelAr: 'تقرير التقييم', iconName: 'AlertTriangle', sub: 'Damaged vs. Undamaged', subAr: 'متضرر / غير متضرر' }
    ]
  },
  {
    id: 'rag-pdf',
    title: 'RAG PDF & Image Understanding',
    titleAr: 'نظام RAG لفهم المستندات والصور',
    shortDesc: 'A multi-modal RAG pipeline for PDF and document Q&A using chunking, embeddings, and FAISS vector retrieval.',
    shortDescAr: 'نظام RAG متعدد الوسائط للإجابة عن أسئلة ملفات PDF والمستندات باستخدام التقسيم، التضمين، والبحث الشعاعي FAISS.',
    fullDesc: 'An intelligent retrieval-augmented generation (RAG) system designed to process complex PDF documents and images. It parses text, chunks content efficiently, generates vector embeddings, and uses FAISS vector search to retrieve relevant context before passing it to LLMs for accurate, grounded Q&A.',
    fullDescAr: 'نظام توليد معزز بالاسترجاع (RAG) معالج للمستندات المعقدة والصور. يقوم بتحليل النصوص وتقسيم المحتوى، وتوليد التضمينات الشعاعية، واستخدام بحث FAISS لاسترجاع السياق بدقة قبل تمريره للنماذج اللغوية.',
    category: 'LLM & RAG',
    categoryAr: 'النماذج اللغوية وRAG',
    technologies: ['FastAPI', 'LangChain', 'FAISS', 'Streamlit', 'Python', 'OpenAI API'],
    githubUrl: 'https://github.com/AliAbuSalah1/RAG-PDF-Image-Understanding',
    featured: true,
    pipelineNodes: [
      { label: 'PDF / Image Input', labelAr: 'إدخال PDF / صور', iconName: 'FileText', sub: 'Multi-modal Docs', subAr: 'مستندات متعددة الوسائط' },
      { label: 'Chunking & Embedding', labelAr: 'التقسيم والتضمين', iconName: 'Layers', sub: 'Token Slicing', subAr: 'تقطيع النصوص' },
      { label: 'FAISS Vector DB', labelAr: 'قاعدة FAISS الشعاعية', iconName: 'Database', sub: 'Similarity Search', subAr: 'بحث التشابه' },
      { label: 'LangChain Retrieval', labelAr: 'استرجاع LangChain', iconName: 'Cpu', sub: 'Context Augmentation', subAr: 'تعزيز السياق' },
      { label: 'Grounded Answer', labelAr: 'إجابة مدعومة بالسياق', iconName: 'CheckCircle2', sub: 'Streamlit Q&A', subAr: 'واجهة أسئلة Streamlit' }
    ]
  },
  {
    id: 'smartsql-ai',
    title: 'SmartSQL AI',
    titleAr: 'محرك SmartSQL للذكاء الاصطناعي',
    shortDesc: 'Converts natural language questions into executable PostgreSQL queries with an AI-driven SQL workflow.',
    shortDescAr: 'تحويل الأسئلة باللغة الطبيعية إلى استعلامات PostgreSQL قابلة للتنفيذ عبر سير عمل ذكي.',
    fullDesc: 'SmartSQL AI bridges natural language questions and relational databases. By interpreting plain English requests, it formulates accurate SQL queries, executes them safely on PostgreSQL, and presents clean structured insights through a modern interface.',
    fullDescAr: 'يربط SmartSQL AI بين الأسئلة باللغة الطبيعية وقواعد البيانات العلائقية. يقوم بصياغة استعلامات SQL دقيقة وتنفيذها بأمان على PostgreSQL وعرض النتائج بشكل منظم.',
    category: 'AI & SQL',
    categoryAr: 'الذكاء الاصطناعي وSQL',
    technologies: ['FastAPI', 'PostgreSQL', 'React', 'OpenAI GPT', 'SQLAlchemy', 'Python'],
    githubUrl: 'https://github.com/AliAbuSalah1/SmartSQL-AI',
    featured: true,
    pipelineNodes: [
      { label: 'Natural Language Query', labelAr: 'سؤال باللغة الطبيعية', iconName: 'MessageSquare', sub: 'User Input', subAr: 'إدخال المستخدم' },
      { label: 'GPT Query Synthesis', labelAr: 'توليد SQL بـ GPT', iconName: 'Sparkles', sub: 'SQL Translation', subAr: 'ترجمة الاستعلام' },
      { label: 'PostgreSQL Engine', labelAr: 'محرك PostgreSQL', iconName: 'Database', sub: 'Query Execution', subAr: 'تنفيذ الاستعلام' },
      { label: 'Structured Results', labelAr: 'نتائج منظمة', iconName: 'Table', sub: 'Data Presentation', subAr: 'عرض البيانات' }
    ]
  },
  {
    id: 'ai-pricing',
    title: 'AI Pricing Assistant',
    titleAr: 'مساعد التسعير الذكي',
    shortDesc: 'Dynamic pricing assistant using XGBoost demand forecasting models to optimize revenue decision making.',
    shortDescAr: 'مساعد تسعير ديناميكي يستخدم نماذج XGBoost للتنبؤ بالطلب وتحسين قرارات الإيرادات.',
    fullDesc: 'A machine learning dynamic pricing application that leverages XGBoost predictive algorithms to analyze market trends, predict demand elasticity, and guide optimal product pricing strategies for maximizing profitability.',
    fullDescAr: 'تطبيق تسعير ديناميكي بتعلم الآلة يستفيد من خوارزميات التنبؤ XGBoost لتحليل اتجاهات السوق والتنبؤ بمرونة الطلب وتوجيه استراتيجيات التسعير.',
    category: 'Machine Learning',
    categoryAr: 'تعلم الآلة',
    technologies: ['XGBoost', 'FastAPI', 'Streamlit', 'Pandas', 'NumPy', 'Scikit-Learn'],
    githubUrl: 'https://github.com/AliAbuSalah1/AI-Pricing-Assistant',
    featured: true,
    pipelineNodes: [
      { label: 'Market Trends Data', labelAr: 'بيانات اتجاهات السوق', iconName: 'BarChart2', sub: 'Sales & Inventory', subAr: 'المبيعات والمخزون' },
      { label: 'XGBoost Forecaster', labelAr: 'نموذج التنبؤ XGBoost', iconName: 'TrendingUp', sub: 'Demand Model', subAr: 'نمذجة الطلب' },
      { label: 'Optimization Engine', labelAr: 'محرك التحسين', iconName: 'Sliders', sub: 'Price Elasticity', subAr: 'مرونة الأسعار' },
      { label: 'Recommended Price', labelAr: 'السعر الموصى به', iconName: 'DollarSign', sub: 'Streamlit UI', subAr: 'واجهة Streamlit' }
    ]
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis Projects',
    titleAr: 'مشاريع تحليل البيانات',
    shortDesc: 'A comprehensive suite of exploratory data analysis (EDA) and data visualization projects on real-world datasets.',
    shortDescAr: 'مجموعة شاملة من مشاريع الاستكشاف والتصور البياني للبيانات الواقعية.',
    fullDesc: 'A collection of empirical data science projects demonstrating statistical analysis, data cleaning, trend identification, and data storytelling using Python, Pandas, Seaborn, and Matplotlib across various real-world domains.',
    fullDescAr: 'سلسلة من مشاريع علوم البيانات التطبيقية التي توضح التحليل الإحصائي وتنظيف البيانات واستخلاص الرؤى وتصور البيانات.',
    category: 'Data Analytics',
    categoryAr: 'تحليل البيانات',
    technologies: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Matplotlib', 'Jupyter'],
    githubUrl: 'https://github.com/AliAbuSalah1/DataAnalysisProjects',
    featured: false,
    pipelineNodes: [
      { label: 'Raw Dataset', labelAr: 'مجموعة البيانات الخام', iconName: 'FileSpreadsheet', sub: 'CSV / SQL', subAr: 'CSV / SQL' },
      { label: 'Pandas Cleaning', labelAr: 'تنظيف البيانات بـ Pandas', iconName: 'Filter', sub: 'Data Wrangling', subAr: 'معالجة البيانات' },
      { label: 'Seaborn EDA', labelAr: 'التحليل الاستكشافي بـ Seaborn', iconName: 'PieChart', sub: 'Visual Trends', subAr: 'الاتجاهات البصرية' },
      { label: 'Actionable Insights', labelAr: 'رؤى قابلة للتنفيذ', iconName: 'Lightbulb', sub: 'Analytical Report', subAr: 'تقرير تحليلي' }
    ]
  },
  {
    id: 'library-system',
    title: 'Library System Management',
    titleAr: 'نظام إدارة المكتبات',
    shortDesc: 'SQL database analytics project implementing complex queries and analytical reporting for library metrics.',
    shortDescAr: 'مشروع تحليل قواعد بيانات SQL بتطبيق استعلامات معقدة وتقارير تحليليّة.',
    fullDesc: 'An analytical database management system featuring custom PostgreSQL schema design, automated trigger workflows, and advanced relational SQL queries for managing collection logistics and user activity analytics.',
    fullDescAr: 'نظام تحليل قواعد بيانات يتميز بتصميم مخطط PostgreSQL مخصص واستعلامات SQL متقدمة لإدارة اللوجستيات وتحليلات النشاط.',
    category: 'Database',
    categoryAr: 'قواعد البيانات',
    technologies: ['PostgreSQL', 'SQL', 'Database Analytics'],
    githubUrl: 'https://github.com/AliAbuSalah1/LibrarySystemManagement',
    featured: false,
    pipelineNodes: [
      { label: 'Relational Schema', labelAr: 'المخطط العلائقي', iconName: 'Database', sub: 'PostgreSQL', subAr: 'PostgreSQL' },
      { label: 'Analytical Queries', labelAr: 'استعلامات تحليلية', iconName: 'Terminal', sub: 'SQL Aggregations', subAr: 'تجميعات SQL' },
      { label: 'System Reports', labelAr: 'تقارير النظام', iconName: 'FileCheck', sub: 'Log Analytics', subAr: 'تحليل السجلات' }
    ]
  }
];

export const TECH_SKILLS: TechSkill[] = [
  // LLMs & RAG
  { name: 'FastAPI', category: 'LLMs & RAG', level: '3 PROJECTS', usedInProjectIds: ['rag-pdf', 'smartsql-ai', 'ai-pricing'], highlightColor: '#38bdf8' },
  { name: 'LangChain', category: 'LLMs & RAG', level: 'PROVEN', usedInProjectIds: ['rag-pdf'], highlightColor: '#a855f7' },
  { name: 'FAISS', category: 'LLMs & RAG', level: 'PROVEN', usedInProjectIds: ['rag-pdf'], highlightColor: '#ec4899' },
  { name: 'OpenAI API', category: 'LLMs & RAG', level: '2 REPOS', usedInProjectIds: ['rag-pdf', 'smartsql-ai'], highlightColor: '#10b981' },
  { name: 'Streamlit', category: 'LLMs & RAG', level: '2 PROJECTS', usedInProjectIds: ['rag-pdf', 'ai-pricing'], highlightColor: '#f59e0b' },
  
  // Computer Vision
  { name: 'YOLO12', category: 'Computer Vision', level: 'RESEARCH LAB', usedInProjectIds: ['building-damage'], highlightColor: '#ef4444' },
  { name: 'OpenCV', category: 'Computer Vision', level: 'PROVEN', usedInProjectIds: ['building-damage'], highlightColor: '#3b82f6' },
  { name: 'PyTorch', category: 'Computer Vision', level: 'PROVEN', usedInProjectIds: ['building-damage'], highlightColor: '#f97316' },
  
  // Machine Learning
  { name: 'XGBoost', category: 'Machine Learning', level: 'PROVEN', usedInProjectIds: ['ai-pricing'], highlightColor: '#8b5cf6' },
  { name: 'Scikit-Learn', category: 'Machine Learning', level: '2 PROJECTS', usedInProjectIds: ['ai-pricing', 'data-analysis'], highlightColor: '#06b6d4' },
  { name: 'Predictive Modeling', category: 'Machine Learning', level: 'PROVEN', usedInProjectIds: ['ai-pricing'], highlightColor: '#14b8a6' },

  // Data & SQL
  { name: 'Python', category: 'Data & SQL', level: '5 PROJECTS', usedInProjectIds: ['rag-pdf', 'smartsql-ai', 'ai-pricing', 'building-damage', 'data-analysis'], highlightColor: '#eab308' },
  { name: 'Pandas', category: 'Data & SQL', level: '2 PROJECTS', usedInProjectIds: ['ai-pricing', 'data-analysis'], highlightColor: '#0284c7' },
  { name: 'NumPy', category: 'Data & SQL', level: '2 PROJECTS', usedInProjectIds: ['ai-pricing', 'data-analysis'], highlightColor: '#6366f1' },
  { name: 'PostgreSQL', category: 'Data & SQL', level: '2 REPOS', usedInProjectIds: ['smartsql-ai', 'library-system'], highlightColor: '#2563eb' },
  { name: 'SQL', category: 'Data & SQL', level: '2 REPOS', usedInProjectIds: ['smartsql-ai', 'library-system'], highlightColor: '#f43f5e' },
  { name: 'Seaborn & Matplotlib', category: 'Data & SQL', level: 'PROVEN', usedInProjectIds: ['data-analysis'], highlightColor: '#10b981' },

  // Backend & Tools
  { name: 'React', category: 'Backend & Tools', level: 'PROVEN', usedInProjectIds: ['smartsql-ai'], highlightColor: '#06b6d4' },
  { name: 'SQLAlchemy', category: 'Backend & Tools', level: 'PROVEN', usedInProjectIds: ['smartsql-ai'], highlightColor: '#a855f7' },
  { name: 'Git & GitHub', category: 'Backend & Tools', level: '5 REPOS', usedInProjectIds: ['rag-pdf', 'smartsql-ai', 'ai-pricing', 'data-analysis', 'library-system'], highlightColor: '#f43f5e' }
];

export const EDUCATION: EducationRecord = {
  institution: "University College of Applied Sciences (UCAS)",
  institutionAr: "الكلية الجامعية للعلوم التطبيقية (UCAS)",
  degree: "Data Science & Artificial Intelligence",
  degreeAr: "علوم البيانات والذكاء الاصطناعي — الكلية الجامعية (UCAS)",
  field: "Data Science & Artificial Intelligence",
  fieldAr: "علم البيانات والذكاء الاصطناعي",
  status: "University Student / Senior Year",
  statusAr: "طالب جامعي — السنة النهائية (السنة الرابعة)",
  location: "Gaza, Palestine",
  focusAreas: [
    "Machine Learning & Statistical Inference",
    "Computer Vision & Deep Neural Networks",
    "Natural Language Processing & LLMs",
    "Relational Database Engineering & Big Data Analytics",
    "Data Structures, Algorithms & Software Design"
  ]
};

export const CERTIFICATES: CertificateRecord[] = [
  {
    title: "Credly Verified Data Science & AI Badge",
    titleAr: "شهادة معتمدة في علوم البيانات والذكاء الاصطناعي (Credly)",
    issuer: "Credly Verified",
    issuerAr: "شارة Credly الرسمية المعتمدة",
    category: "Data Science & AI",
    categoryAr: "علوم البيانات والذكاء الاصطناعي",
    verified: true,
    badgeText: "VERIFIED CREDENTIAL",
    url: "https://www.credly.com/badges/5a4e8e6d-5f64-449e-b1b5-6ffd2034e647/linked_in_profile"
  },
  {
    title: "Skilljar Verified Certificate",
    titleAr: "شهادة معتمدة من منصة Skilljar",
    issuer: "Skilljar Verified",
    issuerAr: "منصة Skilljar المعتمدة",
    category: "AI & Analytics",
    categoryAr: "الذكاء الاصطناعي والتحليل",
    verified: true,
    badgeText: "VERIFIED CREDENTIAL",
    url: "https://verify.skilljar.com/c/d7iuoyj6hh4f"
  },
  {
    title: "Google Python for Beginners",
    titleAr: "بايثون للمبتدئين من جوجل",
    issuer: "Google",
    issuerAr: "جوجل",
    category: "Programming & Foundations",
    categoryAr: "البرمجة والأساسيات",
    verified: false,
    badgeText: "LEARNING RECORD"
  },
  {
    title: "Machine Learning Basics",
    titleAr: "أساسيات تعلم الآلة",
    issuer: "Specialized Coursework",
    issuerAr: "مساق متقدم",
    category: "Artificial Intelligence",
    categoryAr: "الذكاء الاصطناعي",
    verified: false,
    badgeText: "LEARNING RECORD"
  },
  {
    title: "Data Analysis Fundamentals",
    titleAr: "أساسيات تحليل البيانات",
    issuer: "Data Analytics Training",
    issuerAr: "تدريب تحليلي",
    category: "Data Science",
    categoryAr: "علوم البيانات",
    verified: false,
    badgeText: "LEARNING RECORD"
  }
];

export const BUILD_LOGS: BuildLogEntry[] = [
  {
    date: "2026",
    title: "Graduation Research — Building Damage Assessment",
    description: "Developing a two-stage computer vision methodology: YOLO12 for structural element detection and EfficientNet/MobileNet for damage classification.",
    tags: ["Computer Vision", "YOLO12", "Post-War Reconstruction", "Graduation Lab"],
    type: "project"
  },
  {
    date: "2026",
    title: "Dataset & Annotation QA Pipeline",
    description: "Constructed quality assurance workflow for dataset validation across Roboflow and CVAT for indoor structural element detection.",
    tags: ["Annotation QA", "Roboflow", "CVAT", "Dataset Engineering"],
    type: "project"
  },
  {
    date: "2025",
    title: "SmartSQL AI Engine",
    description: "Built natural language to PostgreSQL translation engine using FastAPI, OpenAI GPT models, and React UI.",
    tags: ["FastAPI", "PostgreSQL", "OpenAI", "SmartSQL"],
    type: "project"
  },
  {
    date: "2025",
    title: "Multi-Modal RAG System Shipped",
    description: "Designed multi-modal document understanding pipeline with FAISS vector retrieval, LangChain, and Streamlit.",
    tags: ["LangChain", "FAISS", "FastAPI", "Multi-Modal"],
    type: "project"
  },
  {
    date: "2025",
    title: "AI Pricing Assistant",
    description: "Developed demand elasticity prediction model using XGBoost algorithms for dynamic product pricing.",
    tags: ["XGBoost", "Streamlit", "Machine Learning", "FastAPI"],
    type: "project"
  },
  {
    date: "2025",
    title: "SkillAI Academy Initiative Launch",
    description: "Founded @skillai_academy to empower learners with practical AI tutorials and open code explanations.",
    tags: ["Community", "Content", "SkillAI Academy", "Education"],
    type: "initiative"
  }
];
