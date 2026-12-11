export type Language = 'ar' | 'en';

export type CaseStudyCategory = 'all' | 'web' | 'systems' | 'operations';

export interface ExperienceItem {
  id: string;
  index: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  category: Exclude<CaseStudyCategory, 'all'>;
  highlights: string[];
}

export interface CaseStudyItem {
  id: string;
  index: string;
  category: Exclude<CaseStudyCategory, 'all'>;
  categoryLabel: string;
  period: string;
  title: string;
  context: string;
  summary: string;
  stack: string[];
  deliverables: string[];
  diagramType: 'frontend' | 'backend' | 'hardware' | 'kobo' | 'community';
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  location?: string;
}

export interface HeroPillar {
  id: string;
  label: string;
  context: string;
  title: string;
  description: string;
  tools: string[];
  outcome: string;
}

export interface PortfolioLocaleContent {
  brandName: string;
  nav: {
    experience: string;
    work: string;
    skills: string;
    credentials: string;
    contact: string;
    primaryCta: string;
  };
  hero: {
    locationLine: string;
    kicker: string;
    headline: string;
    lead: string;
    primaryBtn: string;
    secondaryBtn: string;
    inspectorLabel: string;
    inspectorTitle: string;
  };
  metrics: {
    value: string;
    label: string;
    sublabel: string;
  }[];
  marqueeItems: string[];
  heroPillars: HeroPillar[];
  workSection: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: { id: CaseStudyCategory; label: string }[];
    inspectLabel: string;
    modalClose: string;
    modalStackLabel: string;
    modalDeliverablesLabel: string;
  };
  caseStudies: CaseStudyItem[];
  experienceSection: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  experiences: ExperienceItem[];
  skillsSection: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  skillGroups: SkillGroup[];
  credentialsSection: {
    kicker: string;
    title: string;
    educationTitle: string;
    degree: string;
    university: string;
    graduated: string;
    certificationsTitle: string;
    languagesTitle: string;
    cvPreviewTitle: string;
    cvPreviewDesc: string;
    openCvBtn: string;
    downloadCvBtn: string;
  };
  certifications: CertificationItem[];
  languages: {
    name: string;
    level: string;
  }[];
  contactSection: {
    kicker: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    copyLabel: string;
    copiedLabel: string;
    formTitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    sendBtn: string;
    sentSuccess: string;
    validationError: string;
  };
  cvModal: {
    title: string;
    subtitle: string;
    downloadBtn: string;
    closeBtn: string;
    fallbackText: string;
  };
  footer: {
    copyright: string;
    backToTop: string;
  };
}

export const CV_PDF_URL = '/assets/aistudio/Ibrahim_Alnablsi_ATS_CV_EN_AR_bdbff40d.pdf';
export const CONTACT_EMAIL = 'Ibrahimnab127@gmail.com';
export const CONTACT_PHONES = ['0797586476', '078117814'];

export const portfolioData: Record<Language, PortfolioLocaleContent> = {
  ar: {
    brandName: 'إبراهيم النابلسي',
    nav: {
      experience: 'الخبرات',
      work: 'مجالات العمل',
      skills: 'المهارات',
      credentials: 'المؤهلات',
      contact: 'تواصل',
      primaryCta: 'السيرة الذاتية',
    },
    hero: {
      locationLine: 'بكالوريوس هندسة البرمجيات 2019 · تطوير واجهات الويب والدعم التقني',
      kicker: 'مطور ويب (Front-End) · دعم فني وجمع بيانات',
      headline: 'إبراهيم محمود النابلسي — تطوير واجهات ويب نظيفة وأنظمة دعم تقني موثوقة',
      lead:
        'مطور ويب متخصص في تطوير الواجهات الأمامية (Front-End) بخبرة تمتد عبر جميع مراحل دورة تطوير مشاريع الويب الديناميكية باستخدام HTML5 وCSS وJavaScript وPHP (OOP) وMySQL، إلى جانب خبرة عملية ميدانية في الدعم الفني، وجمع البيانات، والتعبئة المجتمعية مع المنظمات الدولية.',
      primaryBtn: 'استعراض الخبرات العملية',
      secondaryBtn: 'معاينة السيرة الذاتية PDF',
      inspectorLabel: 'نظرة هندسية تفاعلية',
      inspectorTitle: 'ركائز التنفيذ والخبرة المطبّقة',
    },
    metrics: [
      {
        value: '2019',
        label: 'بكالوريوس هندسة البرمجيات',
        sublabel: 'جامعة الزرقاء — الزرقاء، الأردن',
      },
      {
        value: '05',
        label: 'محطات عمل مهنية',
        sublabel: 'Danube · UNICEF · UNHCR · NRC · ACTED',
      },
      {
        value: '05',
        label: 'شهادات ودورات معتمدة',
        sublabel: 'NRC · المجلس الثقافي البريطاني · LWF',
      },
      {
        value: 'AR / EN',
        label: 'تواصل ثنائي اللغة',
        sublabel: 'العربية (اللغة الأم) · الإنجليزية (B1)',
      },
    ],
    marqueeItems: [
      'HTML5 & CSS3',
      'JavaScript',
      'PHP (OOP)',
      'MySQL',
      'اختبارات ضمان الجودة (QA)',
      'تصميم واجهات المستخدم (UI/UX)',
      'صيانة الحاسوب والأجهزة اللوحية',
      'KoboToolbox',
    ],
    heroPillars: [
      {
        id: 'frontend',
        label: 'واجهات الويب',
        context: 'شركة دانوب (Danube) · عمّان',
        title: 'تطوير واجهات أمامية متجاوبة وسهلة الاستخدام',
        description:
          'التعاون المباشر مع مصممي UI/UX لتحويل التصاميم إلى واجهات ويب نظيفة وبسيطة وسريعة الاستجابة عبر مختلف الشاشات.',
        tools: ['HTML5', 'CSS', 'JavaScript', 'UI/UX Collaboration'],
        outcome: 'تقليل الأخطاء البصرية وتحسين سهولة التصفح للمستخدم النهائي.',
      },
      {
        id: 'qa-backend',
        label: 'البرمجة وضمان الجودة',
        context: 'دورة تطوير الويب الكاملة · هندسة البرمجيات',
        title: 'بناء منطق PHP (OOP) وقواعد البيانات مع اختبارات QA',
        description:
          'تطوير مشاريع ويب ديناميكية متكاملة وإجراء اختبارات ضمان الجودة لاكتشاف الأخطاء البرمجية ومعالجتها قبل الإطلاق.',
        tools: ['PHP (OOP)', 'MySQL', 'QA Testing', 'Debugging'],
        outcome: 'استقرار الأداء وسلامة تدفق البيانات بين الواجهة وقاعدة البيانات.',
      },
      {
        id: 'support-data',
        label: 'الدعم الفني والبيانات',
        context: 'اليونيسف (UNICEF) والمجلس النرويجي (NRC)',
        title: 'صيانة الأجهزة الميدانية وإدارة البيانات الرقمية',
        description:
          'إجراء الصيانة الدورية لأجهزة الحاسوب والأجهزة اللوحية، وحل الأعطال للمستفيدين، وإدخال البيانات الميدانية عبر تطبيق Kobo.',
        tools: ['Hardware & Tablets', 'KoboToolbox', 'ICDL / MS Office', 'Monthly Reports'],
        outcome: 'ضمان استمرارية التشغيل الميداني ورفع تقارير دورية دقيقة.',
      },
    ],
    workSection: {
      kicker: 'سجل التنفيذ العملي',
      title: 'مجالات العمل والمشاريع التطبيقية',
      subtitle:
        'استعراض منظم لمحاور العمل الفعلية عبر تطوير الويب، وضمان الجودة، والدعم التقني، وإدارة البيانات الميدانية.',
      filters: [
        { id: 'all', label: 'جميع المجالات' },
        { id: 'web', label: 'تطوير الويب والجودة' },
        { id: 'systems', label: 'الدعم الفني والبيانات' },
        { id: 'operations', label: 'التنسيق الميداني' },
      ],
      inspectLabel: 'عرض التفاصيل',
      modalClose: 'إغلاق',
      modalStackLabel: 'الأدوات والتقنيات المستخدمة',
      modalDeliverablesLabel: 'المخرجات والمسؤوليات المحققة',
    },
    caseStudies: [
      {
        id: 'danube-ui-qa',
        index: '01',
        category: 'web',
        categoryLabel: 'تطوير واجهات الويب',
        period: '08/2021 – 12/2021',
        title: 'تطوير واجهات المستخدم وضمان الجودة — شركة دانوب',
        context: 'عمّان، الأردن · مطور ويب (Web Developer)',
        summary:
          'تطوير واجهات ويب نظيفة ومتجاوبة بالتعاون مع فريق التصميم، مع تنفيذ فحوصات شاملة لضمان الجودة ومعالجة الأخطاء البرمجية.',
        stack: ['HTML5', 'CSS', 'JavaScript', 'UI/UX', 'QA Testing'],
        deliverables: [
          'تحويل نماذج التصميم إلى صفحات ويب نظيفة وبسيطة وسهلة الاستخدام.',
          'إجراء اختبارات ضمان الجودة (QA) لاكتشاف الأخطاء البرمجية وإصلاحها.',
          'تحسين تجربة التصفح وسهولة الاستخدام عبر مختلف المتصفحات والأحجام.',
        ],
        diagramType: 'frontend',
      },
      {
        id: 'php-mysql-lifecycle',
        index: '02',
        category: 'web',
        categoryLabel: 'تطوير الأنظمة الديناميكية',
        period: '2019 – حتى الآن',
        title: 'دورة تطوير مشاريع الويب الديناميكية (PHP OOP & MySQL)',
        context: 'بكالوريوس هندسة البرمجيات · جامعة الزرقاء',
        summary:
          'تغطية جميع مراحل دورة حياة تطبيقات الويب الديناميكية من تصميم الواجهة الأمامية إلى هيكلة قواعد البيانات والمنطق الخلفي.',
        stack: ['PHP (OOP)', 'MySQL', 'HTML5', 'CSS', 'JavaScript'],
        deliverables: [
          'بناء هياكل برمجية كائنية التوجه (OOP) قابلة للصيانة والتطوير.',
          'تصميم جداول واستعلامات MySQL لتخزين البيانات واسترجاعها بكفاءة.',
          'دمج الواجهات الأمامية التفاعلية مع عمليات التحقق ومعالجة البيانات.',
        ],
        diagramType: 'backend',
      },
      {
        id: 'unicef-fleet-ops',
        index: '03',
        category: 'systems',
        categoryLabel: 'الدعم الفني والصيانة',
        period: '12/2021 – 08/2022',
        title: 'إدارة صيانة الحواسيب والأجهزة اللوحية — منظمة اليونيسف',
        context: 'مخيم الزعتري، الأردن · أخصائي دعم فني',
        summary:
          'تشخيص ومعالجة الأعطال البرمجية والعتادية لأجهزة الحاسوب والأجهزة اللوحية لضمان استمرارية العمل اليومي دون انقطاع.',
        stack: ['PC Maintenance', 'Tablet Diagnostics', 'Client Support', 'Technical Reporting'],
        deliverables: [
          'تنفيذ الصيانة الدورية للعتاد والبرمجيات لأجهزة الحاسوب والأجهزة اللوحية.',
          'التواصل المباشر مع الموظفين والمستفيدين لتشخيص وتتبع أعطال الأجهزة اللوحية.',
          'إعداد ورفع تقارير شهرية مفصلة حول حالة الصيانة وسير العمل.',
        ],
        diagramType: 'hardware',
      },
      {
        id: 'nrc-kobo-pipeline',
        index: '04',
        category: 'systems',
        categoryLabel: 'جمع وإدارة البيانات',
        period: '11/2019 – 12/2019',
        title: 'جمع البيانات الميدانية الرقمية عبر KoboToolbox — NRC',
        context: 'مخيم الزعتري، الأردن · جامع بيانات',
        summary:
          'إجراء المقابلات الميدانية وجمع البيانات الديموغرافية وتقييم الاحتياجات بدقة وموثوقية عالية عبر المنصات الرقمية.',
        stack: ['KoboToolbox', 'Digital Data Entry', 'Field Interviews', 'MS Office'],
        deliverables: [
          'جمع البيانات الديموغرافية وتقييم الاحتياجات من اللاجئين بدقة عالية.',
          'استخدام تطبيق Kobo الإلكتروني لإدخال البيانات الميدانية وإدارتها وإعداد التقارير.',
        ],
        diagramType: 'kobo',
      },
      {
        id: 'unhcr-acted-mobilization',
        index: '05',
        category: 'operations',
        categoryLabel: 'التعبئة المجتمعية',
        period: '2015 – 2016 · 2020 – 2021',
        title: 'تنسيق التعبئة المجتمعية وتوزيع المساعدات — UNHCR & ACTED',
        context: 'مخيم الزعتري، الأردن · منسق تعبئة مجتمعية',
        summary:
          'العمل كنقطة اتصال رئيسية لتقييم الاحتياجات المجتمعية، وتنسيق توزيع المساعدات والكرفانات السكنية، وإدارة جداول الإمداد المائي.',
        stack: ['Community Mobilization', 'Needs Assessment', 'Schedule Coordination', 'Crisis Resolution'],
        deliverables: [
          'تحديد احتياجات السكان واقتراح حلول عملية للتحديات اليومية في المخيم (UNHCR).',
          'تنسيق توزيع المساعدات بما في ذلك الكرفانات السكنية للمستفيدين (UNHCR).',
          'نشر رسائل التوعية الصحية وإدارة جداول توزيع المياه وحل أعطال الإمداد (ACTED).',
        ],
        diagramType: 'community',
      },
    ],
    experienceSection: {
      kicker: 'التدرج المهني',
      title: 'الخبرات العملية',
      subtitle: 'سجل زمني موثق للعمل في تطوير الويب والدعم الفني والعمل الإنساني الميداني.',
    },
    experiences: [
      {
        id: 'unicef',
        index: '01',
        period: '12/2021 – 08/2022',
        role: 'أخصائي دعم فني (Technical Support Specialist)',
        organization: 'منظمة اليونيسف (UNICEF)',
        location: 'مخيم الزعتري، الأردن',
        category: 'systems',
        highlights: [
          'تنفيذ أعمال الصيانة الدورية لأجهزة الحاسوب والأجهزة اللوحية (Tablets) لضمان استمرارية العمل بكفاءة.',
          'التواصل المباشر مع المستفيدين والموظفين لمتابعة أعطال الأجهزة اللوحية وحل المشكلات التقنية.',
          'إعداد ورفع تقارير شهرية مفصلة حول سير العمل وحالة الصيانة.',
        ],
      },
      {
        id: 'danube',
        index: '02',
        period: '08/2021 – 12/2021',
        role: 'مطور ويب (Web Developer)',
        organization: 'شركة دانوب (Danube)',
        location: 'عمّان، الأردن',
        category: 'web',
        highlights: [
          'التعاون مع المصممين لإنشاء واجهات مستخدم نظيفة، بسيطة، وسهلة الاستخدام.',
          'إجراء اختبارات ضمان الجودة (QA) لاكتشاف الأخطاء البرمجية وتحسين أداء وسهولة استخدام المواقع.',
        ],
      },
      {
        id: 'unhcr',
        index: '03',
        period: '06/2020 – 06/2021',
        role: 'منسق تعبئة مجتمعية (Community Mobilizer)',
        organization: 'المفوضية السامية للأمم المتحدة لشؤون اللاجئين (UNHCR)',
        location: 'مخيم الزعتري، الأردن',
        category: 'operations',
        highlights: [
          'التواصل المباشر مع اللاجئين وتحديد احتياجاتهم وتقديم الدعم اللازم لهم.',
          'إيجاد حلول فعالة للمشكلات التي تواجه السكان في المخيم.',
          'تنسيق وتقديم مساعدات المفوضية للمستفيدين، بما في ذلك الكرفانات السكنية.',
        ],
      },
      {
        id: 'nrc',
        index: '04',
        period: '11/2019 – 12/2019',
        role: 'جامع بيانات (Data Collector)',
        organization: 'المجلس النرويجي للاجئين (NRC)',
        location: 'مخيم الزعتري، الأردن',
        category: 'systems',
        highlights: [
          'جمع البيانات الميدانية من اللاجئين بدقة وموثوقية عالية.',
          'استخدام تطبيق (Kobo) الإلكتروني لإدخال البيانات وإدارتها.',
        ],
      },
      {
        id: 'acted',
        index: '05',
        period: '06/2015 – 11/2016',
        role: 'منسق تعبئة مجتمعية (Community Mobilizer)',
        organization: 'منظمة أكتد (ACTED)',
        location: 'مخيم الزعتري، الأردن',
        category: 'operations',
        highlights: [
          'نشر الرسائل التوعوية المتعلقة بالرعاية الصحية والنظافة العامة.',
          'الإشراف على توزيع المياه على الخيام والكرفانات وحل المشكلات المتعلقة بالإمدادات المائية.',
        ],
      },
    ],
    skillsSection: {
      kicker: 'القدرات الفنية والإدارية',
      title: 'المهارات التقنية والشخصية',
      subtitle: 'توزيع متكامل يجمع بين بناء واجهات الويب، والصيانة التقنية، وإدارة العمل الميداني.',
    },
    skillGroups: [
      {
        id: 'web-dev',
        index: '01',
        title: 'تطوير الويب',
        subtitle: 'بناء الواجهات الأمامية وربط قواعد البيانات وضمان الجودة',
        items: [
          { name: 'HTML5 & CSS', detail: 'هيكلة الصفحات الدلالية وبناء التخطيطات المتجاوبة' },
          { name: 'JavaScript', detail: 'التفاعلية البرمجية في المتصفح ومعالجة أحداث الواجهة' },
          { name: 'PHP (OOP)', detail: 'تطوير الخادم باستخدام البرمجة كائنية التوجه' },
          { name: 'MySQL', detail: 'تصميم وإدارة قواعد البيانات العلائقية' },
          { name: 'اختبارات ضمان الجودة (QA)', detail: 'تتبع الأخطاء البرمجية وتحسين قابلية الاستخدام' },
          { name: 'التعاون في UI/UX', detail: 'العمل المشترك مع المصممين لإنتاج واجهات سلسة' },
        ],
      },
      {
        id: 'it-data',
        index: '02',
        title: 'الدعم الفني والبيانات',
        subtitle: 'تشغيل وصيانة الأجهزة وأدوات الرصد الرقمي',
        items: [
          { name: 'صيانة الحاسوب والأجهزة اللوحية', detail: 'تشخيص أعطال العتاد والبرمجيات وضمان الجاهزية' },
          { name: 'تطبيق KoboToolbox', detail: 'إعداد النماذج الرقمية وجمع البيانات الميدانية' },
          { name: 'حزمة مايكروسوفت أوفيس (ICDL/ECDL)', detail: 'إعداد التقارير الشهرية وتحليل الجداول والوثائق' },
        ],
      },
      {
        id: 'professional',
        index: '03',
        title: 'المهارات الإدارية والشخصية',
        subtitle: 'التنسيق المؤسسي وحل المشكلات تحت الضغط',
        items: [
          { name: 'إدارة المشاريع', detail: 'تخطيط الجداول الزمنية ومتابعة تنفيذ المهام' },
          { name: 'حل المشكلات', detail: 'تشخيص العقبات التقنية والميدانية ومعالجتها عملياً' },
          { name: 'التواصل الفعال ومتعدد الثقافات', detail: 'العمل المباشر مع الفرق الدولية والمستفيدين' },
          { name: 'إدارة المكاتب', detail: 'تنظيم السجلات الإدارية والتقارير التشغيلية' },
        ],
      },
    ],
    credentialsSection: {
      kicker: 'الخلفية الأكاديمية والاعتمادات',
      title: 'المؤهلات العلمية والشهادات',
      educationTitle: 'التعليم الجامعي',
      degree: 'بكالوريوس في هندسة البرمجيات (Software Engineering)',
      university: 'جامعة الزرقاء — الزرقاء، الأردن',
      graduated: 'سنة التخرج: 2019',
      certificationsTitle: 'الشهادات والدورات التدريبية',
      languagesTitle: 'اللغات',
      cvPreviewTitle: 'النسخة الرسمية للسيرة الذاتية (عربي / إنجليزي)',
      cvPreviewDesc:
        'يمكنك معاينة ملف السيرة الذاتية المرفق بصيغة PDF مباشرة أو تنزيله للطباعة والأرشفة.',
      openCvBtn: 'معاينة الملف مباشرة',
      downloadCvBtn: 'تحميل PDF',
    },
    certifications: [
      {
        id: 'office-mgmt',
        title: 'إدارة المكاتب (Office Management)',
        issuer: 'المجلس النرويجي للاجئين (NRC)',
      },
      {
        id: 'icdl',
        title: 'الرخصة الدولية لقيادة الحاسوب (ICDL / ECDL)',
        issuer: 'المجلس النرويجي للاجئين (NRC)',
        location: 'مخيم الزعتري',
      },
      {
        id: 'english',
        title: 'دورة اللغة الإنجليزية',
        issuer: 'المجلس الثقافي البريطاني (British Council)',
      },
      {
        id: 'computer-skills',
        title: 'مهارات الحاسوب',
        issuer: 'الاتحاد اللوثري العالمي (LWF)',
      },
      {
        id: 'comm-skills',
        title: 'مهارات التواصل',
        issuer: 'الاتحاد اللوثري العالمي (LWF)',
      },
    ],
    languages: [
      { name: 'العربية', level: 'اللغة الأم — مستوى متقدم (C)' },
      { name: 'الإنجليزية', level: 'مستوى متوسط (B1)' },
    ],
    contactSection: {
      kicker: 'قنوات الاتصال المباشرة',
      title: 'تواصل للعمل أو التعاون التقني',
      subtitle: 'متاح لفرص تطوير الواجهات الأمامية، واختبارات الجودة، وأعمال الدعم الفني وإدارة البيانات.',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف',
      copyLabel: 'نسخ',
      copiedLabel: 'تم النسخ',
      formTitle: 'إرسال رسالة سريعة',
      namePlaceholder: 'الاسم الكامل',
      emailPlaceholder: 'البريد الإلكتروني',
      messagePlaceholder: 'تفاصيل الفرصة أو المشروع المطلوب...',
      sendBtn: 'تجهيز وإرسال الرسالة',
      sentSuccess: 'تم تجهيز رسالتك وفتح تطبيق البريد، كما يمكنك النسخ المباشر لبريدي الإلكتروني أعلاه.',
      validationError: 'يرجى تعبئة الاسم والبريد الإلكتروني ونص الرسالة.',
    },
    cvModal: {
      title: 'السيرة الذاتية الرسمية — إبراهيم محمود النابلسي',
      subtitle: 'وثيقة ATS ثنائية اللغة (عربي / إنجليزي)',
      downloadBtn: 'تنزيل النسخة PDF',
      closeBtn: 'إغلاق',
      fallbackText: 'في حال عدم ظهور المعاينة داخل المتصفح، يمكنك تنزيل الملف مباشرة عبر الزر أعلاه.',
    },
    footer: {
      copyright: '© 2026 إبراهيم محمود النابلسي — جميع الحقوق محفوظة.',
      backToTop: 'العودة إلى الأعلى',
    },
  },
  en: {
    brandName: 'Ibrahim Alnablsi',
    nav: {
      experience: 'Experience',
      work: 'Practice',
      skills: 'Skills',
      credentials: 'Credentials',
      contact: 'Contact',
      primaryCta: 'View CV',
    },
    hero: {
      locationLine: 'B.Sc. Software Engineering 2019 · Web Development & Technical Support',
      kicker: 'Front-End Web Developer · Technical Support & Field Data',
      headline: 'Ibrahim Mahmoud Alnablsi — Building clean web interfaces & dependable technical systems',
      lead:
        'Detail-oriented Web Developer specializing in front-end development across all stages of the dynamic web project lifecycle. Skilled in HTML5, CSS, JavaScript, PHP (OOP), and MySQL, alongside hands-on experience in IT technical support, field data collection, and community mobilization with international NGOs.',
      primaryBtn: 'Explore Work History',
      secondaryBtn: 'Inspect Official CV PDF',
      inspectorLabel: 'Interactive Practice Overview',
      inspectorTitle: 'Core Disciplines & Applied Craft',
    },
    metrics: [
      {
        value: '2019',
        label: 'B.Sc. Software Engineering',
        sublabel: 'Zarqa University — Zarqa, Jordan',
      },
      {
        value: '05',
        label: 'Verified Roles',
        sublabel: 'Danube · UNICEF · UNHCR · NRC · ACTED',
      },
      {
        value: '05',
        label: 'Accredited Certifications',
        sublabel: 'NRC · British Council · LWF',
      },
      {
        value: 'AR / EN',
        label: 'Bilingual Fluency',
        sublabel: 'Arabic Native (C) · English Intermediate (B1)',
      },
    ],
    marqueeItems: [
      'HTML5 & CSS3',
      'JavaScript',
      'PHP (OOP)',
      'MySQL',
      'Quality Assurance (QA)',
      'UI/UX Collaboration',
      'Hardware & Tablet Maintenance',
      'KoboToolbox',
    ],
    heroPillars: [
      {
        id: 'frontend',
        label: 'Front-End UI',
        context: 'Danube · Amman, Jordan',
        title: 'Clean, responsive & user-friendly interfaces',
        description:
          'Collaborated directly with UI/UX designers to translate visual specifications into structured, accessible, and responsive web pages.',
        tools: ['HTML5', 'CSS', 'JavaScript', 'UI/UX Collaboration'],
        outcome: 'Improved cross-device usability and clean front-end maintainability.',
      },
      {
        id: 'qa-backend',
        label: 'OOP & QA Testing',
        context: 'Dynamic Web Lifecycle · Software Engineering',
        title: 'PHP (OOP), MySQL data flow & systematic QA',
        description:
          'Experienced across every phase of dynamic web delivery, combining object-oriented PHP and MySQL with thorough bug tracking and QA validation.',
        tools: ['PHP (OOP)', 'MySQL', 'QA Testing', 'Bug Resolution'],
        outcome: 'Reliable dynamic behavior and fewer regressions before deployment.',
      },
      {
        id: 'support-data',
        label: 'IT Support & Data',
        context: 'UNICEF & Norwegian Refugee Council (NRC)',
        title: 'Hardware diagnostics & digital field reporting',
        description:
          'Maintained PCs and tablets for uninterrupted camp operations, resolved client issues directly, and collected structured field data via KoboToolbox.',
        tools: ['Hardware & Tablets', 'KoboToolbox', 'ICDL / MS Office', 'Monthly Reports'],
        outcome: 'Consistent hardware uptime and reliable demographic reporting.',
      },
    ],
    workSection: {
      kicker: 'Applied Portfolio',
      title: 'Selected Engineering & Field Practice',
      subtitle:
        'A structured view of real production work across web interfaces, software architecture, IT maintenance, and humanitarian operations.',
      filters: [
        { id: 'all', label: 'All Disciplines' },
        { id: 'web', label: 'Web & QA' },
        { id: 'systems', label: 'IT & Data Systems' },
        { id: 'operations', label: 'Field Operations' },
      ],
      inspectLabel: 'Inspect Case',
      modalClose: 'Close',
      modalStackLabel: 'Technologies & Tools',
      modalDeliverablesLabel: 'Verified Deliverables',
    },
    caseStudies: [
      {
        id: 'danube-ui-qa',
        index: '01',
        category: 'web',
        categoryLabel: 'Front-End & QA',
        period: '08/2021 – 12/2021',
        title: 'Responsive Web Interfaces & QA Optimization — Danube',
        context: 'Amman, Jordan · Web Developer',
        summary:
          'Partnered with UI/UX designers to deliver clean, responsive web interfaces backed by structured quality assurance testing and usability refinements.',
        stack: ['HTML5', 'CSS', 'JavaScript', 'UI/UX', 'QA Testing'],
        deliverables: [
          'Built clean, responsive, and user-friendly web interfaces in collaboration with UI/UX designers.',
          'Executed systematic QA testing cycles to uncover layout and logic defects.',
          'Resolved front-end bugs and optimized overall website usability.',
        ],
        diagramType: 'frontend',
      },
      {
        id: 'php-mysql-lifecycle',
        index: '02',
        category: 'web',
        categoryLabel: 'Dynamic Web Systems',
        period: '2019 – Present',
        title: 'Full Dynamic Web Lifecycle Architecture (PHP OOP & MySQL)',
        context: 'B.Sc. Software Engineering · Zarqa University',
        summary:
          'End-to-end engineering discipline spanning front-end semantics, object-oriented PHP business logic, and normalized MySQL schemas.',
        stack: ['PHP (OOP)', 'MySQL', 'HTML5', 'CSS', 'JavaScript'],
        deliverables: [
          'Structured object-oriented PHP modules for maintainable server-side workflows.',
          'Designed MySQL relational tables and queries for reliable data persistence.',
          'Connected responsive front-end interfaces with validated dynamic backends.',
        ],
        diagramType: 'backend',
      },
      {
        id: 'unicef-fleet-ops',
        index: '03',
        category: 'systems',
        categoryLabel: 'Technical Support',
        period: '12/2021 – 08/2022',
        title: 'PC & Tablet Maintenance Operations — UNICEF',
        context: 'Zaatari Camp, Jordan · Technical Support Specialist',
        summary:
          'Delivered ongoing hardware and software maintenance for PCs and tablets, ensuring zero disruption for camp teams and accurate monthly reporting.',
        stack: ['PC Maintenance', 'Tablet Diagnostics', 'Client Support', 'Monthly Reporting'],
        deliverables: [
          'Performed preventive and corrective hardware/software maintenance on PCs and tablets.',
          'Communicated directly with clients and staff to diagnose, track, and resolve tablet issues.',
          'Compiled and submitted detailed monthly technical progress and maintenance reports.',
        ],
        diagramType: 'hardware',
      },
      {
        id: 'nrc-kobo-pipeline',
        index: '04',
        category: 'systems',
        categoryLabel: 'Digital Data Collection',
        period: '11/2019 – 12/2019',
        title: 'Field Interviews & KoboToolbox Data Pipeline — NRC',
        context: 'Zaatari Camp, Jordan · Data Collector',
        summary:
          'Executed structured field interviews to capture accurate demographic and needs-assessment datasets using mobile digital reporting tools.',
        stack: ['KoboToolbox', 'Mobile Data Entry', 'Field Assessment', 'MS Office'],
        deliverables: [
          'Conducted field interviews to capture verified demographic and needs-assessment data.',
          'Utilized KoboToolbox mobile workflows for structured digital data entry and reporting.',
        ],
        diagramType: 'kobo',
      },
      {
        id: 'unhcr-acted-mobilization',
        index: '05',
        category: 'operations',
        categoryLabel: 'Community Mobilization',
        period: '2015 – 2016 · 2020 – 2021',
        title: 'Refugee Assistance & Infrastructure Coordination — UNHCR & ACTED',
        context: 'Zaatari Camp, Jordan · Community Mobilizer',
        summary:
          'Acted as primary community liaison assessing resident needs, coordinating shelter caravan distribution, and managing water supply schedules.',
        stack: ['Needs Assessment', 'Assistance Coordination', 'Water Scheduling', 'Public Health'],
        deliverables: [
          'Served as primary point of contact for refugees, assessing needs and resolving challenges (UNHCR).',
          'Coordinated distribution of UNHCR assistance including shelter caravans (UNHCR).',
          'Disseminated public health messaging and managed water distribution schedules (ACTED).',
        ],
        diagramType: 'community',
      },
    ],
    experienceSection: {
      kicker: 'Career Ledger',
      title: 'Work Experience',
      subtitle: 'Chronological record across commercial web development and international humanitarian agencies.',
    },
    experiences: [
      {
        id: 'unicef',
        index: '01',
        period: '12/2021 – 08/2022',
        role: 'Technical Support Specialist',
        organization: 'UNICEF',
        location: 'Zaatari Camp, Jordan',
        category: 'systems',
        highlights: [
          'Performed hardware and software maintenance for PCs and tablets to ensure uninterrupted operations.',
          'Communicated directly with clients and staff to diagnose, track, and resolve tablet technical issues.',
          'Compiled and submitted detailed monthly technical progress and maintenance reports.',
        ],
      },
      {
        id: 'danube',
        index: '02',
        period: '08/2021 – 12/2021',
        role: 'Web Developer',
        organization: 'Danube',
        location: 'Amman, Jordan',
        category: 'web',
        highlights: [
          'Collaborated with UI/UX designers to build clean, responsive, and user-friendly web interfaces.',
          'Executed quality assurance (QA) testing to identify bugs, fix errors, and optimize overall website usability.',
        ],
      },
      {
        id: 'unhcr',
        index: '03',
        period: '06/2020 – 06/2021',
        role: 'Community Mobilizer',
        organization: 'UNHCR',
        location: 'Zaatari Camp, Jordan',
        category: 'operations',
        highlights: [
          'Served as a primary point of contact for refugees, assessing needs and resolving community challenges.',
          'Coordinated and facilitated the distribution of UNHCR assistance, including shelter caravans.',
        ],
      },
      {
        id: 'nrc',
        index: '04',
        period: '11/2019 – 12/2019',
        role: 'Data Collector',
        organization: 'Norwegian Refugee Council (NRC)',
        location: 'Zaatari Camp, Jordan',
        category: 'systems',
        highlights: [
          'Conducted field interviews to collect accurate demographic and needs-assessment data from refugees.',
          'Utilized the KoboToolbox mobile application for digital data entry and reporting.',
        ],
      },
      {
        id: 'acted',
        index: '05',
        period: '06/2015 – 11/2016',
        role: 'Community Mobilizer',
        organization: 'ACTED',
        location: 'Zaatari Camp, Jordan',
        category: 'operations',
        highlights: [
          'Disseminated critical public health and hygiene awareness messages to camp residents.',
          'Managed water distribution schedules to tents and caravans while troubleshooting supply issues.',
        ],
      },
    ],
    skillsSection: {
      kicker: 'Technical Matrix',
      title: 'Technical & Core Skills',
      subtitle: 'Balanced capabilities spanning front-end architecture, IT maintenance, and project coordination.',
    },
    skillGroups: [
      {
        id: 'web-dev',
        index: '01',
        title: 'Web Development',
        subtitle: 'Front-end craftsmanship, server logic, and quality assurance',
        items: [
          { name: 'HTML5 & CSS', detail: 'Semantic markup and clean responsive page layouts' },
          { name: 'JavaScript', detail: 'Client-side interactivity and DOM behavior' },
          { name: 'PHP (OOP)', detail: 'Object-oriented server architecture and dynamic flows' },
          { name: 'MySQL', detail: 'Relational database design and query execution' },
          { name: 'Quality Assurance (QA) Testing', detail: 'Defect isolation, regression checks, usability polish' },
          { name: 'UI/UX Collaboration', detail: 'Translating design systems into production code' },
        ],
      },
      {
        id: 'it-data',
        index: '02',
        title: 'IT & Data Tools',
        subtitle: 'Field hardware reliability and structured digital data capture',
        items: [
          { name: 'Hardware & Tablet Maintenance', detail: 'PC and mobile device diagnostics and repairs' },
          { name: 'KoboToolbox', detail: 'Digital field interviews, data validation, and reporting' },
          { name: 'MS Office Suite (ICDL/ECDL)', detail: 'Operational reporting, spreadsheets, and documentation' },
        ],
      },
      {
        id: 'professional',
        index: '03',
        title: 'Professional Skills',
        subtitle: 'Operational discipline and cross-cultural teamwork',
        items: [
          { name: 'Project Management', detail: 'Lifecycle coordination and milestone execution' },
          { name: 'Problem Solving', detail: 'Systematic root-cause isolation in field and code' },
          { name: 'Cross-Cultural Communication', detail: 'Collaborating effectively across NGOs and communities' },
          { name: 'Office Management', detail: 'Structured documentation and operational workflows' },
        ],
      },
    ],
    credentialsSection: {
      kicker: 'Academic & Accredited Background',
      title: 'Education & Certifications',
      educationTitle: 'Education',
      degree: 'Bachelor of Science in Software Engineering',
      university: 'Zarqa University — Zarqa, Jordan',
      graduated: 'Graduated: 2019',
      certificationsTitle: 'Certifications & Training',
      languagesTitle: 'Languages',
      cvPreviewTitle: 'Official Bilingual ATS CV Document',
      cvPreviewDesc:
        'Preview the attached Arabic & English PDF resume directly in the browser or download a copy.',
      openCvBtn: 'Preview PDF',
      downloadCvBtn: 'Download PDF',
    },
    certifications: [
      {
        id: 'office-mgmt',
        title: 'Office Management',
        issuer: 'Norwegian Refugee Council (NRC)',
      },
      {
        id: 'icdl',
        title: 'ICDL / ECDL',
        issuer: 'Norwegian Refugee Council (NRC)',
        location: 'Zaatari Camp',
      },
      {
        id: 'english',
        title: 'English Language Course',
        issuer: 'British Council',
      },
      {
        id: 'computer-skills',
        title: 'Computer Skills',
        issuer: 'Lutheran World Federation (LWF)',
      },
      {
        id: 'comm-skills',
        title: 'Communication Skills',
        issuer: 'Lutheran World Federation (LWF)',
      },
    ],
    languages: [
      { name: 'Arabic', level: 'Native / Proficient (C)' },
      { name: 'English', level: 'Intermediate (B1)' },
    ],
    contactSection: {
      kicker: 'Direct Channels',
      title: 'Get in Touch',
      subtitle: 'Available for front-end web development, QA testing, technical support, and data operations roles.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      formTitle: 'Send a Direct Note',
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'Your Email Address',
      messagePlaceholder: 'Project or role details...',
      sendBtn: 'Compose & Send',
      sentSuccess: 'Your message is ready in your mail client. You can also copy my email address directly above.',
      validationError: 'Please fill in your name, email address, and message.',
    },
    cvModal: {
      title: 'Official CV — Ibrahim Mahmoud Alnablsi',
      subtitle: 'Bilingual ATS Resume (English & Arabic PDF)',
      downloadBtn: 'Download PDF',
      closeBtn: 'Close',
      fallbackText: 'If the inline PDF preview is blocked by your browser, use the Download button above.',
    },
    footer: {
      copyright: '© 2026 Ibrahim Mahmoud Alnablsi. All rights reserved.',
      backToTop: 'Back to top',
    },
  },
};
