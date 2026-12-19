import { Product } from '../types';
import { brands } from '../data/seed';
import { catalogMonitoringProducts, catalogProducts } from './catalogService';

const normalize = (value: string): string =>
  value
    .toLocaleLowerCase('ar')
    .normalize('NFD')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ـ/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

const categoryAliases: Record<string, string[]> = {
  ac: ['تكييف', 'تكييفات', 'مكيف', 'مكيفات', 'air conditioner', 'air conditioning'],
  appliances: ['اجهزه', 'اجهزه كهربائيه', 'اجهزه منزليه', 'غساله', 'ثلاجه', 'بوتاجاز'],
  kitchen: ['مطبخ', 'مطبخيه', 'فرن', 'ادوات مطبخ', 'اجهزه مطبخ'],
  tv: ['تلفزيون', 'تليفزيون', 'تلفزيونات', 'شاشه', 'شاشات', 'سمارت تي في', 'smart tv'],
  audio: ['صوتيات', 'صوت', 'سماعه', 'سماعات', 'ساوند بار', 'مكبر صوت', 'speaker', 'headphones'],
  cookware: ['اواني', 'اواني طهي', 'حلل', 'طقم حلل', 'مقالي', 'طاسه', 'قدور'],
  'small-appliances': ['اجهزه صغيره', 'اجهزه كهربائيه صغيره', 'خلاط', 'غلايه', 'قلايه هوائيه', 'مكنسه', 'مكواه', 'محضر طعام'],
  home: ['المنزل', 'اجهزه منزليه', 'ادوات منزليه', 'تنظيف', 'مروحه'],
};

const brandAliases: Record<string, string[]> = {
  samsung: ['سامسونج'],
  lg: ['ال جي', 'ال جيه'],
  bosch: ['بوش'],
  beko: ['بيكو'],
  aux: ['اكس', 'aux'],
};

const searchableText = (product: Product): string => {
  const brand = brands.find((item) => item.id === product.brandId);
  const aliases = [
    ...(categoryAliases[product.categoryId] ?? []),
    ...(brandAliases[product.brandId] ?? []),
  ];
  return normalize([
    product.name,
    product.description,
    product.model,
    product.sku,
    product.categoryId,
    product.brandId,
    brand?.name ?? '',
    ...aliases,
  ].join(' '));
};

const searchProducts = (products: Product[], term: string): Product[] => {
  const normalized = normalize(term);
  if (!normalized) return products;

  const terms = normalized.split(/\s+/).filter(Boolean);
  return products.filter((product) => {
    const haystack = searchableText(product);
    return terms.every((word) => haystack.includes(word));
  });
};

export const searchService = {
  // Public discovery remains restricted to catalog-ready products.
  search: ({ term = '' }: { term?: string } = {}) => searchProducts(catalogProducts, term),

  // Price inquiries may match monitoring records too, so the customer can
  // receive an explicit unverified/missing-price response without publishing them.
  searchForPriceInquiry: ({ term = '' }: { term?: string } = {}) =>
    searchProducts([...catalogProducts, ...catalogMonitoringProducts], term),
};
