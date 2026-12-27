import { Product } from '../types';

// Owner-approved additions for heating, dining sets, and household storage.
// Kept in monitoring until each record meets the platform's publication checks.
export const retailCatalogProducts: Product[] = [
  {
    id: 'candidate-fresh-psm-210',
    name: 'دفاية فريش كوارتز 3 شمعات 2100 وات أبيض',
    slug: 'fresh-quratez-psm-210-2100w',
    brandId: 'fresh',
    manufacturerId: 'fresh-manufacturer',
    categoryId: 'heating',
    model: 'Quratez PSM-210',
    sku: '500010583',
    description: 'دفاية Fresh Quratez PSM-210 بقدرة 2100 وات وثلاثة مستويات تشغيل 700/1400/2100 وات، ترموستات بيئي T90، وفصل أمان عند السقوط. بيانات الموديل والقدرة من صفحة Fresh الرسمية؛ الصورة مطابقة للموديل من صفحة Carrefour Egypt. السجل قيد المراجعة ولا يُعرض كسجل موثق نهائيًا.',
    specifications: {
      'النوع': 'دفاية كهربائية كوارتز',
      'القدرة الإجمالية': '2100 وات',
      'مستويات التسخين': '700 / 1400 / 2100 وات',
      'عدد الشمعات': '3',
      'الثرموستات': 'بيئي T90',
      'الأمان': 'يفصل التيار عند سقوط الدفاية',
      'عنصر التسخين': 'German Eichenauer',
      'اللون': 'أبيض',
      'كود المنتج': '500010583'
    },
    warranty: 'ضمان داخلي سنة وضمان خارجي سنة وفق صفحة Fresh الرسمية؛ تطبق الشروط الرسمية.',
    availability: 'صفحة Fresh الرسمية عرضت 3 قطع وقت الفحص 2026-12-27؛ يلزم تأكيد المخزون قبل الشراء.',
    officialProductUrl: 'https://fresh.com.eg/ar/products/fresh-heater-2100-watt-quratez-psm-210',
    sourceUrl: 'https://fresh.com.eg/ar/products/fresh-heater-2100-watt-quratez-psm-210',
    sourceType: 'Official',
    verificationStatus: 'Partially Verified',
    published: false,
    createdAt: '2026-12-27',
    updatedAt: '2026-12-27',
    imageUrl: 'https://cdn.mafrservices.com/pim-content/EGY/media/product/539288/1775560800/539288_main.jpg',
    imageSourceUrl: 'https://www.carrefouregypt.com/mafegy/ar/electric-heater/fresh-heater-psm-210/p/539288',
    imageVerifiedDate: '2026-12-27'
  },
  {
    id: 'candidate-admiral-dinner-set-47',
    name: 'طقم سفرة Admiral سيراميك 47 قطعة',
    slug: 'admiral-47-piece-ceramic-dinner-set',
    brandId: '',
    manufacturerId: '',
    categoryId: 'dining-sets',
    model: 'Admiral 47-Piece Dinner Set',
    sku: '162805069',
    description: 'طقم سفرة Admiral من Home Centre مكوّن من 47 قطعة سيراميك متعدد الألوان، يشمل أطباق عشاء وتحلية وأوعية أرز وأكواب وفناجين وصحون تقديم وإبريق شاي وسكرية. لا يوجد رقم موديل مصنع مستقل ظاهر؛ رقم صفحة البائع محفوظ كمرجع SKU. الصورة لم تُعتمد بعد كرابط مباشر مستقل، لذلك يظهر بديل الصورة لحين استكمال المطابقة.',
    specifications: {
      'الخامة': 'سيراميك',
      'عدد القطع': '47 قطعة',
      'اللون': 'متعدد الألوان',
      'المحتويات': '8 أطباق عشاء، 8 أطباق تحلية، 8 أوعية أرز، 8 أكواب شاي، 8 صحون، وعاءا سلطة، طبقان بيضاويان، إبريق شاي، سكرية، ومقشدة',
      'سعة كوب الشاي': '220 مل',
      'سعة إبريق الشاي': '1100 مل',
      'الميزات': 'آمن للطعام وآمن للفريزر'
    },
    availability: 'صفحة Home Centre تعرض المنتج وسعره؛ المخزون الفعلي والتوصيل يحتاجان تأكيدًا عند الطلب.',
    sourceUrl: 'https://www.homecentre.com/eg/en/buy-admiral-47-piece-dinner-set/p/162805069-HC150920',
    sourceType: 'Trusted Market',
    verificationStatus: 'Partially Verified',
    published: false,
    createdAt: '2026-12-27',
    updatedAt: '2026-12-27',
    imageUrl: ''
  },
  {
    id: 'candidate-alcor-stackable-organiser',
    name: 'منظم تخزين Alcor شفاف قابل للتكديس',
    slug: 'alcor-stackable-organiser-168860128',
    brandId: '',
    manufacturerId: '',
    categoryId: 'household',
    model: 'Alcor Stackable Organiser',
    sku: '168860128-HC15012026',
    description: 'منظم تخزين شفاف قابل للتكديس من Home Centre، بتصميم سحب وفواصل قابلة للإزالة، مناسب للمخزن والثلاجة والحمام. الخامة بولي بروبيلين. صورة المنتج مأخوذة من رابط الصورة المباشر داخل صفحة Home Centre المطابقة للصنف. العلامة التجارية المصنّعة غير محددة؛ Alcor اسم المنتج/التصميم في صفحة البائع وليس إضافة ماركة جديدة لدليل المنصة.',
    specifications: {
      'الخامة': 'Polypropylene',
      'اللون': 'شفاف',
      'العرض': '45 سم',
      'الطول': '16.8 سم',
      'الارتفاع': '12 سم',
      'الميزات': 'قابل للتكديس، درج سحب، فواصل قابلة للإزالة',
      'مكونات الوحدة': 'قطعة واحدة'
    },
    availability: 'صفحة Home Centre تعرض المنتج؛ المخزون الفعلي والتوصيل يحتاجان تأكيدًا عند الطلب.',
    sourceUrl: 'https://www.homecentre.com/eg/en/buy-alcor-stackable-organiser/p/168860128-HC15012026',
    sourceType: 'Trusted Market',
    verificationStatus: 'Partially Verified',
    published: false,
    createdAt: '2026-12-27',
    updatedAt: '2026-12-27',
    imageUrl: 'https://media.homecentre.com/i/homecentre/168860128-168860128-HC15012026_01-2100.jpg%2Cv%3D1?%24prodimg-sqr-color%24=&%24quality-standard%24=&fmt=auto&sm=c',
    imageSourceUrl: 'https://www.homecentre.com/eg/en/buy-alcor-stackable-organiser/p/168860128-HC15012026',
    imageVerifiedDate: '2026-12-27'
  }
];
