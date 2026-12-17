import { FormEvent, ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { academyItems, auditLog, brands, competitions, news, offers, siteSettings, suppliers, tips } from './data/seed';
import { editorialArticles } from './data/editorial';
import { companyDirectory, wholesaleMarketDirectory } from './data/companyDirectory';
import { NeedProfile, Product } from './types';
import { advisorService } from './services/advisorService';
import { priceService } from './services/priceService';
import { verificationService } from './services/verificationService';
import { searchService } from './services/searchService';
import { catalogMonitoringProducts, catalogProducts } from './services/catalogService';

const categoryLabels: Record<string, string> = {
  ac: 'التكييف', appliances: 'الأجهزة المنزلية', kitchen: 'أجهزة المطبخ', household: 'أجهزة المنزل',
  lighting: 'الإضاءة', home: 'الأدوات المنزلية', cookware: 'أواني الطهي', 'small-appliances': 'الأجهزة المنزلية الصغيرة', 'air-fryers': 'القلايات الهوائية', 'kitchen-tools': 'أدوات المطبخ', plastics: 'البلاستيكات المنزلية', 'kitchen-racks': 'رفوف وتنظيم المطبخ',
  tv: 'التلفزيونات', audio: 'الصوتيات', water: 'تنقية المياه', heating: 'التدفئة',
};
const categoryIds = Array.from(new Set([...catalogProducts, ...catalogMonitoringProducts].map((product) => product.categoryId))).sort();
const categoryList = categoryIds.map((id) => ({ id, label: categoryLabels[id] || id }));


function ImageWithFallback({ src, alt, className }: { src?: string; alt: string; className: string }) {
  return (
    <div className={`image-frame ${className} ${src ? '' : 'image-unavailable'}`}>
      {src ? <img src={src} alt={alt} onError={(event) => {
        event.currentTarget.hidden = true;
        event.currentTarget.parentElement?.classList.add('image-unavailable');
      }} /> : null}
      <span className="image-fallback">الصورة غير متاحة حالياً</span>
    </div>
  );
}

function PriceDisplay({ productId }: { productId: string }) {
  const currentPrice = priceService.getCurrent(productId);
  const latestPrice = priceService.getLatest(productId);

  if (currentPrice) {
    return <span>السعر المرصود لدى البائع (تم التحقق من المصدر): {currentPrice.price.toLocaleString()} جنيه تقريباً — تحقق من المصدر بتاريخ {currentPrice.priceDate}{currentPrice.sourceUrl ? <> — <a href={currentPrice.sourceUrl} target="_blank" rel="noreferrer">مصدر السعر</a></> : null}</span>;
  }

  if (latestPrice && !latestPrice.isHistorical && latestPrice.verificationStatus !== 'Verified') {
    const timestamp = new Date(latestPrice.priceDate).getTime();
    const ageInDays = (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
    if (Number.isFinite(timestamp) && ageInDays >= 0 && ageInDays <= 2) {
      return (
        <span className="price-estimate">
          <strong>السعر التقريبي: {latestPrice.price.toLocaleString()} جنيه تقريباً</strong>
          <small>سعر استرشادي غير مؤكد، مسجل بتاريخ {latestPrice.priceDate}. الأسعار قد تتغير حسب البائع والتوفر والعروض والضرائب؛ تأكد من السعر النهائي لدى البائع قبل الشراء.{latestPrice.sourceUrl ? <> <a href={latestPrice.sourceUrl} target="_blank" rel="noreferrer">راجع مصدر السعر المسجل</a>.</> : null}</small>
        </span>
      );
    }
  }

  return <span>لا يوجد سعر حالي موثق أو تقديري حديث متاح</span>;
}

function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="brand-box">
            <div className="brand-mark">A</div>
            <div>
              <div className="brand-name">{siteSettings.brandName}</div>
              <small>{siteSettings.slogan}</small>
            </div>
          </Link>

          <button className="menu-button" onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle menu">
            ☰
          </button>

          <nav className={`nav ${menuOpen ? 'open' : ''}`}>
            <NavLink onClick={() => setMenuOpen(false)} to="/">الرئيسية</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/need-assessment">تقييم الاحتياج</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/smart-search">البحث الذكي</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/compare">المقارنة</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/brands">مركز الماركات</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/companies">الشركات والمصانع</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/catalog-center">كتالوج المنتجات</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/ac">التكييف</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/smart-advisor">المستشار الذكي</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/offers">العروض</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/academy">أكاديمية الحازم</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/virtual-kitchen">المطبخ الافتراضي</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/articles">المقالات</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/transparency">مركز الشفافية</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/support">خدمة العملاء</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/suppliers">الموردون</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/admin">الإدارة</NavLink>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <h4>{siteSettings.businessName}</h4>
            <p>{siteSettings.slogan}</p>
            <p>{siteSettings.address}</p>
          </div>
          <div>
            <h4>تواصل مباشر</h4>
            <p>الهاتف: {siteSettings.phonePrimary}</p>
            <p>واتساب: {siteSettings.phoneWhatsApp}</p>
          </div>
          <div>
            <h4>روابط سريعة</h4>
            <Link to="/academy">أكاديمية الحازم</Link>
            <Link to="/transparency">مركز الشفافية</Link>
            <Link to="/support">خدمة العملاء</Link>
            <Link to="/suppliers">الموردون</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {

  return (
    <article className="product-card">
      <ImageWithFallback src={product.imageUrl} alt={product.name} className="product-image" />
      <div className="product-body">
        <span className="badge">{product.verificationStatus}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="meta-row">
          <strong>السعر:</strong>
          <PriceDisplay productId={product.id} />
        </div>
        <div className="meta-row">
          <strong>المصدر:</strong>
          <span>{product.sourceType}</span>
        </div>
        <div className="card-actions">
          <Link to={`/product/${product.slug}`} className="primary-button small">التفاصيل</Link>
          <Link to="/compare" className="secondary-button small">قارن</Link>
        </div>
      </div>
    </article>
  );
}

function HomePage() {
  const navigate = useNavigate();
  const [homeSearchTerm, setHomeSearchTerm] = useState('');

  const handleHomeSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = homeSearchTerm.trim();
    navigate(term ? `/smart-search?term=${encodeURIComponent(term)}` : '/smart-search');
  };

  return (
    <div className="container page-block">
      <section className="hero-card">
        <div>
          <span className="eyebrow">AL HAZEM SMART</span>
          <h1>قبل ما تشتري… اسأل الحازم</h1>
          <p>المنصة العربية المتكاملة للبحث عن الأجهزة المنزلية، التكييف، المطبخ، الإضاءة، والمقارنة بين المنتجات بناءً على مصدر موثق.</p>
          <div className="actions">
            <Link to="/smart-search" className="primary-button">ابحث الآن</Link>
            <Link to="/need-assessment" className="secondary-button">تقييم الاحتياج</Link>
          </div>
        </div>

        <div className="hero-panel">
          <div className="mini-stat">
            <strong>{brands.length}</strong>
            <span>ماركات مدرجة</span>
          </div>
          <div className="mini-stat">
            <strong>{catalogProducts.filter((product) => product.published).length}</strong>
            <span>منتجات مستوفية لشروط التوثيق</span>
          </div>
          <div className="mini-stat">
            <strong>{catalogMonitoringProducts.length}</strong>
            <span>سجلات محفوظة قيد التحقق</span>
          </div>
          <div className="mini-stat">
            <strong>قبل الشراء</strong>
            <span>استشارة تساعدك على القرار</span>
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2>البحث الذكي</h2>
        <form className="search-box" onSubmit={handleHomeSearch}>
          <input value={homeSearchTerm} onChange={(event) => setHomeSearchTerm(event.target.value)} placeholder="ابحث عن مكيف، غسالة، ثلاجة، مطبخ..." aria-label="ابحث عن منتج" />
          <button type="submit" className="primary-button">بحث</button>
        </form>
      </section>

      <section className="section-block">
        <h2>تقييم الاحتياج</h2>
        <div className="feature-grid">
          <div className="feature-card"><strong>تقييم سريع</strong><p>يتم تحديد احتياج المنزل أو المكتب.</p></div>
          <div className="feature-card"><strong>مقارنة موثقة</strong><p>المنتجات تُقارن بالأسعار والتكنولوجيا والضمان.</p></div>
          <div className="feature-card"><strong>توصية ذكية</strong><p>مستندة إلى بيانات products + sources + verification.</p></div>
        </div>
      </section>

      <section className="section-block">
        <h2>مركز الماركات</h2>
        <div className="brand-grid">
          {brands.map((brand) => (
            <Link key={brand.id} to={`/brand/${brand.slug}`} className="brand-card">
              <ImageWithFallback src={brand.logo} alt={brand.name} className="brand-logo-image" />
              <strong>{brand.name}</strong>
              <small>{brand.country}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading-row"><div><h2>تصفح حسب القسم</h2><p>اختر فئة الجهاز للوصول إلى الأصناف والمنتجات المتاحة.</p></div><Link to="/catalog-center" className="secondary-button small">كل الأصناف</Link></div>
        <div className="home-category-grid">
          {categoryList.map((category) => <Link key={category.id} to={`/catalog-center?category=${category.id}`} className="home-category-card"><strong>{({ac:'التكييف',appliances:'الأجهزة المنزلية',kitchen:'أجهزة المطبخ',household:'أجهزة المنزل',lighting:'الإضاءة'} as Record<string,string>)[category.id] || category.label}</strong><span>{catalogMonitoringProducts.filter((p) => p.categoryId === category.id).length + catalogProducts.filter((p) => p.categoryId === category.id).length} سجل في قاعدة الكتالوج</span></Link>)}
        </div>
      </section>
      <section className="section-block">
        <div className="section-heading-row"><h2>منتجات اجتازت التوثيق</h2><Link to="/catalog-center" className="secondary-button small">استكشف الكتالوج</Link></div>
        <div className="cards-grid">{catalogProducts.filter((product) => product.published).slice(0, 6).map((product) => <ProductCard key={product.id} product={product} />)}</div>
        {catalogProducts.filter((product) => product.published).length === 0 ? <div className="result-box" role="status">لا توجد منتجات اجتازت التوثيق الكامل حتى الآن. نحتفظ بالسجلات الناقصة للمراجعة ولا نعرضها كمنتجات موثقة.</div> : null}
      </section>
      <section className="section-block">
        <h2>التكييف</h2>
        <div className="cards-grid">
          {catalogProducts.filter((p) => p.categoryId === 'ac').map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {catalogProducts.every((product) => product.categoryId !== 'ac') ? (
          <div className="result-box" role="status">
            لا توجد أجهزة تكييف اجتازت شروط التوثيق حالياً. يمكنك طلب استشارة أو التحقق من موديل وتوفر جهاز معين دون عرض بيانات غير مؤكدة.
            {' '}<Link to="/ac">تفاصيل قسم التكييف</Link> أو <Link to="/support">تواصل مع خدمة العملاء</Link>.
          </div>
        ) : null}
      </section>

      <section className="section-block">
        <h2>العروض</h2>
        <p>العروض المسجلة أدناه بيانات أولية؛ يرجى التأكد من سريان العرض وتفاصيله مع خدمة العملاء قبل الاعتماد عليه.</p>
        <div className="cards-grid">
          {offers.map((offer) => (
            <div key={offer.id} className="offer-card">
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              <small>الحالة المسجلة: {offer.status} — السريان غير مؤكد</small>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2>الأخبار</h2>
        <div className="cards-grid">
          {news.map((item) => (
            <article key={item.id} className="news-card">
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <small>حالة التحقق: {item.verificationStatus === 'Verified' ? 'موثق' : 'غير موثق — محتوى أولي يحتاج مراجعة'} · المصدر المسجل: {item.source || 'غير محدد'}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2>نصائح الحازم</h2>
        <div className="cards-grid">
          {tips.map((tip) => (
            <article key={tip.id} className="news-card">
              <h3>{tip.title}</h3>
              <p>{tip.body}</p>
              <small>حالة التحقق: {tip.verificationStatus === 'Verified' ? 'موثق' : 'غير موثق — نصيحة عامة تحتاج مراجعة مصدرية'}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2>المسابقات</h2>
        <div className="cards-grid">
          {competitions.map((entry) => {
            const deadlinePassed = new Date(`${entry.deadline}T23:59:59`).getTime() < Date.now();
            return (
              <div key={entry.id} className="feature-card">
                <strong>{entry.title}</strong>
                <p>{entry.conditions}</p>
                <small>{entry.prize}</small>
                <p>{deadlinePassed ? `انتهت المسابقة بتاريخ ${entry.deadline}` : `آخر موعد للمشاركة: ${entry.deadline}`}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-block">
        <h2>أكاديمية الحازم</h2>
        <div className="cards-grid">
          {academyItems.map((item) => (
            <div key={item.id} className="feature-card">
              <strong>{item.title}</strong>
              <p>{item.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function NeedAssessmentPage() {
  const [profile, setProfile] = useState<NeedProfile>({ category: 'ac', budget: 20000, occupants: 3, climate: 'متوسط' });
  const { products: recommendations, explanations } = advisorService.recommend(profile);
  return (
    <div className="container page-block">
      <div className="page-heading"><span className="eyebrow">خطوة قبل الاختيار</span><h1>تقييم الاحتياج</h1><p>أدخل احتياجك لنطبق قواعد المطابقة على المنتجات الموثقة وأسعارها الحديثة فقط. النتيجة ليست بديلاً عن مراجعة التفاصيل والمصدر.</p></div>
      <form className="panel-form assessment-form" onSubmit={(event) => event.preventDefault()}>
        <label>فئة الجهاز<select value={profile.category} onChange={(e) => setProfile({ ...profile, category: e.target.value })}><option value="all">كل الفئات</option>{categoryList.map((category) => <option key={category.id} value={category.id}>{category.label}</option>)}</select></label>
        <label>الميزانية القصوى بالجنيه<input type="number" min="0" value={profile.budget ?? 0} onChange={(e) => setProfile({ ...profile, budget: Math.max(0, Number(e.target.value) || 0) })} /></label>
        <label>عدد المستخدمين<input type="number" min="1" max="30" value={profile.occupants ?? 1} onChange={(e) => setProfile({ ...profile, occupants: Math.max(1, Number(e.target.value) || 1) })} /></label>
        <label>طبيعة المكان<select value={profile.climate ?? 'متوسط'} onChange={(e) => setProfile({ ...profile, climate: e.target.value })}><option>متوسط</option><option>حار</option><option>رطب</option><option>معتدل</option></select></label>
      </form>
      <section className="section-block"><h2>نتيجة المطابقة الحالية</h2><div className="result-box"><ul>{explanations.map((item) => <li key={item}>{item}</li>)}</ul><p>تم تسجيل عدد المستخدمين وطبيعة المكان في نموذج الاحتياج؛ محرك المطابقة الحالي يستخدم الفئة والميزانية فقط، ولا يدّعي أنه نموذج ذكاء اصطناعي أو حساب هندسي.</p></div>
        {recommendations.length ? <div className="cards-grid">{recommendations.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="result-box" role="status"><strong>لا توجد مطابقة موثقة بهذه الشروط الآن.</strong><p>لم نستخدم منتجات غير موثقة أو أسعاراً قديمة لإجبار نتيجة. يمكن طلب مساعدة بشرية للتحقق من الموديلات والتوفر.</p><Link to="/support" className="primary-button small">اطلب مساعدة الحازم</Link></div>}
      </section>
    </div>
  );
}

function SmartSearchPage() {
  const [searchParams] = useSearchParams();
  const [term, setTerm] = useState(searchParams.get('term') ?? '');
  const [category, setCategory] = useState('all');
  const allResults = searchService.search({ term });
  const results = allResults.filter((product) => category === 'all' || product.categoryId === category);
  return (
    <div className="container page-block">
      <div className="page-heading"><span className="eyebrow">ابحث وافهم الاختيارات</span><h1>البحث في المنتجات الموثقة</h1><p>يدعم البحث الحالي مطابقة كلمات عربية وموديلات وماركات مسجلة، مع فلترة حسب الفئة. البحث الدلالي الكامل ما زال ضمن مراحل التطوير.</p></div>
      <div className="search-toolbar"><div className="search-box search-large"><input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="مثال: غسالة سامسونج 9 كيلو أو مكيف AUX" aria-label="ابحث عن منتج أو ماركة أو موديل" /></div><label>الفئة<select value={category} onChange={(e) => setCategory(e.target.value)}><option value="all">كل الفئات</option>{categoryList.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label></div>
      <div className="search-result-heading"><strong>{results.length} نتيجة موثقة</strong><span>السجلات غير الموثقة محفوظة في مركز الكتالوج للمراجعة ولا تدخل نتائج الشراء.</span></div>
      <div className="cards-grid">{results.length ? results.map((product) => <ProductCard key={product.id} product={product} />) : <div className="feature-card" role="status">لا توجد منتجات موثقة تطابق البحث والفئة المحددة حالياً. يمكنك مراجعة السجلات قيد التحقق أو طلب مساعدة بشرية للتحقق من الموديل والتوفر.<p><Link to="/catalog-center">مركز الكتالوج</Link> · <Link to="/support">خدمة العملاء</Link></p></div>}</div>
    </div>
  );
}

function ProductDetailPage() {
  const { slug } = useParams();
  const product = catalogProducts.find((item) => item.slug === slug);
  if (!product) return <NotFoundPage />;

  return (
    <div className="container page-block product-detail">
      <ImageWithFallback src={product.imageUrl} alt={product.name} className="detail-image" />
      <div>
        <span className="badge">{product.verificationStatus}</span>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <ul className="detail-list">
          <li>الماركة: {brands.find((brand) => brand.id === product.brandId)?.name ?? 'غير محدد'}</li>
          <li>الموديل: {product.model || 'غير متوفر في المصدر الموثق'}</li>
          <li>رقم المنتج: {product.sku || 'غير متوفر'}</li>
          <li>السعة / القدرة: {product.capacity || 'غير متوفر في المصدر الموثق'}</li>
          <li>الأبعاد: {product.dimensions || 'غير متوفرة في المصدر الموثق'}</li>
          <li>استهلاك الطاقة: {product.energyInformation || 'غير متوفر في المصدر الموثق'}</li>
          <li>الضمان: {product.warranty || 'غير متوفر في المصدر الموثق'}</li>
          <li>التوفر المسجل: {product.availability || 'غير محدد — يرجى التأكيد'}</li>
          <li>السعر: <PriceDisplay productId={product.id} /></li>
          <li>حالة التحقق: {product.verificationStatus} — راجع المصدر قبل الشراء</li>
        </ul>
        <section className="specifications-block">
          <h2>المواصفات المسجلة</h2>
          {Object.keys(product.specifications).length ? (
            <dl className="specifications-list">
              {Object.entries(product.specifications).map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          ) : <p>لا توجد مواصفات تفصيلية موثقة لهذا المنتج حتى الآن.</p>}
        </section>
        <div className="source-links">
          {product.officialProductUrl ? <a href={product.officialProductUrl} target="_blank" rel="noreferrer">صفحة المنتج لدى الشركة المصنعة</a> : null}
          {product.sourceUrl ? <a href={product.sourceUrl} target="_blank" rel="noreferrer">فتح مصدر البيانات المسجل</a> : null}
        </div>
      </div>
    </div>
  );
}

function ComparePage() {
  const [left, setLeft] = useState(catalogProducts[0]?.id ?? '');
  const [right, setRight] = useState(catalogProducts[1]?.id ?? '');
  const productA = catalogProducts.find((item) => item.id === left);
  const productB = catalogProducts.find((item) => item.id === right);
  const specKeys = Array.from(new Set([...(productA ? Object.keys(productA.specifications) : []), ...(productB ? Object.keys(productB.specifications) : [])])).sort();
  const value = (product: Product, key: string) => product.specifications[key] || 'غير متوفر في البيانات الموثقة';
  return (
    <div className="container page-block">
      <div className="page-heading"><span className="eyebrow">قرار مبني على البيانات</span><h1>المقارنة الذكية</h1><p>قارن البيانات المسجلة للمنتجين. نوضح المعلومات الناقصة بدلاً من تخمينها، ولا نعلن فائزاً مطلقاً.</p></div>
      {catalogProducts.length < 2 ? <div className="result-box" role="status"><strong>المقارنة غير متاحة بعد</strong><p>يلزم وجود منتجين على الأقل اجتازا شروط التوثيق. لا نستخدم السجلات غير المكتملة لإجراء مقارنة مضللة.</p><Link to="/catalog-center" className="secondary-button small">عرض الكتالوج</Link></div> : <>
        <div className="compare-controls">
          <label>المنتج الأول<select value={left} onChange={(e) => setLeft(e.target.value)}>{catalogProducts.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select></label>
          <label>المنتج الثاني<select value={right} onChange={(e) => setRight(e.target.value)}>{catalogProducts.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select></label>
        </div>
        {productA && productB ? <div className="comparison-scroll"><table className="compare-table"><thead><tr><th>المعيار</th><th>{productA.name}</th><th>{productB.name}</th></tr></thead><tbody>
          <tr><th>الماركة</th><td>{brands.find((b) => b.id === productA.brandId)?.name || 'غير محدد'}</td><td>{brands.find((b) => b.id === productB.brandId)?.name || 'غير محدد'}</td></tr>
          <tr><th>الموديل</th><td>{productA.model}</td><td>{productB.model}</td></tr>
          <tr><th>السعر وحالة التوثيق</th><td><PriceDisplay productId={productA.id} /></td><td><PriceDisplay productId={productB.id} /></td></tr>
          <tr><th>السعة</th><td>{productA.capacity || 'غير متوفر في البيانات الموثقة'}</td><td>{productB.capacity || 'غير متوفر في البيانات الموثقة'}</td></tr>
          <tr><th>الأبعاد</th><td>{productA.dimensions || 'غير متوفر في البيانات الموثقة'}</td><td>{productB.dimensions || 'غير متوفر في البيانات الموثقة'}</td></tr>
          <tr><th>استهلاك الطاقة</th><td>{productA.energyInformation || 'غير متوفر في البيانات الموثقة'}</td><td>{productB.energyInformation || 'غير متوفر في البيانات الموثقة'}</td></tr>
          <tr><th>الضمان</th><td>{productA.warranty || 'غير متوفر في البيانات الموثقة'}</td><td>{productB.warranty || 'غير متوفر في البيانات الموثقة'}</td></tr>
          <tr><th>التوفر</th><td>{productA.availability}</td><td>{productB.availability}</td></tr>
          {specKeys.map((key) => <tr key={key}><th>{key}</th><td>{value(productA,key)}</td><td>{value(productB,key)}</td></tr>)}
        </tbody></table></div> : null}
        <div className="result-box comparison-note"><strong>طريقة قراءة المقارنة</strong><p>البيانات غير المتاحة لا تعني أن المنتج أقل جودة. افحص احتياجك والضمان المحلي والخدمة وقطع الغيار، ثم راجع المصادر وتاريخ السعر قبل القرار.</p></div>
      </>}
    </div>
  );
}

function SmartAdvisorPage() {
  const [profile, setProfile] = useState<NeedProfile>({ category: 'ac', budget: 22000, occupants: 4 });
  const { products: recommendations, explanations } = advisorService.recommend(profile);

  return (
    <div className="container page-block">
      <h1>المستشار الذكي</h1>
      <div className="panel-form">
        <label>
          الفئة
          <select value={profile.category} onChange={(e) => setProfile({ ...profile, category: e.target.value })}>
            <option value="all">الكل</option>
            {categoryList.map((category) => (
              <option key={category.id} value={category.id}>{category.label}</option>
            ))}
          </select>
        </label>
        <label>
          الميزانية
          <input type="number" value={profile.budget ?? 0} onChange={(e) => setProfile({ ...profile, budget: Number(e.target.value) })} />
        </label>
      </div>

      <div className="result-box">
        <h3>سبب التوصية</h3>
        <ul>
          {explanations.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>

      {recommendations.length === 0 ? (
        <div className="result-box" role="status">
          <strong>لا توجد مطابقة بسعر حديث موثق ضمن هذه الميزانية حالياً.</strong>
          <p>هذا لا يعني عدم توفر المنتج في المعرض؛ تواصل مع خدمة العملاء للحصول على سعر محدث قبل اتخاذ قرار الشراء.</p>
          <Link to="/support" className="primary-button small">تواصل مع الحازم</Link>
        </div>
      ) : (
        <div className="cards-grid">
          {recommendations.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  );
}

function BrandsPage() {
  return (
    <div className="container page-block">
      <h1>مركز الماركات</h1>
      <div className="brand-grid">
        {brands.map((brand) => (
          <Link to={`/brand/${brand.slug}`} key={brand.id} className="brand-card">
            <ImageWithFallback src={brand.logo} alt={brand.name} className="brand-logo-image" />
            <strong>{brand.name}</strong>
            <small>{brand.country}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}

function CompaniesDirectoryPage() {
  const retailKinds = ['موزع تجزئة للأجهزة والإلكترونيات','متجر/موزع أجهزة منزلية','متجر تجزئة للأجهزة والإلكترونيات','موزع أجهزة منزلية'];
  const groups = [
    { title: 'الشركات والمصانع والعلامات التجارية', items: companyDirectory.filter((item) => !retailKinds.includes(item.kind)) },
    { title: 'موزعو التجزئة والمتاجر الكبرى', items: companyDirectory.filter((item) => retailKinds.includes(item.kind)) },
  ];
  return (
    <div className="container page-block">
      <h1>دليل الشركات والمصانع والموزعين</h1>
      <p>دليل أولي للجهات وروابطها كما وردت في البيانات المقدمة. إدراج جهة هنا لا يعني اعتمادها أو ثبوت الوكالة أو استمرار نشاطها.</p>
      {groups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          <div className="cards-grid">
            {group.items.map((item) => (
              <article className="feature-card" key={item.id}>
                <h3>{item.name}</h3>
                <p>{item.kind}</p>
                <p>{item.note}</p>
                {item.url ? <a href={item.url} target="_blank" rel="noreferrer">{item.url.replace('https://', '').replace('http://', '')}</a> : <small>لا يوجد رابط مباشر محدد في القائمة</small>}
                {'facebook' in item && item.facebook ? <p>{item.facebook.startsWith('https://') ? <a href={item.facebook} target="_blank" rel="noreferrer">صفحة فيسبوك</a> : <small>{item.facebook}</small>}</p> : null}
                <small>حالة الرابط والبيانات: غير متحقق منها</small>
              </article>
            ))}
          </div>
        </section>
      ))}
      <section>
        <h2>مراكز وأسواق تجارة الجملة</h2>
        <div className="cards-grid">
          {wholesaleMarketDirectory.map((market) => (
            <article className="feature-card" key={market.id}>
              <h3>{market.name}</h3>
              <p>{market.description}</p>
              <small>الموقع والتفاصيل التشغيلية تحتاج إلى تحقق ميداني</small>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function BrandDetailPage() {
  const { slug } = useParams();
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) return <NotFoundPage />;

  return (
    <div className="container page-block">
      <h1>{brand.name}</h1>
      <p>{brand.description}</p>
      <p>بلد المنشأ: {brand.country}</p>
      <p>التكنولوجيا: {brand.technology}</p>
      <div className="cards-grid">
        {catalogProducts.filter((product) => product.brandId === brand.id).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {catalogProducts.every((product) => product.brandId !== brand.id) ? <div className="result-box" role="status">لا توجد منتجات موثقة لهذه الماركة حالياً. بيانات الماركة لا تعني أن موديلاتها أو أسعارها أو توفرها قد تم التحقق منها.</div> : null}
    </div>
  );
}

const normalizeCatalogTerm = (value: string): string => value
  .toLocaleLowerCase('ar')
  .normalize('NFD')
  .replace(/[\u064B-\u065F\u0670]/g, '')
  .replace(/[أإآٱ]/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')
  .replace(/ـ/g, '')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();

function CatalogCenterPage() {
  const [term, setTerm] = useState('');
  const [catalogParams] = useSearchParams();
  const [category, setCategory] = useState(catalogParams.get('category') ?? 'all');
  const categoryNames: Record<string, string> = { ac: 'التكييف', tv: 'التلفزيونات', audio: 'الصوتيات', cookware: 'أواني الطهي', kitchen: 'أجهزة المطبخ', home: 'المنزل', appliances: 'الأجهزة المنزلية', 'small-appliances': 'الأجهزة الصغيرة', lighting: 'الإضاءة', 'air-fryers': 'القلايات الهوائية', 'kitchen-tools': 'أدوات المطبخ', plastics: 'البلاستيكات المنزلية', 'kitchen-racks': 'رفوف وتنظيم المطبخ' };
  const categories = Array.from(new Set([...catalogMonitoringProducts, ...catalogProducts].map((p) => p.categoryId))).sort();
  const normalizedQuery = normalizeCatalogTerm(term);
  const queryTerms = normalizedQuery.split(/\\s+/).filter(Boolean);
  const matchesProduct = (p: Product) => {
    const matchesCategory = category === 'all' || p.categoryId === category;
    const brand = brands.find((b) => b.id === p.brandId);
    const searchableText = normalizeCatalogTerm([
      p.name, p.model, p.sku, p.description, p.categoryId, p.brandId,
      p.manufacturerId, brand?.name ?? '',
    ].join(' '));
    const matchesTerm = queryTerms.length === 0 || queryTerms.every((word) => searchableText.includes(word));
    return matchesCategory && matchesTerm;
  };
  const filtered = catalogMonitoringProducts.filter(matchesProduct);
  const verifiedFiltered = catalogProducts.filter(matchesProduct);
  return (
    <div className="container page-block">
      <div className="page-heading"><span className="eyebrow">دليل الحازم</span><h1>كتالوج الأجهزة والأصناف</h1><p>تصفح منظم حسب القسم، وابحث بالاسم أو الماركة أو رقم الموديل. السجلات غير المكتملة محفوظة بوضوح كبيانات قيد التحقق.</p></div>
      <section className="category-tiles" aria-label="أقسام الأجهزة">
        {categories.map((id) => <button type="button" key={id} className={category === id ? 'category-tile active' : 'category-tile'} onClick={() => setCategory(category === id ? 'all' : id)}><strong>{categoryNames[id] || id}</strong><span>{[...catalogMonitoringProducts, ...catalogProducts].filter((p) => p.categoryId === id).length} صنف</span></button>)}
      </section>
      <section className="catalog-toolbar">
        <label className="catalog-search"><span>بحث في جميع الأصناف</span><input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="اسم الجهاز، الماركة، أو رقم الموديل..." /></label>
        <label className="catalog-filter"><span>القسم</span><select value={category} onChange={(e) => setCategory(e.target.value)}><option value="all">كل الأقسام</option>{categories.map((id) => <option key={id} value={id}>{categoryNames[id] || id}</option>)}</select></label>
      </section>
      <section className="section-block">
        <div className="catalog-results-heading"><h2>الأصناف قيد المراجعة</h2><strong>{filtered.length} صنف</strong></div>
        <div className="result-box monitoring-notice" role="note"><strong>شفافية التوثيق:</strong><p>هذه السجلات ليست عروضاً مؤكدة ولا منتجات موثقة بالكامل. لا يتم اختلاق سعر أو صورة أو مواصفة ناقصة، ولا تتحول إلى توصية شراء قبل استيفاء شروط النشر.</p></div>
        {filtered.length ? <div className="catalog-product-grid">{filtered.map((product) => (
          <article className="catalog-monitor-card" key={product.id}>
            <ImageWithFallback src={product.imageUrl} alt={product.name} className="catalog-monitor-image" />
            <div className="catalog-monitor-body"><span className="badge">{categoryNames[product.categoryId] || product.categoryId}</span><h3>{product.name}</h3><p className="catalog-model" dir="ltr">{product.model || product.sku || 'الموديل غير مسجل'}</p><p>{brands.find((b) => b.id === product.brandId)?.name || product.brandId}</p><div className="meta-row"><strong>السعر:</strong><PriceDisplay productId={product.id} /></div><small>الحالة: {product.verificationStatus} — قيد التحقق</small>
              <details className="monitoring-details"><summary>تفاصيل السجل والمواصفات</summary><p>{product.description || 'لا يوجد وصف مسجل'}</p><dl className="monitoring-specs"><div><dt>التوفر</dt><dd>{product.availability || 'غير محدد'}</dd></div>{product.warranty ? <div><dt>الضمان</dt><dd>{product.warranty}</dd></div> : null}{Object.entries(product.specifications ?? {}).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></details>
              <div className="catalog-source-links">{product.sourceUrl ? <a href={product.sourceUrl} target="_blank" rel="noreferrer">مصدر المنتج</a> : <span>مصدر غير مكتمل</span>}{product.imageSourceUrl ? <a href={product.imageSourceUrl} target="_blank" rel="noreferrer">مصدر الصورة</a> : null}</div>
            </div>
          </article>
        ))}</div> : <div className="result-box">لا توجد نتائج مطابقة. غيّر عبارة البحث أو اختر كل الأقسام.</div>}
      </section>
      <section className="section-block"><h2>المنتجات المستوفية لشروط التوثيق ({verifiedFiltered.length})</h2>{verifiedFiltered.length ? <div className="cards-grid">{verifiedFiltered.map((p) => <ProductCard key={p.id} product={p} />)}</div> : <div className="result-box">لا توجد منتجات موثقة تطابق البحث والقسم الحالي.</div>}</section>
    </div>
  );
}


function VirtualKitchenPage() {
  const [width, setWidth] = useState(3.6);
  const [depth, setDepth] = useState(2.4);
  const [layout, setLayout] = useState<'I' | 'L' | 'U'>('L');
  const [selected, setSelected] = useState<string[]>(['ثلاجة', 'فرن', 'حوض', 'بوتاجاز']);
  const [placements, setPlacements] = useState<Record<string, string>>({
    'ثلاجة': 'main', 'فرن': 'main', 'حوض': 'side', 'بوتاجاز': 'main',
    'غسالة أطباق': 'side', 'غسالة ملابس': 'side', 'وحدة تخزين': 'main', 'ميكروويف': 'main',
  });
  const [notes, setNotes] = useState('');
  const items = [
    { name: 'ثلاجة', w: 0.8 }, { name: 'فرن', w: 0.6 }, { name: 'بوتاجاز', w: 0.6 },
    { name: 'حوض', w: 0.8 }, { name: 'غسالة أطباق', w: 0.6 }, { name: 'غسالة ملابس', w: 0.65 },
    { name: 'وحدة تخزين', w: 0.9 }, { name: 'ميكروويف', w: 0.55 },
  ];
  const wallIds = layout === 'I' ? ['main'] : layout === 'L' ? ['main', 'side'] : ['main', 'side', 'opposite'];
  const wallLabels: Record<string, string> = { main: 'الجدار الرئيسي', side: 'الجدار الجانبي', opposite: 'الجدار المقابل' };
  const wallLengths: Record<string, number> = { main: width, side: depth, opposite: width };
  const selectedItems = items.filter((item) => selected.includes(item.name));
  const assignedWall = (itemName: string) => wallIds.includes(placements[itemName]) ? placements[itemName] : 'main';
  const usedByWall = selectedItems.reduce<Record<string, number>>((totals, item) => {
    const wall = wallIds.includes(placements[item.name]) ? placements[item.name] : 'main';
    totals[wall] = (totals[wall] ?? 0) + item.w;
    return totals;
  }, {});
  const overCapacity = wallIds.filter((wall) => (usedByWall[wall] ?? 0) > wallLengths[wall]);
  const totalUsed = selectedItems.reduce((sum, item) => sum + item.w, 0);
  const summaryText = [
    'مخطط مطبخ مبدئي',
    `الأبعاد: ${width} × ${depth} م`,
    `الشكل: ${layout === 'I' ? 'خطي' : layout === 'L' ? 'حرف L' : 'حرف U'}`,
    ...wallIds.map((wall) => `${wallLabels[wall]}: ${selectedItems.filter((item) => assignedWall(item.name) === wall).map((item) => item.name).join('، ') || 'لا توجد عناصر'} — ${(usedByWall[wall] ?? 0).toFixed(2)} / ${wallLengths[wall].toFixed(2)} م`),
    `ملاحظات: ${notes}`,
  ].join('\n');

  return (
    <div className="container page-block">
      <div className="page-heading"><span className="eyebrow">مخطط تفاعلي أولي</span><h1>المطبخ الافتراضي</h1><p>حدد أبعاد المطبخ وشكله، ثم وزّع الأجهزة والوحدات على الجدران. يتحقق المخطط من مجموع عروض العناصر على كل جدار بصورة مستقلة.</p></div>
      <div className="kitchen-planner">
        <section className="kitchen-controls">
          <h2>الأبعاد والتوزيع</h2>
          <label>عرض الجدار الرئيسي بالمتر<input type="number" min="1" max="20" step="0.1" value={width} onChange={(e) => setWidth(Math.max(1, Number(e.target.value) || 1))} /></label>
          <label>طول الجدار الجانبي بالمتر<input type="number" min="1" max="20" step="0.1" value={depth} onChange={(e) => setDepth(Math.max(1, Number(e.target.value) || 1))} /></label>
          <label>شكل المطبخ<select value={layout} onChange={(e) => setLayout(e.target.value as 'I' | 'L' | 'U')}><option value="I">خطي</option><option value="L">حرف L</option><option value="U">حرف U</option></select></label>
          <h3>الأجهزة والوحدات</h3>
          <p>اختر العناصر وحدد الجدار الذي تريد وضع كل عنصر عليه.</p>
          {items.map((item) => (
            <div className="kitchen-option" key={item.name}>
              <label><input type="checkbox" checked={selected.includes(item.name)} onChange={(e) => setSelected((prev) => e.target.checked ? [...prev, item.name] : prev.filter((name) => name !== item.name))} />{item.name}<small>{item.w.toFixed(2)} م</small></label>
              {selected.includes(item.name) ? (
                <select aria-label={`جدار ${item.name}`} value={wallIds.includes(placements[item.name]) ? placements[item.name] : 'main'} onChange={(e) => setPlacements((prev) => ({ ...prev, [item.name]: e.target.value }))}>
                  {wallIds.map((wall) => <option key={wall} value={wall}>{wallLabels[wall]}</option>)}
                </select>
              ) : null}
            </div>
          ))}
        </section>
        <section className="kitchen-preview">
          <h2>معاينة التوزيع</h2>
          <div className={`kitchen-plan layout-${layout}`}>
            {wallIds.map((wall) => (
              <div className={`kitchen-run ${wall === 'side' ? 'side-run' : wall === 'opposite' ? 'third-run' : ''}`} key={wall}>
                <span>{wallLabels[wall]} · المستخدم {(usedByWall[wall] ?? 0).toFixed(2)} من {wallLengths[wall].toFixed(1)} م</span>
                {selectedItems.filter((item) => assignedWall(item.name) === wall).map((item) => <b key={item.name}>{item.name} · {item.w.toFixed(2)} م</b>)}
              </div>
            ))}
          </div>
          {overCapacity.length ? (
            <div className="result-box" role="alert">
              {overCapacity.map((wall) => <p key={wall}>{wallLabels[wall]}: مجموع العروض {(usedByWall[wall] ?? 0).toFixed(2)} م يتجاوز الطول المتاح {wallLengths[wall].toFixed(2)} م. انقل بعض العناصر أو عدّل الأبعاد.</p>)}
            </div>
          ) : <div className="result-box" role="status">توزيع العناصر المحددة يقع ضمن أطوال الجدران المدخلة حسابياً. ما زال يلزم التحقق من الفتحات والخدمات وممرات الحركة.</div>}
          <div className="kitchen-stats">
            <div><strong>{(width * depth).toFixed(1)} م²</strong><span>مساحة أرضية تقديرية</span></div>
            <div><strong>{selectedItems.length}</strong><span>عدد العناصر المختارة</span></div>
            <div><strong>{totalUsed.toFixed(2)} م</strong><span>إجمالي عروض العناصر</span></div>
          </div>
          <label className="kitchen-notes">ملاحظات إضافية<textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="النوافذ، الأعمدة، نقاط المياه والكهرباء، اتجاه فتح الأبواب..." /></label>
          <button type="button" className="secondary-button" onClick={() => navigator.clipboard.writeText(summaryText)}>نسخ ملخص المخطط</button>
          <p className="kitchen-note">هذا مخطط توزيع مبدئي ثنائي الأبعاد وليس رسماً هندسياً تنفيذياً أو نموذج 3D. يجب التحقق من الأبعاد الفعلية وفتحات الأبواب والتهوية والكهرباء والمياه والصرف مع فني مختص قبل التنفيذ.</p>
          <Link to="/support" className="primary-button">اطلب مساعدة في تخطيط مطبخك</Link>
        </section>
      </div>
    </div>
  );
}

function ArticlesPage() {
  const [term, setTerm] = useState('');
  const editorial = editorialArticles.map((item) => ({
    id: item.id, title: item.title, summary: item.summary, category: item.category,
    source: 'إعداد تحريري من الحازم سمارت — إرشاد عام', status: 'محتوى تحريري',
    readingMinutes: item.readingMinutes, sections: item.sections,
  }));
  const recorded = [
    ...news.filter((item) => item.published !== false).map((item) => ({
      id: item.id, title: item.title, summary: item.summary, category: item.category,
      source: item.source, status: item.verificationStatus, readingMinutes: 1, sections: [],
    })),
    ...tips.filter((item) => item.published !== false).map((item) => ({
      id: item.id, title: item.title, summary: item.body, category: item.category,
      source: item.source, status: item.verificationStatus, readingMinutes: 1, sections: [],
    })),
  ];
  const articles = [...editorial, ...recorded].filter((item) =>
    [item.title, item.summary, item.category, item.source].join(' ').toLocaleLowerCase().includes(term.trim().toLocaleLowerCase())
  );
  return (
    <div className="container page-block">
      <div className="page-heading"><span className="eyebrow">المعرفة قبل الشراء</span><h1>مكتبة مقالات الحازم</h1><p>أدلة عملية للشراء والتحقق والمقارنة وما بعد الشراء. نميز بوضوح بين المحتوى التحريري العام والمعلومات ذات المصدر والتحقق المسجل.</p></div>
      <div className="search-box"><input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="ابحث في الأدلة والمقالات..." aria-label="البحث في المقالات" /></div>
      <div className="article-library-grid">{articles.map((item) => <article className="article-card" key={item.id}>
        <div className="article-meta"><span>{item.category}</span><span>{item.readingMinutes} دقائق قراءة</span></div>
        <small>{item.status}</small><h2>{item.title}</h2><p>{item.summary}</p>
        {item.sections.length ? <details className="article-reader"><summary>اقرأ الدليل كاملاً</summary>{item.sections.map((section) => <section key={section.heading}><h3>{section.heading}</h3>{section.body ? <p>{section.body}</p> : null}{section.checklist ? <ul>{section.checklist.map((point) => <li key={point}>{point}</li>)}</ul> : null}</section>)}</details> : null}
        <footer>المصدر: {item.source || 'غير محدد'}</footer>
      </article>)}</div>
      {articles.length === 0 ? <div className="result-box" role="status">لا توجد مواد مطابقة لبحثك.</div> : null}
      <div className="result-box"><strong>تنبيه تحريري:</strong><p>الأدلة العامة لا تستبدل دليل التشغيل والتركيب الخاص برقم الموديل، ولا تمثل توصية فنية أو ضماناً من الشركة المصنعة. راجع المصدر الرسمي أو مختصاً عند مسائل السلامة والتركيب.</p></div>
    </div>
  );
}

function ACPage() {
  const airConditioners = catalogProducts.filter((product) => product.categoryId === 'ac');
  return (
    <div className="container page-block">
      <h1>التكييف</h1>
      <p>نعرض أجهزة التكييف التي اجتازت التحقق من الموديل والصورة والمصدر والمواصفات وحالة التوفر.</p>
      {airConditioners.length === 0 ? <div className="result-box" role="status">لا توجد أجهزة تكييف مستوفية لشروط التوثيق حالياً. لا نعرض أجهزة أو أسعاراً غير متحققة على أنها مؤكدة. <Link to="/support">اطلب استشارة أو تحققاً من التوفر.</Link></div> : null}
      <div className="cards-grid">
        {airConditioners.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}

function AdminPage() {
  const audit = verificationService.getDataQualitySummary();
  const summary = audit.summary;

  return (
    <div className="container page-block">
      <h1>معاينة جودة بيانات الكتالوج</h1>
      <div className="result-box" role="note">
        <strong>تنبيه أمان:</strong>
        <p>هذه المعاينة تقرأ بيانات محلية أولية فقط. لا توجد هنا مصادقة أو صلاحيات إدارة أو اتصال بقاعدة بيانات إنتاجية؛ لذلك لا تُدخل بيانات حساسة ولا تعتبر هذه الصفحة لوحة إدارة محمية.</p>
      </div>
      <div className="cards-grid">
        <div className="feature-card"><strong>إجمالي المنتجات المنشورة</strong><p>{summary.publishedProducts}</p></div>
        <div className="feature-card"><strong>موديلات تحتاج استكمالاً</strong><p>{summary.missingModels}</p></div>
        <div className="feature-card"><strong>حالة توفر تحتاج تأكيداً</strong><p>{summary.missingAvailability}</p></div>
        <div className="feature-card"><strong>صور غير متوفرة</strong><p>{summary.missingImages}</p></div>
        <div className="feature-card"><strong>مصادر غير متوفرة</strong><p>{summary.missingSources}</p></div>
        <div className="feature-card"><strong>مواصفات غير مكتملة</strong><p>{summary.missingSpecs}</p></div>
        <div className="feature-card"><strong>ضمان غير متوفر</strong><p>{summary.missingWarranty}</p></div>
        <div className="feature-card"><strong>أسعار غير مسجلة</strong><p>{summary.missingPrices}</p></div>
        <div className="feature-card"><strong>أسعار قديمة</strong><p>{summary.stalePrices}</p></div>
        <div className="feature-card"><strong>أسعار غير موثقة بالكامل</strong><p>{summary.unverifiedPrices}</p></div>
      </div>
      <section className="section-block">
        <h2>قائمة العمل حسب المنتج ({audit.products.length})</h2>
        <p>كل صف يعرض الفجوات المسجلة للمنتج حتى يمكن إغلاقها واحدة تلو الأخرى. ظهور المنتج هنا لا يعني اعتماده، ولا تُرفع حالة التوثيق تلقائياً.</p>
        <div className="monitoring-table-wrap">
          <table className="monitoring-table">
            <thead>
              <tr><th>معرّف المنتج</th><th>المنتج / الموديل</th><th>حالة التوثيق</th><th>حالة السعر</th><th>الفجوات المطلوب إغلاقها</th><th>المصادر</th></tr>
            </thead>
            <tbody>
              {audit.products.map((product) => (
                <tr key={product.id}>
                  <td dir="ltr">{product.id}</td>
                  <td><strong>{product.name}</strong><small dir="ltr">{product.model}</small></td>
                  <td>{product.verificationStatus}</td>
                  <td>{product.priceState}{product.latestPriceDate ? <small>{product.latestPriceDate}</small> : null}</td>
                  <td>{product.issues.length ? product.issues.map((issue) => <small key={issue}>• {issue}<br /></small>) : 'لا توجد فجوات مسجلة في الفحص الآلي؛ يلزم استمرار المراجعة المصدرية.'}</td>
                  <td>{product.sourceUrl ? <a href={product.sourceUrl} target="_blank" rel="noreferrer">مصدر المنتج</a> : 'مصدر غير مسجل'}{product.latestPriceSourceUrl ? <><br /><a href={product.latestPriceSourceUrl} target="_blank" rel="noreferrer">مصدر السعر</a></> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function OffersPage() {
  return (
    <div className="container page-block">
      <h1>العروض</h1>
      <p>هذه عروض مسجلة في بيانات المنصة الأولية وليست تأكيداً على استمرارها أو توفرها حالياً. يرجى التحقق من خدمة العملاء.</p>
      <div className="cards-grid">
        {offers.map((offer) => (
          <article key={offer.id} className="offer-card">
            <h2>{offer.title}</h2>
            <p>{offer.description}</p>
            <small>الحالة المسجلة: {offer.status} — السريان غير مؤكد</small>
          </article>
        ))}
      </div>
    </div>
  );
}

function AcademyPage() {
  const lessons = [
    { id: 'need', title: 'ابدأ بتحديد الاحتياج', level: 'أساسيات', summary: 'حوّل رغبتك في الشراء إلى مواصفات قابلة للمقارنة.', points: ['حدد الاستخدام الأساسي وعدد المستخدمين.', 'قِس المكان وتحقق من الأبعاد ومسارات الحركة.', 'ضع ميزانية تشمل التركيب والتشغيل والصيانة.', 'اكتب الخصائص الضرورية وافصلها عن الخصائص الإضافية.'] },
    { id: 'model', title: 'افهم رقم الموديل والنسخة', level: 'أساسيات', summary: 'تعلم لماذا لا يكفي تشابه الاسم التجاري لمطابقة جهازين.', points: ['اقرأ رقم الموديل كاملاً بما في ذلك اللاحقة.', 'طابق النسخة الإقليمية والسوق المستهدف.', 'راجع لوحة بيانات الجهاز ورقم المنتج عند الشراء.', 'لا تنقل مواصفات نسخة أجنبية إلى نسخة محلية دون دليل.'] },
    { id: 'energy', title: 'اقرأ بطاقة الطاقة والتشغيل', level: 'تقييم', summary: 'افهم بيانات الاستهلاك وفق البطاقة الرسمية الخاصة بالموديل.', points: ['تحقق من معيار القياس والفترة التي يغطيها.', 'قارن أجهزة من الفئة والسعة نفسيهما.', 'احسب تكلفة التشغيل وفق تعريفة الكهرباء واستخدامك الفعلي.', 'لا تعتمد على وصف تسويقي مثل موفر للطاقة دون أرقام موثقة.'] },
    { id: 'compare', title: 'قارن دون الانخداع بالمواصفات', level: 'تقييم', summary: 'وازن بين السعر والملاءمة والخدمة والضمان وما لا نعرفه.', points: ['قارن السعر بتاريخ ومصدر واضحين.', 'افصل بين الضمان المحلي وضمان الأسواق الأخرى.', 'اسأل عن توافر قطع الغيار ومراكز الخدمة.', 'سجل المعلومات الناقصة ولا تعتبرها صفراً أو ميزة.'] },
    { id: 'source', title: 'تحقق من البائع والمصدر', level: 'ثقة', summary: 'ميّز بين صفحة الشركة ومصدر البيع المباشر.', points: ['افتح رابط المنتج وتأكد من أنه للموديل نفسه.', 'تحقق من هوية البائع وسياسة الاستبدال والاسترجاع.', 'اطلب عرض سعر مكتوباً يوضح الضرائب والتركيب.', 'احتفظ بالفاتورة والضمان ورقم الموديل.'] },
    { id: 'after', title: 'ما بعد الشراء', level: 'ثقة', summary: 'جهّز مستنداتك وتابع التركيب والتشغيل والصيانة.', points: ['راجع الجهاز عند الاستلام وسجل أي تلف ظاهر.', 'طابق بيانات الفاتورة مع لوحة الجهاز.', 'احتفظ بإثبات التركيب والضمان.', 'سجل الملاحظات والتجربة الفعلية بعد الاستخدام.'] },
  ];
  const [query, setQuery] = useState('');
  const [done, setDone] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('alhazem-academy-progress');
      const parsed: unknown = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.filter((value): value is string => typeof value === 'string') : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem('alhazem-academy-progress', JSON.stringify(done));
    } catch {
      // Progress remains usable for this session if browser storage is unavailable.
    }
  }, [done]);
  const visible = lessons.filter((lesson) => [lesson.title, lesson.summary, lesson.level, ...lesson.points].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="container page-block">
      <div className="page-heading"><span className="eyebrow">تعلم قبل أن تقرر</span><h1>أكاديمية الحازم</h1><p>مسارات تعليمية عملية تساعدك على تحديد احتياجك وقراءة مواصفات الأجهزة والتحقق من المصادر واتخاذ قرار واعٍ. المحتوى التمهيدي لا يحل محل دليل الموديل أو تعليمات الشركة المصنعة.</p></div>
      <div className="academy-tools"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث في الدروس..." aria-label="بحث في دروس الأكاديمية"/><div className="academy-progress"><strong>{done.length} / {lessons.length}</strong><span>دروس marked مكتملة</span><button type="button" className="secondary-button small" onClick={() => setDone([])}>إعادة ضبط التقدم</button></div></div>
      <div className="academy-path-grid">{visible.map((lesson, index) => <article className="academy-lesson" key={lesson.id}><div className="academy-lesson-meta"><span>الدرس {lessons.findIndex((x) => x.id === lesson.id) + 1}</span><span>{lesson.level}</span></div><h2>{lesson.title}</h2><p>{lesson.summary}</p><details><summary>ابدأ الدرس</summary><ul>{lesson.points.map((point) => <li key={point}>{point}</li>)}</ul></details><label className="academy-completion"><input type="checkbox" checked={done.includes(lesson.id)} onChange={(e) => setDone((prev) => e.target.checked ? [...prev, lesson.id] : prev.filter((x) => x !== lesson.id))}/>أكملت هذا الدرس</label></article>)}</div>
      <section className="section-block"><h2>مواد الأكاديمية المسجلة</h2><div className="cards-grid">{academyItems.map((item) => <article key={item.id} className="feature-card"><h3>{item.title}</h3><p>{item.summary}</p><small>مادة أولية تحتاج استكمالاً ومراجعة تحريرية ومصدرية</small></article>)}</div></section>
      <div className="result-box"><strong>قاعدة الأكاديمية:</strong><p>لا تعتمد على نصيحة عامة وحدها في قرار فني أو سلامة تركيب. ارجع إلى دليل الموديل وتعليمات المصنع وفني مؤهل.</p></div>
    </div>
  );
}

function TransparencyPage() {
  return (
    <div className="container page-block">
      <h1>مركز الشفافية</h1>
      <p>نعرض حالة التوثيق ومصادر البيانات المتاحة، ولا نعتبر بيانات العرض المحلية بديلاً عن التحقق المستقل.</p>
      <div className="cards-grid">
        <article className="feature-card">
          <strong>مصادر المنتجات</strong>
          <p>تظهر صفحة كل منتج المصدر وحالة التحقق المسجلة له.</p>
        </article>
        <article className="feature-card">
          <strong>الأسعار</strong>
          <p>كل سعر يظهر بعبارة «تقريباً» بجوار المبلغ حتى عند التحقق من صفحة البائع؛ تاريخ التحقق يوضح وقت الرصد فقط ولا يضمن السعر النهائي. السعر الحديث غير المؤكد يظل موسوماً «السعر التقريبي»، والسعر القديم أو التاريخي لا يُعرض كسعر حالي. تأكد من السعر النهائي لدى البائع قبل الشراء.</p>
        </article>
        <article className="feature-card">
          <strong>سجل الأحداث</strong>
          <p>السجل التالي بيانات أولية محلية وليس سجل تدقيق إنتاجياً متصلاً بقاعدة بيانات.</p>
        </article>
      </div>
      <div className="section-block">
        <h2>سجل الأحداث المحلي</h2>
        <div className="cards-grid">
          {auditLog.map((entry) => (
            <article key={entry.id} className="news-card">
              <strong>{entry.event}</strong>
              <p>{entry.action} — {entry.user}</p>
              <small>{entry.timestamp}</small>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function SupportPage() {
  return (
    <div className="container page-block">
      <h1>خدمة العملاء</h1>
      <p>للاستفسار عن المنتجات أو طلب المساعدة قبل الشراء، تواصل مباشرة مع الحازم جروب.</p>
      <div className="feature-grid">
        <article className="feature-card">
          <strong>الهاتف</strong>
          <p dir="ltr">{siteSettings.phonePrimary}</p>
          <a className="primary-button small" href={`tel:${siteSettings.phonePrimary}`}>اتصل الآن</a>
        </article>
        <article className="feature-card">
          <strong>واتساب</strong>
          <p dir="ltr">{siteSettings.phoneWhatsApp}</p>
          <a className="primary-button small" href={siteSettings.socialLinks.whatsapp} target="_blank" rel="noreferrer">تواصل عبر واتساب</a>
        </article>
        <article className="feature-card">
          <strong>العنوان</strong>
          <p>{siteSettings.address}</p>
        </article>
      </div>
    </div>
  );
}

function SuppliersPage() {
  return (
    <div className="container page-block">
      <h1>الموردون</h1>
      <p>بيانات الموردين المعروضة هنا أولية ومحلية، ولا تعني اعتماد المورد أو إتاحة التعامل معه قبل مراجعة الإدارة.</p>
      <div className="cards-grid">
        {suppliers.map((supplier) => (
          <article key={supplier.id} className="feature-card">
            <h2>{supplier.name}</h2>
            <p>الفئة: {supplier.category}</p>
            <p>الحالة المسجلة: {supplier.status}</p>
            <small>{supplier.verified ? 'يتضمن السجل علامة تحقق أولية' : 'لم يتم توثيقه'}</small>
          </article>
        ))}
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="container page-block">
      <h1>404 — صفحة غير موجودة</h1>
      <Link to="/" className="primary-button">العودة للصفحة الرئيسية</Link>
    </div>
  );
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/need-assessment" element={<NeedAssessmentPage />} />
        <Route path="/smart-search" element={<SmartSearchPage />} />
        <Route path="/product/:slug" element={<ProductDetailPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/smart-advisor" element={<SmartAdvisorPage />} />
        <Route path="/brands" element={<BrandsPage />} />
        <Route path="/companies" element={<CompaniesDirectoryPage />} />
        <Route path="/brand/:slug" element={<BrandDetailPage />} />
        <Route path="/catalog-center" element={<CatalogCenterPage />} />
        <Route path="/ac" element={<ACPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/academy" element={<AcademyPage />} />
        <Route path="/virtual-kitchen" element={<VirtualKitchenPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/transparency" element={<TransparencyPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/suppliers" element={<SuppliersPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
