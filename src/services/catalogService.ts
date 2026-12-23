import { products } from '../data/seed';
import { Product } from '../types';

// Public catalog admission is deliberately strict. A product is not ready for
// public verified placement until both its product record and its exact image
// have traceable, dated source evidence.
export const isCatalogReady = (product: Product): boolean => {
  const model = product.model.trim();
  const availability = product.availability.trim();
  return product.published
    && product.verificationStatus === 'Verified'
    && Boolean(product.imageUrl.trim())
    && Boolean(product.imageSourceUrl?.trim())
    && Boolean(product.imageVerifiedDate?.trim())
    && Boolean(product.sourceUrl.trim())
    && Boolean(model)
    && !/يلزم|غير محدد|غير متوفر|غير مؤكد/i.test(model)
    && Object.keys(product.specifications).length > 0
    && Boolean(product.verifiedDate?.trim())
    && Boolean(availability)
    && !/يحتاج تأكيد|غير محدد|غير متاح|غير متوفر|غير مؤكد/i.test(availability);
};

export const catalogProducts = products.filter(isCatalogReady);

// Imported catalog records remain visible in a clearly separated monitoring list,
// never as verified products and never with unverified prices or purchase actions.
export const catalogMonitoringProducts = products.filter(
  (product) => !isCatalogReady(product),
);
