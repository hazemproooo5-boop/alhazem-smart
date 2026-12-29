import { Product } from '../types';

export type ProductType = {
  id: string;
  label: string;
  department: 'electrical' | 'home';
};

const rules: Array<{ id: string; label: string; department: ProductType['department']; pattern: RegExp }> = [
  { id: 'fans', label: 'المراوح', department: 'electrical', pattern: /مروحه|مراوح|fan|fans/ },
  { id: 'refrigerators', label: 'الثلاجات والديب فريزر', department: 'electrical', pattern: /ثلاج|فريزر|refrigerator|freezer/ },
  { id: 'washing-machines', label: 'الغسالات', department: 'electrical', pattern: /غسال|washer|washing machine/ },
  { id: 'dishwashers', label: 'غسالات الأطباق', department: 'electrical', pattern: /غساله اطباق|غسالات اطباق|dishwasher/ },
  { id: 'air-conditioners', label: 'أجهزة التكييف', department: 'electrical', pattern: /تكييف|مكيف|air conditioner|\bac\b/ },
  { id: 'televisions', label: 'الشاشات والتلفزيونات', department: 'electrical', pattern: /تلفزيون|شاشه|tv|television/ },
  { id: 'microwaves', label: 'الميكروويف', department: 'electrical', pattern: /ميكروويف|microwave/ },
  { id: 'air-fryers', label: 'القلايات الهوائية', department: 'electrical', pattern: /قلايه|قلاية|air fryer|airfryer/ },
  { id: 'ovens-cookers', label: 'الأفران والبوتاجازات', department: 'electrical', pattern: /فرن|بوتاجاز|موقد|oven|cooker|range/ },
  { id: 'heaters', label: 'الدفايات', department: 'electrical', pattern: /دفايه|دفاية|سخان|heater/ },
  { id: 'blenders', label: 'الخلاطات', department: 'electrical', pattern: /خلاط|blender/ },
  { id: 'food-processors', label: 'محضرات الطعام', department: 'electrical', pattern: /محضر طعام|food processor|chopper/ },
  { id: 'kettles', label: 'الغلايات', department: 'electrical', pattern: /غلايه|غلاية|kettle/ },
  { id: 'irons', label: 'المكاوي', department: 'electrical', pattern: /مكواه|مكواة|iron/ },
  { id: 'vacuum-cleaners', label: 'المكانس الكهربائية', department: 'electrical', pattern: /مكنسه|مكنسة|vacuum/ },
  { id: 'routers', label: 'الراوترات والشبكات', department: 'electrical', pattern: /راوتر|router|شبكه|network/ },
  { id: 'cookware', label: 'أواني الطهي', department: 'home', pattern: /طقم حلل|حله|حلل|مقلاه|مقلاة|قدر|cookware|pan|pot/ },
  { id: 'dinnerware', label: 'أطقم السفرة والأطباق', department: 'home', pattern: /طقم سفرة|طقم اطباق|اطباق|د dinner|dinner set|dinnerware/ },
  { id: 'storage', label: 'التخزين والمنظمات', department: 'home', pattern: /منظم|تخزين|علبه|علبة|رف|ستاند|organiser|organizer|storage|rack/ },
  { id: 'plasticware', label: 'الأدوات البلاستيكية', department: 'home', pattern: /بلاستيك|plastic/ },
];

const normalize = (value: string) => value.toLocaleLowerCase('ar')
  .normalize('NFD')
  .replace(/[\u064B-\u065F\u0670]/g, '')
  .replace(/[أإآٱ]/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')
  .replace(/ـ/g, ' ')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();

export const classifyProductType = (product: Product): ProductType => {
  const haystack = normalize([product.name, product.model, product.sku, product.description, product.categoryId].join(' '));
  const match = rules.find((rule) => rule.pattern.test(haystack));
  if (match) return { id: match.id, label: match.label, department: match.department };

  const fallback: Record<string, ProductType> = {
    ac: { id: 'air-conditioners', label: 'أجهزة التكييف', department: 'electrical' },
    tv: { id: 'televisions', label: 'الشاشات والتلفزيونات', department: 'electrical' },
    audio: { id: 'audio', label: 'أجهزة الصوت', department: 'electrical' },
    networking: { id: 'routers', label: 'الراوترات والشبكات', department: 'electrical' },
    heating: { id: 'heaters', label: 'الدفايات', department: 'electrical' },
    'air-fryers': { id: 'air-fryers', label: 'القلايات الهوائية', department: 'electrical' },
    kitchen: { id: 'kitchen-appliances', label: 'أجهزة المطبخ', department: 'electrical' },
    'small-appliances': { id: 'small-appliances', label: 'الأجهزة المنزلية الصغيرة', department: 'electrical' },
    appliances: { id: 'major-appliances', label: 'أجهزة منزلية متنوعة', department: 'electrical' },
    cookware: { id: 'cookware', label: 'أواني الطهي', department: 'home' },
    'dining-sets': { id: 'dinnerware', label: 'أطقم السفرة والأطباق', department: 'home' },
    household: { id: 'household', label: 'أدوات المنزل', department: 'home' },
    home: { id: 'home', label: 'مستلزمات المنزل', department: 'home' },
    plastics: { id: 'plasticware', label: 'الأدوات البلاستيكية', department: 'home' },
    'kitchen-tools': { id: 'kitchen-tools', label: 'أدوات المطبخ', department: 'home' },
    'kitchen-racks': { id: 'storage', label: 'التخزين والمنظمات', department: 'home' },
    lighting: { id: 'lighting', label: 'الإضاءة', department: 'electrical' },
    water: { id: 'water', label: 'تنقية المياه', department: 'electrical' },
  };
  return fallback[product.categoryId] ?? { id: 'uncategorized', label: 'أصناف تحتاج تصنيفًا', department: 'home' };
};

export const productTypeCatalog = rules.map(({ id, label, department }) => ({ id, label, department }));
