// Central domain configuration - change here to update all references
// Default: 'https://serag-media.vercel.app' (env-driven, not hardcoded)
// Update to 'https://seragmedia.com' after confirming domain connection
const domain: string = process.env.NEXT_PUBLIC_SITE_URL || 'https://serag-media.vercel.app';

export const CONFIG = {
  domain,

  brand: {
    name: 'SERAG MEDIA',
    tagline: 'إدارة إعلام احترافية لخدماتك الرقمية',
    description: 'شركة متخصصة في إدارة السوشيال ميديا وإنشاء المحتوى الرقمي وحلول التسويق الإلكتروني. بنساعد الشركات والعلامات التجارية توصل لجمهورها وتكبر على المنصات.',
    category: 'تسويق إلكتروني وإدارة سوشيال ميديا',
    established: '2018',
    employees: '10-50 موظف',
  },
  contact: {
    whatsapp: '+201093989593',
    phone: '01093989593',
    email: 'seragmedia39@gmail.com',
    address: 'مصر',
    city: 'القاهرة',
    businessHours: 'الأحد - الخميس: 9 صباحاً - 6 مساءً',
    friday: 'مغلق',
    saturday: 'مغلق',
  },
  social: {
    facebook: 'https://facebook.com/Serag.Media',
    facebookPersonal: 'https://facebook.com/Serag.Ahmed.7l',
    instagram: 'https://instagram.com/seragmedia',
    linkedin: 'https://linkedin.com/company/seragmedia',
    youtube: 'https://youtube.com/@seragmedia',
  },
  seo: {
    defaultTitle: 'SERAG MEDIA — إدارة إعلام احترافية',
    titleTemplate: '%s | SERAG MEDIA',
    description: 'شركة SERAG MEDIA لإدارة السوشيال ميديا وإنشاء المحتوى وحلول التسويق الرقمي في مصر. خدمات: إدارة الحسابات، الوصول والانتشار، توثيق تيك توك، مشاركة انستغرام.',
    siteUrl: domain,
    locale: 'ar_EG',
  },
  services: [
    {
      id: 'social-management',
      name: 'إدارة حسابات السوشيال ميديا',
      description: 'إدارة شاملة لحساباتك على فيسبوك، انستغرام، تيك توك، لينكد إن. بنخطط، بننفذ، بنقيس، وبنطور أداءك باستمرار.',
      icon: 'Users',
      features: [
        'وضع استراتيجية محتوى شهرية',
        'تصميم ونشر بوستات وريلز يومية/أسبوعية',
        'إدارة المجتمع والرد على التعليقات والرسائل',
        'متابعة المنافسين وتحليل الأداء',
        'تقارير شهرية مفصلة مع توصيات',
      ],
    },
    {
      id: 'reach',
      name: 'خدمة الوصول والانتشار (Reach)',
      description: 'حملات إعلانية مدفوعة على ميتا وتيك توك وسناب شات توصل رسالتك للجمهور الصح في الوقت الصح. بنستهدف، بنختبر، بنحسن.',
      icon: 'Target',
      features: [
        'تحليل الجمهور المستهدف وتصنيفه',
        'إعداد حملات إعلانية باهداف واضحة (مبيعات، ليدز، تفاعل)',
        'اختبار A/B للإعلانات والأudience',
        'تحسين يومي للميزانية والتكلفة',
        'تقارير أسبوعية: تكلفة، وصول، تحويلات',
      ],
    },
    {
      id: 'content',
      name: 'صناعة المحتوى الإبداعي',
      description: 'فيديوهات ريلز، صور، جرافيك، موشن جرافيك، سيناريوهات. محتوى ياخد عقل وقلب جمهورك ويخليهم يتفاعلوا ويشاروا.',
      icon: 'Video',
      features: [
        'إنتاج فيديوهات ريلز/تيك توك احترافية',
        'تصميم جرافيك وبوستات ثابتة ومتحركة',
        'موشن جرافيك للشروحات والعروض',
        'كتابة سيناريوهات وسكريبتات مخصصة',
        'تصوير ومونتاج بمعدات استوديو',
      ],
    },
    {
      id: 'tiktok-verification',
      name: 'توثيق تيك توك (الشعار الأزرق)',
      description: 'بنعد حسابك للتأهل للشارة الزرقاء، بنجهز الـ 6 مواد إخبارية في وسائل معتمدة، بنحسن البايو والمحتوى، وبنقدم الطلب ونتابعه لحد ما يتقبل.',
      icon: 'Shield',
      features: [
        'تدقيق الحساب ومعرفة النواقص',
        'تنسيق نشر 6 أخبار في وسائل إعلام معتمدة',
        'تحسين البايو، المحتوى، والهوية البصرية',
        'تقديم طلب التوثيق ومتابعة المراجعة',
        'ضمان جاهزية الحساب 100% قبل التقديم',
      ],
    },
    {
      id: 'instagram-shares',
      name: 'زيادة المشاركة والانتشار (Instagram Shares)',
      description: 'بنصمم محتوى بيستفز الناس يعملوا Share و Save، بننفذ مسابقات وتحديات، وبنخلي محتواك ينتشر عضوياً من غير فلوس إعلانات زيادة.',
      icon: 'Share',
      features: [
        'قوالب محتوى عالية القابلية للمشاركة',
        'استراتيجيات تحفيز: مسابقات، UGC، Save prompts',
        'تحسين الكابتشن والهاشتاجات للاكتشاف',
        'التعاون с مايكرو إنفلونسرز ذات صلة',
        'تقارير معدل المشاركة والانتشار العضوي',
      ],
    },
  ],
  stats: {
    clients: '50+',
    projects: '200+',
    reach: '10M+',
    satisfaction: '98%',
  },
  team: [
    { name: 'سراج أحمد', role: 'المؤسس والمدير التنفيذي', bio: 'خبير استراتيجيات رقمية وإدارة تواصل اجتماعي بخبرة 8+ سنوات في السوق المصري والعربي.', image: '/team/serag.jpg' },
    { name: 'فريق المحتوى', role: 'فريق صناعة المحتوى', bio: 'كتّاب، مصممون، مونتيجون متخصصون في المحتوى العربي الإبداعي.', image: '/team/content.jpg' },
    { name: 'فريق الإعلانات', role: 'فريق الحملات المدفوعة', bio: 'مختصون في Meta Ads, TikTok Ads, Snapchat Ads بخبرة عملية.', image: '/team/ads.jpg' },
  ],
  testimonials: [
    { name: 'أحمد محمد', role: 'صاحب متجر إلكتروني', content: 'تعاملت معاهم في حملات رمضان، المبيعات زادت 3 أضعاف والتكلفة نقصت. ناس محترفة بتفهم السوق.', avatar: '/testimonials/1.jpg' },
    { name: 'سارة علي', role: 'مديرة تسويق شركة تقنية', content: 'أفضل وكالة اشتغلت معاها من ناحية الالتزام والشفافية. تقارير أسبوعية واضحة ومواعيد مضبوطة.', avatar: '/testimonials/2.jpg' },
    { name: 'محمد حسن', role: 'صاحب سلسلة مطاعم', content: 'وثقوا حساب تيك توك في وقت قياسي. دلوقتي الحساب موثوق والوصول تضاعف من غير ما أدفع إعلانات.', avatar: '/testimonials/3.jpg' },
  ],
  clients: [
    'شركة اتصالات كبرى',
    'منصة تجارة إلكترونية رائدة',
    'مجموعة مطاعم مشهورة',
    'شركة تقنية ناشئة',
    'مؤسسة تعليمية كبيرة',
  ],
} as const;

export function getWhatsAppUrl(message: string): string {
  const digits = CONFIG.contact.whatsapp.replace(/[^0-9]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export type Config = typeof CONFIG;