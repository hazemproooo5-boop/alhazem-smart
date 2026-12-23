# متابعة تدقيق كتالوج الحازم سمارت — 23 ديسمبر 2026

## أساس التنفيذ
- المستودع: `hazemproooo5-boop/alhazem-smart`
- أحدث main قبل هذه الدفعة: `adf1cf3b7a2f2ef9ded787a99e2416cfe013a579`
- تم إنشاء فرع مستقل من SHA أعلاه، ولم تُحذف أو تُدمج أي سجلات.

## تسوية دفتر الأسعار والتصدير
- استُعيدت القيم الرقمية المفقودة في دفتر الأسعار لـ14 ملاحظة (cs-price-228 إلى cs-price-241، مع الحفاظ على معرفات المنتجات والتواريخ والمصادر).
- تمت مزامنة ملاحظات المصدر المحدثة في cs-price-216 و219 و220 و221 و224 و244 و299.
- خُفّضت حالة cs-price-224 من Verified إلى Partially Verified لأن اختلاف السعر الإقليمي لدى Carrefour لم يُحسم.
- جرى توحيد أعلام التاريخية لـ cs-price-228/229/230/231/238/239 مع سجل التصدير، وكلها ملاحظات تاريخية لا تعرض كسعر حالي.
- تمت إضافة ملاحظة سعر جديدة cs-price-302 للمنتج cs-077 (Cookin Aboud Grill Bio Granite 28 cm):
  - السعر المعروض: EGP 989، والسعر المرجعي EGP 1,075 مع خصم 8%.
  - التوفر: الصفحة تعرض تحذير «Last items in stock»؛ ليس ضمان مخزون عند الدفع.
  - الضريبة والضمان: غير مذكورين في الصفحة.
  - التاريخ: 2026-12-23.
  - الحالة: Partially Verified، فلا تعرض كقيمة سعر Verified.
- الملاحظة القديمة cs-price-241 بقيمة EGP 765 أصبحت تاريخية بعد أن أظهرت الصفحة المباشرة السعر EGP 989.
- تم تحديث أحدث سعر في تصدير المنتج cs-077 إلى EGP 989، مع إبقاء الحالة Partially Verified.
- لم تُضف قيمة حالية لأي صفحة لم تعرض سعراً مباشراً. لم تُحوّل الملاحظات الجزئية إلى Verified.

## نتائج صفحات مباشرة مطابقة
1. Cairo Sales — Cookin Aboud Grill Bio Granite، EAN 6223011170331: EGP 989؛ تحذير آخر قطع بالمخزون؛ VAT والضمان غير مذكورين. https://cairosales.com/en/cookware-tableware/cookin-aboud-granite-grill-bio-size-28-cm-black-6223011170331.html
2. Cairo Sales — Aboud Stainless Steel Pot، EAN 6223005010117: EGP 2,999؛ تحذير آخر قطع بالمخزون. توجد مخالفة داخل الصفحة بين عنوان المنتج 38 سم وجدول المواصفات 35 سم؛ لم تُعدّل مواصفات المنتج. https://cairosales.com/en/cookware-tableware/aboud-stainless-steel-pot-size-38cm-6223005010117.html
3. Cairo Sales — Saflon Powerline S-6649: EGP 2,779؛ تحذير آخر قطع بالمخزون. https://cairosales.com/en/cookware-tableware/saflon-powerline-granite-pot-26-cm-square-shape-black-s-6649.html
4. Cairo Sales — Saflon S-3396: تطابق الموديل والمقاس 28 سم واللون Chocolate؛ الصفحة الحالية لم تعرض السعر في الاستخراج، مع تحذير آخر قطع بالمخزون. السعر السابق EGP 2,349 لا يُعاد اعتماده كسعر حالي. https://cairosales.com/en/cookware-tableware/saflon-crepe-frypan-28-cm-round-chocolate-color-s-3396.html
5. Cairo Sales — Neoflam Springform EAN 6901649163245: تطابق المنتج؛ السعر السابق EGP 599 لم يظهر في الصفحة الحالية، والصفحة تعرض تحذير آخر قطع بالمخزون. لا يُعاد اعتماده كسعر حالي. https://cairosales.com/en/cookware-tableware/neoflam-springform-pan-24cm-6901649163245.html
6. MarkPlast — 12-Pieces acrylic spices containers: EGP 395، Sold Out. https://markplastegy.com/products/12-pieces-acrylic-spices-containers
7. MarkPlast — Mixing bowl with lid: EGP 96، Sold Out. https://markplastegy.com/products/mixing-bowl-with-lid
8. MarkPlast — Acrylic bowl: EGP 65، Sold Out. https://markplastegy.com/products/acrylic-bowl
9. MarkPlast — LE PARIS Acrylic sugar bowl: EGP 65، Sold Out. https://markplastegy.com/products/le-paris-sugar-bowl

## مطابقة AUX/Bosch/Samsung وملفات الصور
- AUX ASW-H12A4: المصدر السابق صفحة سلسلة Halo وليس صفحة موديل مطابق؛ بقي المنتج Unverified بلا مواصفات أو صورة معتمدة.
- Bosch HBG676BS1: لم يتم العثور على صفحة مصرية مباشرة مطابقة برقم E-Nr الكامل؛ بقي Unverified.
- Samsung WW90T554DAW: الصفحة الرسمية المتاحة تخص النسخة البريطانية WW90T554DAW/S1؛ لا تثبت النسخة المصرية أو ضمانها أو توافرها المحلي؛ بقي Unverified.
- LG 75QNED84B6T و65QNED84B6T: صفحات LG مصر تعرض اسم الموديل، لكن بعض صور المعرض التي أمكن فتحها معنونة/مصوّرة كـQNED82؛ لم تُستخدم هذه الصور كصور منتج معتمدة.
- لا تزال 5 صور منتجات ناقصة، ولا تزال مواصفات AUX وBosch فارغة/غير مثبتة. لم تُستخدم صور من صفحات عامة أو صور لموديل قريب.

## دليل العلامات التجارية
- تم توثيق مصدر AUX العالمي من صفحة AUX الرسمية، واستخدام ملف شعار AUX المنسوب إلى AUX Group مع رابط مصدره.
- تم توثيق Arzum OKKA من موقع Arzum الرسمي.
- تم توثيق Cookin Aboud من صفحة التعريف الرسمية التي تصف العلامة/النطاق.
- لا تزال الشعارات غير متاحة أو غير مثبتة لعلامات نشطة مثل OKKA وMienta وRosa وBRIVA وNewflam وEvelyn وHome؛ لم تُنشأ شعارات بديلة ولم تُدمج تهجئات متشابهة.

## نطاق المراجعة وحدودها
هذه دفعة مراجعة مباشرة لصفحات متعددة عبر فئات المنتجات، وليست ادعاءً بأن كل صفحات المنتجات الـ109 قد اجتازت التحقق. بعض روابط Cairo Sales وFresh وCarrefour وكتالوجات PDF لم تكن قابلة للاستخراج المباشر أو لم تعرض بيانات السعر/المخزون. تبقى الروابط المقدمة في سجلاتها كما هي، ولا يُستبدل رابط غير متاح برابط تصنيف أو نتيجة بحث.

## الحالة
- لم تُحذف سجلات منتجات أو أسعار.
- لا توجد ترقية Product Verified أو Price Verified في هذه الدفعة.
- الأسعار القديمة التي ثبت نفادها أو تغيّرها لا تُعرض كأسعار حالية.
- لا يزال إكمال مراجعة كل المنتجات الـ109، وصور AUX/Bosch، وضمانات بقية المنتجات، ومراجع/شعارات بقية العلامات النشطة، وفجوات Cairo Sales غير المنتهية مطلوباً.
