import { NeedProfile, Product } from '../types';
import { catalogProducts } from './catalogService';

export const advisorService = {
  recommend: (profile: NeedProfile): { products: Product[]; explanations: string[] } => {
    const matches = catalogProducts.filter((product) =>
      product.published && (profile.category === 'all' || product.categoryId === profile.category)
    );
    const ordered = [...matches].sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    const explanations = [
      'تم اختيار المنتجات وفق الفئة المطلوبة وحالة التوثيق المسجلة.',
      'لا تُستخدم الأسعار في المطابقة أو الترتيب، ولا تعرض المنصة أسعاراً رقمية.',
      'للتأكد من السعر الحالي والتوفر المحلي، يرجى التواصل مع خدمة العملاء.',
      profile.occupants ? `تم تسجيل عدد المستخدمين (${profile.occupants}) ضمن ملف الاحتياج.` : 'يمكن استكمال بيانات الاستخدام للحصول على توجيه أدق.',
    ];
    return { products: ordered.slice(0, 4), explanations };
  },
};
