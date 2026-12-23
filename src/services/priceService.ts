import { PriceRecord } from '../types';
import { prices } from '../data/seed';

const PRICE_MAX_AGE_DAYS = 2;

export type PriceInquiryResponse =
  | { status: 'verified'; message: string; amount: string; source: string; sourceUrl: string; date: string }
  | { status: 'unverified'; message: string }
  | { status: 'missing'; message: string };

export const priceService = {
  getInquiryResponse: (productId: string): PriceInquiryResponse => {
    const latest = priceService.getLatest(productId);
    if (!latest) {
      return { status: 'missing', message: 'لا يوجد سعر مسجل لهذا المنتج حتى الآن.' };
    }

    const current = priceService.getCurrent(productId);
    if (!current) {
      return { status: 'unverified', message: 'السعر غير موثق حاليًا أو أن بياناته قديمة. يرجى التواصل مع خدمة العملاء للتأكد من السعر الحالي.' };
    }

    return {
      status: 'verified',
      message: 'هذا هو آخر سعر موثق وحديث مسجل لدينا:',
      amount: new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 2 }).format(current.price) + ' جنيه مصري',
      source: current.source,
      sourceUrl: current.sourceUrl,
      date: current.priceDate,
    };
  },

  getLatest: (productId: string): PriceRecord | undefined => {
    const list = prices.filter((price) => price.productId === productId);
    return list.sort((a, b) => new Date(b.priceDate).getTime() - new Date(a.priceDate).getTime())[0];
  },

  // A historical record must not be presented as a current selling price.
  getCurrent: (productId: string, maxAgeDays = PRICE_MAX_AGE_DAYS): PriceRecord | undefined => {
    const latest = priceService.getLatest(productId);
    if (!latest || latest.isHistorical || latest.verificationStatus !== 'Verified') return undefined;
    if (!Number.isFinite(latest.price) || latest.price <= 0) return undefined;
    if (!latest.source.trim() || !latest.sourceUrl.trim()) return undefined;

    const priceTimestamp = new Date(latest.priceDate).getTime();
    if (!Number.isFinite(priceTimestamp)) return undefined;

    const ageInDays = (Date.now() - priceTimestamp) / (1000 * 60 * 60 * 24);
    const enforcedMaxAgeDays = Math.min(maxAgeDays, PRICE_MAX_AGE_DAYS);
    return ageInDays >= 0 && ageInDays <= enforcedMaxAgeDays ? latest : undefined;
  },
};

export default priceService;
