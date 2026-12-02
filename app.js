/* ستايل هاوس — نموذج متجر ملابس تجريبي */
const CFG = {
  wa: '201098277229',
  brand: { ar: 'ستايل هاوس', en: 'Style House' },
  branches: [
    { ar: 'فرع وسط البلد', en: 'Downtown branch', aAr: '12 شارع الجمهورية، القاهرة', aEn: '12 El-Gomhoreya St, Cairo', h: { ar: 'يوميًا 10ص - 11م', en: 'Daily 10am - 11pm' }, tel: '01000000001' },
    { ar: 'فرع المعادي', en: 'Maadi branch', aAr: '5 شارع 9، المعادي', aEn: '5 Street 9, Maadi', h: { ar: 'يوميًا 10ص - 12م', en: 'Daily 10am - 12am' }, tel: '01000000002' },
    { ar: 'فرع الإسكندرية', en: 'Alexandria branch', aAr: '30 شارع فؤاد، سموحة', aEn: '30 Fouad St, Smouha', h: { ar: 'يوميًا 11ص - 11م', en: 'Daily 11am - 11pm' }, tel: '01000000003' }
  ]
};

const CATS = [
  { id: 'shirts', ar: 'قمصان', en: 'Shirts', img: 'img/shirt1.jpg' },
  { id: 'pants', ar: 'بناطيل', en: 'Pants', img: 'img/pants1.jpg' },
  { id: 'jackets', ar: 'جواكيت', en: 'Jackets', img: 'img/jacket1.jpg' },
  { id: 'shoes', ar: 'أحذية', en: 'Shoes', img: 'img/shoes1.jpg' },
  { id: 'acc', ar: 'إكسسوارات', en: 'Accessories', img: 'img/acc3.jpg' }
];

const C = {
  white: { ar: 'أبيض', en: 'White', hex: '#f2efe9' },
  black: { ar: 'أسود', en: 'Black', hex: '#1c1a17' },
  beige: { ar: 'بيج', en: 'Beige', hex: '#d8c7a8' },
  blue: { ar: 'أزرق', en: 'Blue', hex: '#33507a' },
  lblue: { ar: 'أزرق فاتح', en: 'Light blue', hex: '#9db8d2' },
  green: { ar: 'أخضر', en: 'Green', hex: '#4d5c3f' },
  brown: { ar: 'بني', en: 'Brown', hex: '#7a5236' },
  gray: { ar: 'رمادي', en: 'Gray', hex: '#8f8d88' },
  red: { ar: 'أحمر', en: 'Red', hex: '#a03a2c' },
  camel: { ar: 'كاميل', en: 'Camel', hex: '#b98a5e' }
};

const CLO = ['S', 'M', 'L', 'XL', '2XL', '3XL'];
const SHO = ['39', '40', '41', '42', '43', '44', '45'];
const ONE = ['ONE'];

const P = [
  // قمصان
  { id: 's1', cat: 'shirts', img: 'img/shirt1.jpg', ar: 'قميص كاروهات كلاسيك', en: 'Classic Check Shirt', price: 650, old: 800, tag: 'sale', sizes: CLO, colors: [C.red, C.beige, C.white], dAr: 'قميص كاروهات بقصّة مريحة، قطن 100% ينفع للشغل والخروج.', dEn: 'Relaxed-fit check shirt in 100% cotton, works for office and weekends.' },
  { id: 's2', cat: 'shirts', img: 'img/shirt2.jpg', ar: 'قميص أزرق فاتح أوكسفورد', en: 'Light Blue Oxford Shirt', price: 720, tag: 'new', sizes: CLO, colors: [C.lblue, C.white, C.gray], dAr: 'أوكسفورد ناعم بياقة مظبوطة، أساسي في أي دولاب.', dEn: 'Soft oxford with a neat collar, a wardrobe staple.' },
  { id: 's3', cat: 'shirts', img: 'img/shirt3.jpg', ar: 'قميص كتان أبيض', en: 'White Linen Shirt', price: 780, sizes: CLO, colors: [C.white, C.beige], dAr: 'كتان خفيف يتهوّى، مثالي للصيف والسفر.', dEn: 'Airy lightweight linen, perfect for summer and travel.' },
  { id: 's4', cat: 'shirts', img: 'img/shirt4.jpg', ar: 'قميص أبيض بأكمام طويلة', en: 'White Long-Sleeve Shirt', price: 690, sizes: CLO, colors: [C.white, C.lblue], dAr: 'أبيض نضيف بخامة بتتحمل الغسيل المتكرر.', dEn: 'Crisp white in a fabric that handles frequent washing.' },
  // بناطيل
  { id: 'p1', cat: 'pants', img: 'img/pants1.jpg', ar: 'جينز أزرق مستقيم', en: 'Straight Blue Jeans', price: 950, tag: 'new', sizes: CLO, colors: [C.blue, C.black], dAr: 'جينز مستقبل بقصّة مستقيمة، خامة تقيلة بتعيش.', dEn: 'Straight-cut denim in a durable heavy fabric.' },
  { id: 'p2', cat: 'pants', img: 'img/pants2.jpg', ar: 'بنطلون بيج قصّة واسعة', en: 'Beige Wide-Leg Pants', price: 850, sizes: CLO, colors: [C.beige, C.camel], dAr: 'قصّة واسعة مريحة بخصر مظبوط، شيك وعملي.', dEn: 'Relaxed wide-leg cut with a neat waist, smart and easy.' },
  { id: 'p3', cat: 'pants', img: 'img/pants3.jpg', ar: 'بنطلون رسمي بني', en: 'Brown Dress Trousers', price: 900, old: 1100, tag: 'sale', sizes: CLO, colors: [C.brown, C.black, C.gray], dAr: 'بنطلون رسمي بكسر مظبوط، للشغل والمناسبات.', dEn: 'Sharp dress trousers with a clean crease, for work and occasions.' },
  { id: 'p4', cat: 'pants', img: 'img/pants4.jpg', ar: 'شينو فاتح يومي', en: 'Everyday Light Chinos', price: 800, sizes: CLO, colors: [C.beige, C.green, C.gray], dAr: 'شينو خفيف لليوم كله، بينضاف بسهولة.', dEn: 'Light all-day chinos, easy to style.' },
  // جواكيت
  { id: 'j1', cat: 'jackets', img: 'img/jacket1.jpg', ar: 'بالطو رمادي طويل', en: 'Long Gray Coat', price: 2400, tag: 'new', sizes: CLO, colors: [C.gray, C.black, C.camel], dAr: 'بالطو طويل بقصّة كلاسيك، تدفئة وشياكة مع بعض.', dEn: 'Long classic-cut coat, warm and sharp at once.' },
  { id: 'j2', cat: 'jackets', img: 'img/jacket2.jpg', ar: 'جاكيت بومبر أخضر', en: 'Green Bomber Jacket', price: 1600, sizes: CLO, colors: [C.green, C.black], dAr: 'بومبر خفيف ينفع بين الفصول، جوّه مبطن.', dEn: 'Light bomber for between seasons, softly lined.' },
  { id: 'j3', cat: 'jackets', img: 'img/jacket3.jpg', ar: 'جاكيت شتوي أزرق منتفخ', en: 'Blue Puffer Jacket', price: 1900, old: 2300, tag: 'sale', sizes: CLO, colors: [C.blue, C.black], dAr: 'منتفخ دافي للبرد التقيل، بياقة واقفة.', dEn: 'Warm puffer for real cold, with a stand collar.' },
  { id: 'j4', cat: 'jackets', img: 'img/jacket4.jpg', ar: 'هودي أسود بسوستة', en: 'Black Zip Hoodie', price: 1100, sizes: CLO, colors: [C.black, C.gray], dAr: 'هودي بسوستة بخامة تقيلة، قطعة يومية أساسية.', dEn: 'Heavyweight zip hoodie, a daily essential.' },
  // أحذية
  { id: 'h1', cat: 'shoes', img: 'img/shoes1.jpg', ar: 'حذاء أوكسفورد بني', en: 'Brown Oxford Shoes', price: 1450, tag: 'new', sizes: SHO, colors: [C.brown, C.black], dAr: 'أوكسفورد جلد كلاسيك للشغل والفرح.', dEn: 'Classic leather oxfords for work and weddings.' },
  { id: 'h2', cat: 'shoes', img: 'img/shoes2.jpg', ar: 'لوفر بني بدون رباط', en: 'Brown Slip-On Loafers', price: 1250, sizes: SHO, colors: [C.brown, C.camel], dAr: 'لوفر سهل اللبس، نعل مريح للمشي الكتير.', dEn: 'Easy slip-on loafers with a comfy sole for long walks.' },
  { id: 'h3', cat: 'shoes', img: 'img/shoes3.jpg', ar: 'حذاء جلد بني كلاسيك', en: 'Classic Brown Leather Shoes', price: 1350, sizes: SHO, colors: [C.brown], dAr: 'جلد طبيعي بملمس ناعم، شكل رسمي هادي.', dEn: 'Soft natural leather with a calm formal look.' },
  { id: 'h4', cat: 'shoes', img: 'img/shoes4.jpg', ar: 'سنيكرز أبيض جلد', en: 'White Leather Sneakers', price: 1150, old: 1400, tag: 'sale', sizes: SHO, colors: [C.white], dAr: 'سنيكرز أبيض نضيف يلبس على أي حاجة.', dEn: 'Clean white sneakers that go with everything.' },
  // إكسسوارات
  { id: 'a1', cat: 'acc', img: 'img/acc1.jpg', ar: 'محفظة جلد بني', en: 'Brown Leather Wallet', price: 420, sizes: ONE, colors: [C.brown, C.black], dAr: 'محفظة جلد بجيوب كتير وخياطة مظبوطة.', dEn: 'Leather wallet with plenty of pockets and neat stitching.' },
  { id: 'a2', cat: 'acc', img: 'img/acc2.jpg', ar: 'نظارة شمس سوداء', en: 'Black Sunglasses', price: 550, tag: 'new', sizes: ONE, colors: [C.black], dAr: 'نظارة شمس بعدسات UV400 وشكل يناسب أغلب الوجوه.', dEn: 'Sunglasses with UV400 lenses in a shape that suits most faces.' },
  { id: 'a3', cat: 'acc', img: 'img/acc3.jpg', ar: 'شنطة جلد يومية', en: 'Everyday Leather Bag', price: 1350, sizes: ONE, colors: [C.brown, C.black], dAr: 'شنطة جلد واسعة تاخد اللابتوب والشغل.', dEn: 'Roomy leather bag that fits a laptop and daily gear.' },
  { id: 'a4', cat: 'acc', img: 'img/acc4.jpg', ar: 'شال حرير منقوش', en: 'Patterned Silk Scarf', price: 480, old: 600, tag: 'sale', sizes: ONE, colors: [C.blue, C.camel], dAr: 'شال حرير بنقشة هندسية، يظبط أي لوك.', dEn: 'Silk scarf with a geometric print, finishes any look.' }
];

const HERO = ['img/hero1.jpg', 'img/hero2.jpg', 'img/hero3.jpg'];

const T = {
  ar: {
    shop: 'المتجر', cats: 'الأقسام', contact: 'تواصل معنا', season: 'مجموعة الموسم الجديد',
    heroH: 'لبس أنيق بسعر يرضيك', heroP: 'قمصان، بناطيل، جواكيت وأحذية بخامات مريحة وتفصيل مظبوط. اختار المقاس واللون واطلب على واتساب في دقيقة.',
    shopNow: 'تسوّق دلوقتي', browse: 'تصفح الأقسام', p1: 'توصيل لكل المحافظات', p2: 'استبدال خلال 14 يوم', p3: 'الدفع عند الاستلام',
    catsH: 'تسوّق حسب القسم', allH: 'كل المنتجات', search: 'ابحث عن منتج', filter: 'تصفية', empty: 'مفيش منتجات بالشكل ده. جرّب تغيّر التصفية.',
    b1h: 'خامات مختارة', b1p: 'قطن وكتان وجينز بجودة بتعيش.', b2h: 'مقاسات متنوعة', b2p: 'من S لحد 3XL، وأحذية من 39 لحد 45.', b3h: 'طلب سهل', b3p: 'من غير حساب ولا تسجيل. بتبعت الطلب على واتساب.',
    contactH: 'تواصل معنا', ctaH: 'عايز تسأل عن مقاس أو لون؟', ctaP: 'كلمنا على واتساب ونرد عليك بسرعة.', wa: 'كلمنا على واتساب',
    demo: 'نموذج تجريبي: الأسماء والأسعار والصور أمثلة لعرض الفكرة فقط.',
    color: 'اللون', size: 'المقاس', pick: 'اختار المقاس', add: 'أضف للسلة', sort: 'الترتيب', sNew: 'الأحدث', sLo: 'السعر: الأقل', sHi: 'السعر: الأعلى',
    maxp: 'أعلى سعر', reset: 'مسح', show: 'عرض النتايج', cart: 'سلتك', yname: 'اسمك', addr: 'العنوان أو المنطقة (اختياري)', total: 'الإجمالي',
    send: 'متابعة لإتمام الطلب', note: 'هتدخل بياناتك وطريقة الدفع في الخطوة الجاية.',
    all: 'الكل', egp: 'ج.م', oneSize: 'مقاس واحد', items: n => n + ' منتج', pieces: n => n + ' قطعة',
    added: 'اتضاف للسلة', removed: 'اتشال من السلة', cartEmpty: 'السلة فاضية لسه. اختار اللي يعجبك.',
    needName: 'اكتب اسمك الأول عشان نجهّز الطلب', needSize: 'اختار المقاس الأول',
    newTag: 'جديد', saleTag: 'خصم', guide: 'دليل المقاسات', chest: 'الصدر (سم)', waist: 'الوسط (سم)', sizeCol: 'المقاس',
    from: 'ابتداءً من', tel: 'اتصل', hours: 'المواعيد',
    orderH: 'طلب جديد من', orderTotal: 'الإجمالي', orderAddr: 'العنوان', orderNote: '(نموذج تجريبي)',
    sizeWord: 'مقاس', colorWord: 'لون', countWord: 'عدد', close: 'إغلاق',
    ck1:'بياناتك', ck2:'الدفع', ck3:'المراجعة', ckT:'إتمام الطلب', back:'رجوع', next:'التالي', fname:'الاسم بالكامل', fphone:'رقم الموبايل', faddr:'العنوان بالتفصيل',
    eName:'اكتب اسمك', ePhone:'اكتب رقم موبايل صحيح (11 رقم)', eAddr:'اكتب العنوان بالتفصيل', ePay:'ارفع صورة التحويل الأول',
    payH:'طريقة الدفع', cod:'الدفع عند الاستلام', codD:'تدفع كاش للمندوب وقت الاستلام.', insta:'إنستاباي', instaD:'حوّل المبلغ وارفع صورة التحويل.', wal:'محفظة إلكترونية (كاش)', walD:'حوّل على المحفظة وارفع صورة التحويل.',
    sendTo:'حوّل المبلغ على الرقم', upl:'ارفع صورة التحويل', uplD:'اضغط لاختيار صورة (حتى 5MB)', change:'تغيير الصورة',
    revH:'راجع طلبك', demoOrder:'نموذج تجريبي: الطلب بيتبعت على واتساب، ومفيش دفع إلكتروني.', demoPay:'نموذج تجريبي: مفيش عملية دفع حقيقية بتتم في الموقع.', confirm:'ابعت الطلب على واتساب', shareImg:'ابعت الطلب مع صورة التحويل',
    proofNote:'رابط صورة التحويل هيتبعت مع الطلب على واتساب، والمحل يفتحه ويتأكد.', proofManual:'تعذر رفع الصورة دلوقتي. ممكن تكمل، وارفق صورة التحويل بنفسك في محادثة واتساب بعد فتحها.', uploading:'جاري رفع الصورة...', upOk:'اترفعت', retry:'حاول تاني', waitUp:'استنى لحد ما الصورة تخلص رفع',
    shareNote:'أو جرّب زر المشاركة: بيبعت الصورة والرسالة مع بعض، وإنت بتختار محادثة المحل.',
    doneH:'تم تجهيز طلبك', doneP:'واتساب اتفتح برسالة الطلب. اضغط إرسال هناك لتأكيده.', doneProof:'متنساش ترفق صورة التحويل في المحادثة (الرفع التلقائي فشل).', done:'تمام', payL:'الدفع', phoneL:'الموبايل', nameL:'الاسم', addrL:'العنوان', proofL:'صورة التحويل'
  },
  en: {
    shop: 'Shop', cats: 'Categories', contact: 'Contact', season: 'New season collection',
    heroH: 'Sharp looks, fair prices', heroP: 'Shirts, pants, jackets and shoes in comfortable fabrics and clean cuts. Pick your size and color, order on WhatsApp in a minute.',
    shopNow: 'Shop now', browse: 'Browse categories', p1: 'Nationwide delivery', p2: '14-day exchange', p3: 'Cash on delivery',
    catsH: 'Shop by category', allH: 'All products', search: 'Search products', filter: 'Filters', empty: 'Nothing matches. Try changing the filters.',
    b1h: 'Picked fabrics', b1p: 'Cotton, linen and denim built to last.', b2h: 'Wide sizes', b2p: 'S to 3XL, and shoes 39 to 45.', b3h: 'Easy ordering', b3p: 'No account, no sign-up. You send the order on WhatsApp.',
    contactH: 'Contact us', ctaH: 'Questions about size or color?', ctaP: 'Message us on WhatsApp and we reply fast.', wa: 'Chat on WhatsApp',
    demo: 'Demo site: names, prices and photos are placeholders only.',
    color: 'Color', size: 'Size', pick: 'Pick a size', add: 'Add to cart', sort: 'Sort', sNew: 'Newest', sLo: 'Price: low to high', sHi: 'Price: high to low',
    maxp: 'Max price', reset: 'Reset', show: 'Show results', cart: 'Your cart', yname: 'Your name', addr: 'Address or area (optional)', total: 'Total',
    send: 'Continue to checkout', note: 'You will enter your details and payment method next.',
    all: 'All', egp: 'EGP', oneSize: 'One size', items: n => n + ' items', pieces: n => n + ' pcs',
    added: 'Added to cart', removed: 'Removed from cart', cartEmpty: 'Your cart is still empty. Pick what you like.',
    needName: 'Add your name first so we can prepare the order', needSize: 'Pick a size first',
    newTag: 'New', saleTag: 'Sale', guide: 'Size guide', chest: 'Chest (cm)', waist: 'Waist (cm)', sizeCol: 'Size',
    from: 'From', tel: 'Call', hours: 'Hours',
    orderH: 'New order from', orderTotal: 'Total', orderAddr: 'Address', orderNote: '(demo site)',
    sizeWord: 'Size', colorWord: 'Color', countWord: 'Qty', close: 'Close',
    ck1:'Details', ck2:'Payment', ck3:'Review', ckT:'Checkout', back:'Back', next:'Next', fname:'Full name', fphone:'Mobile number', faddr:'Full address',
    eName:'Enter your name', ePhone:'Enter a valid mobile number (11 digits)', eAddr:'Enter your full address', ePay:'Upload the transfer screenshot first',
    payH:'Payment method', cod:'Cash on delivery', codD:'Pay cash to the courier on delivery.', insta:'InstaPay', instaD:'Send the amount and upload the screenshot.', wal:'E-wallet (cash)', walD:'Send to the wallet and upload the screenshot.',
    sendTo:'Send the amount to', upl:'Upload transfer screenshot', uplD:'Tap to choose an image (up to 5MB)', change:'Change image',
    revH:'Review your order', demoOrder:'Demo only: the order is sent on WhatsApp, no online payment.', demoPay:'Demo only: no real payment is processed on this site.', confirm:'Send order on WhatsApp', shareImg:'Send order with transfer screenshot',
    proofNote:'The transfer screenshot link is sent with the order on WhatsApp, and the shop opens it to confirm.', proofManual:'The image could not be uploaded right now. You can continue, then attach the screenshot yourself in the WhatsApp chat.', uploading:'Uploading...', upOk:'Uploaded', retry:'Try again', waitUp:'Wait until the image finishes uploading',
    shareNote:'Or try the share button: it sends the image and message together, and you pick the shop chat.',
    doneH:'Your order is ready', doneP:'WhatsApp opened with your order message. Press send there to confirm it.', doneProof:'Remember to attach the transfer screenshot in the chat (automatic upload failed).', done:'Done', payL:'Payment', phoneL:'Phone', nameL:'Name', addrL:'Address', proofL:'Transfer screenshot'
  }
};

let lang = localStorage.getItem('sh_lang') || 'ar';
const $ = s => document.querySelector(s);
const t = k => T[lang][k];
const fmt = n => n.toLocaleString('en-US') + ' ' + t('egp');
let wish = JSON.parse(localStorage.getItem('sh_wish') || '[]');
let cart = JSON.parse(localStorage.getItem('sh_cart') || '[]');
let cur = { cat: 'all', q: '', size: null, color: null, maxp: 2500, sort: 'new' };
let modalP = null, selSize = null, selColor = null, qty = 1;

/* ---------- i18n ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'ستايل هاوس | ملابس رجالي وحريمي' : 'Style House | Clothing store demo';
  $('#lang').textContent = lang === 'ar' ? 'EN' : 'عربي';
  $('#brand').textContent = CFG.brand[lang];
  $('#fbrand').textContent = CFG.brand[lang];
  document.querySelectorAll('[data-i]').forEach(el => { const k = el.dataset.i; if (T[lang][k]) el.textContent = T[lang][k]; });
  document.querySelectorAll('[data-ph]').forEach(el => { const k = el.dataset.ph; if (T[lang][k]) el.placeholder = T[lang][k]; });
  $('#pmx').setAttribute('aria-label', t('close'));
  renderCats(); renderChips(); renderGrid(); renderBranches(); buildFilterUI(); renderCart();
}

/* ---------- render: hero, cats, chips ---------- */
function renderHero() {
  $('#heroArt').innerHTML = HERO.map((src, i) => `<div class="tile t${i + 1}"><img src="${src}" alt="" loading="${i ? 'lazy' : 'eager'}"></div>`).join('');
}
function renderCats() {
  $('#catGrid').innerHTML = CATS.map(c => {
    const n = P.filter(p => p.cat === c.id).length;
    return `<a class="cat" href="#shop" data-cat="${c.id}"><img src="${c.img}" alt="${c[lang]}" loading="lazy"><span><b>${c[lang]}</b><small>${t('pieces')(n)}</small></span></a>`;
  }).join('');
  $('#catGrid').querySelectorAll('.cat').forEach(a => a.addEventListener('click', () => { cur.cat = a.dataset.cat; renderChips(); renderGrid(); }));
}
function renderChips() {
  const all = [{ id: 'all', ar: t('all'), en: t('all') }].concat(CATS);
  $('#chips').innerHTML = all.map(c => `<button class="chip${cur.cat === c.id ? ' on' : ''}" data-c="${c.id}">${c[lang]}</button>`).join('');
  $('#chips').querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => { cur.cat = b.dataset.c; renderChips(); renderGrid(); }));
}

/* ---------- render: grid ---------- */
function filtered() {
  let list = P.filter(p =>
    (cur.cat === 'all' || p.cat === cur.cat) &&
    (!cur.size || p.sizes.includes(cur.size)) &&
    (!cur.color || p.colors.some(c => c.hex === cur.color)) &&
    p.price <= cur.maxp &&
    (!cur.q || (p.ar + ' ' + p.en).toLowerCase().includes(cur.q.toLowerCase()))
  );
  if (cur.sort === 'lo') list.sort((a, b) => a.price - b.price);
  else if (cur.sort === 'hi') list.sort((a, b) => b.price - a.price);
  return list;
}
function renderGrid() {
  const list = filtered();
  $('#count').textContent = t('items')(list.length);
  $('#empty').hidden = list.length > 0;
  $('#grid').innerHTML = list.map((p, i) => `
    <article class="card" style="animation-delay:${Math.min(i * 40, 320)}ms" data-id="${p.id}">
      <div class="im"><img src="${p.img}" alt="${p[lang]}" loading="lazy">
        ${p.tag ? `<span class="tag ${p.tag}">${t(p.tag === 'sale' ? 'saleTag' : 'newTag')}</span>` : ''}
        <button class="heart${wish.includes(p.id) ? ' on' : ''}" data-h="${p.id}" aria-label="wishlist"><svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.5-9.2C1 7.6 3.3 4.5 6.6 4.5c2 0 3.7 1.1 5.4 3.4 1.7-2.3 3.4-3.4 5.4-3.4 3.3 0 5.6 3.1 4.1 6.8-2 4.6-9.5 9.2-9.5 9.2z"/></svg></button>
      </div>
      <div class="b">
        <div class="n">${p[lang]}</div>
        <div class="p">${fmt(p.price)}${p.old ? `<s>${fmt(p.old)}</s>` : ''}</div>
        <div class="dots">${p.colors.map(c => `<i style="background:${c.hex}"></i>`).join('')}</div>
      </div>
    </article>`).join('');
  $('#grid').querySelectorAll('.card').forEach(el => el.addEventListener('click', e => {
    if (e.target.closest('.heart')) return;
    openProduct(el.dataset.id);
  }));
  $('#grid').querySelectorAll('.heart').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    const id = b.dataset.h;
    wish = wish.includes(id) ? wish.filter(x => x !== id) : wish.concat(id);
    localStorage.setItem('sh_wish', JSON.stringify(wish));
    b.classList.toggle('on');
  }));
}

/* ---------- filter sheet ---------- */
function allSizes() { return [...new Set(P.flatMap(p => p.sizes))]; }
function allColors() { const m = new Map(); P.forEach(p => p.colors.forEach(c => m.set(c.hex, c))); return [...m.values()]; }
function buildFilterUI() {
  $('#fSizes').innerHTML = allSizes().map(s => `<button data-s="${s}" class="${cur.size === s ? 'on' : ''}">${s === 'ONE' ? t('oneSize') : s}</button>`).join('');
  $('#fSizes').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { cur.size = cur.size === b.dataset.s ? null : b.dataset.s; buildFilterUI(); fBadge(); }));
  $('#fColors').innerHTML = allColors().map(c => `<button data-c="${c.hex}" title="${c[lang]}" style="background:${c.hex}" class="${cur.color === c.hex ? 'on' : ''}"></button>`).join('');
  $('#fColors').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { cur.color = cur.color === b.dataset.c ? null : b.dataset.c; buildFilterUI(); fBadge(); }));
  $('#sort').value = cur.sort;
  $('#price').value = cur.maxp;
  $('#pv').textContent = fmt(cur.maxp);
}
function fBadge() {
  const n = (cur.size ? 1 : 0) + (cur.color ? 1 : 0) + (cur.maxp < 2500 ? 1 : 0) + (cur.sort !== 'new' ? 1 : 0);
  $('#fN').hidden = !n; $('#fN').textContent = n;
}
function openSheet(el, ov) { el.hidden = false; ov.hidden = false; document.body.style.overflow = 'hidden'; }
function closeSheet(el, ov) { el.hidden = true; ov.hidden = true; document.body.style.overflow = ''; }

/* ---------- product modal ---------- */
function openProduct(id) {
  modalP = P.find(p => p.id === id); selSize = null; selColor = 0; qty = 1;
  $('#pmArt').innerHTML = `<img src="${modalP.img}" alt="${modalP[lang]}">`;
  $('#pmName').textContent = modalP[lang];
  $('#pmPrice').innerHTML = fmt(modalP.price) + (modalP.old ? `<s>${fmt(modalP.old)}</s>` : '');
  $('#pmDesc').textContent = lang === 'ar' ? modalP.dAr : modalP.dEn;
  paintColors(); paintSizes(); $('#qv').textContent = qty; $('#pmSizeErr').hidden = true;
  const g = modalP.sizes === SHO
    ? `<tr><th>EU</th>${SHO.map(s => `<td>${s}</td>`).join('')}</tr><tr><th>cm</th><td>24.5</td><td>25</td><td>25.7</td><td>26.4</td><td>27</td><td>27.7</td><td>28.4</td></tr>`
    : `<tr><th>${t('sizeCol')}</th>${CLO.map(s => `<td>${s}</td>`).join('')}</tr><tr><th>${t('chest')}</th><td>92</td><td>98</td><td>104</td><td>110</td><td>116</td><td>122</td></tr><tr><th>${t('waist')}</th><td>78</td><td>84</td><td>90</td><td>96</td><td>102</td><td>108</td></tr>`;
  $('#pmGuide').innerHTML = `<details class="guide"><summary>${t('guide')}</summary><table>${g}</table></details>`;
  openSheet($('#pm'), $('#pov'));
}
function paintColors() {
  $('#pmColorN').textContent = modalP.colors[selColor][lang];
  $('#pmColors').innerHTML = modalP.colors.map((c, i) => `<button style="background:${c.hex}" title="${c[lang]}" class="${i === selColor ? 'on' : ''}" data-i="${i}"></button>`).join('');
  $('#pmColors').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { selColor = +b.dataset.i; paintColors(); }));
}
function paintSizes() {
  $('#pmSizes').innerHTML = modalP.sizes.map(s => `<button data-s="${s}" class="${selSize === s ? 'on' : ''}">${s === 'ONE' ? t('oneSize') : s}</button>`).join('');
  $('#pmSizes').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { selSize = b.dataset.s; $('#pmSizeErr').hidden = true; paintSizes(); }));
}

/* ---------- cart ---------- */
function cartCount() { return cart.reduce((a, c) => a + c.qty, 0); }
function cartTotal() { return cart.reduce((a, c) => a + c.qty * P.find(p => p.id === c.id).price, 0); }
function saveCart() { localStorage.setItem('sh_cart', JSON.stringify(cart)); }
function bump() { const b = $('#openCart'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
function toast(msg) { const el = $('#toast'); const sheetOpen = !$('#pm').hidden || !$('#fs').hidden || !$('#cd').hidden; el.classList.toggle('above', sheetOpen); el.textContent = msg; el.hidden = false; clearTimeout(el._t); el._t = setTimeout(() => el.hidden = true, 2200); }
function renderCart() {
  $('#cartN').hidden = !cartCount(); $('#cartN').textContent = cartCount();
  if (!cart.length) { $('#cartList').innerHTML = `<p class="mt">${t('cartEmpty')}</p>`; $('#cartF').style.display = 'none'; return; }
  $('#cartF').style.display = '';
  $('#cartList').innerHTML = cart.map((c, i) => {
    const p = P.find(x => x.id === c.id);
    const sz = c.size === 'ONE' ? t('oneSize') : c.size;
    return `<div class="ci">
      <div class="th"><img src="${p.img}" alt=""></div>
      <div><b>${p[lang]}</b><small>${sz} · ${c.colorName}</small>
        <div class="mini"><button data-m="${i}" aria-label="-">−</button><b>${c.qty}</b><button data-p="${i}" aria-label="+">+</button></div></div>
      <div><button class="rm" data-r="${i}">✕</button><div class="pr">${fmt(p.price * c.qty)}</div></div>
    </div>`;
  }).join('');
  $('#cTot').textContent = fmt(cartTotal());
  $('#cartList').querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.m; cart[i].qty = Math.max(1, cart[i].qty - 1); saveCart(); renderCart(); }));
  $('#cartList').querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.p; cart[i].qty++; saveCart(); renderCart(); }));
  $('#cartList').querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => { cart.splice(+b.dataset.r, 1); saveCart(); renderCart(); toast(t('removed')); }));
}
/* ---------- branches ---------- */
function renderBranches() {
  $('#branches').innerHTML = CFG.branches.map(b => `
    <div class="br"><b>${lang === 'ar' ? b.ar : b.en}</b><p>${lang === 'ar' ? b.aAr : b.aEn}</p>
    <small>${t('hours')}: ${b.h[lang]}</small><br><a class="tel" href="tel:+2${b.tel}">${b.tel}</a></div>`).join('');
  $('#waLink').href = 'https://wa.me/' + CFG.wa + '?text=' + encodeURIComponent(lang === 'ar' ? 'أهلاً، عندي سؤال عن منتج' : 'Hi, I have a question about a product');
}

/* ---------- events ---------- */
$('#lang').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('sh_lang', lang); applyLang(); });
$('#q').addEventListener('input', e => { cur.q = e.target.value; renderGrid(); });
$('#openFilter').addEventListener('click', () => { buildFilterUI(); openSheet($('#fs'), $('#fov')); });
$('#fx').addEventListener('click', () => closeSheet($('#fs'), $('#fov')));
$('#fov').addEventListener('click', () => closeSheet($('#fs'), $('#fov')));
$('#sort').addEventListener('change', e => { cur.sort = e.target.value; fBadge(); });
$('#price').addEventListener('input', e => { cur.maxp = +e.target.value; $('#pv').textContent = fmt(cur.maxp); fBadge(); });
$('#reset').addEventListener('click', () => { cur.size = null; cur.color = null; cur.maxp = 2500; cur.sort = 'new'; buildFilterUI(); fBadge(); });
$('#apply').addEventListener('click', () => { closeSheet($('#fs'), $('#fov')); renderGrid(); });
$('#pmx').addEventListener('click', () => closeSheet($('#pm'), $('#pov')));
$('#pov').addEventListener('click', () => closeSheet($('#pm'), $('#pov')));
$('#qm').addEventListener('click', () => { qty = Math.max(1, qty - 1); $('#qv').textContent = qty; });
$('#qp').addEventListener('click', () => { qty++; $('#qv').textContent = qty; });
$('#addBtn').addEventListener('click', () => {
  if (modalP.sizes !== ONE && !selSize) {
    $('#pmSizeErr').hidden = false;
    const s = $('#pmSizes'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
    toast(t('needSize')); return;
  }
  const size = modalP.sizes === ONE ? 'ONE' : selSize;
  const col = modalP.colors[selColor];
  const ex = cart.find(c => c.id === modalP.id && c.size === size && c.colorName === col[lang]);
  if (ex) ex.qty += qty;
  else cart.push({ id: modalP.id, size, qty, colorName: col[lang], colorAr: col.ar });
  fly(modalP.img); saveCart(); renderCart(); setTimeout(bump,550); toast(t('added'));
  closeSheet($('#pm'), $('#pov'));
});
$('#openCart').addEventListener('click', () => { renderCart(); openSheet($('#cd'), $('#cov')); });
$('#cx').addEventListener('click', () => closeSheet($('#cd'), $('#cov')));
$('#cov').addEventListener('click', () => closeSheet($('#cd'), $('#cov')));
$('#send').addEventListener('click', openCk);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { ['pm', 'fs', 'cd'].forEach(id => { const el = document.getElementById(id); if (!el.hidden) { el.hidden = true; } }); ['pov', 'fov', 'cov'].forEach(id => document.getElementById(id).hidden = true); document.body.style.overflow = ''; } });

/* ---------- checkout ---------- */
const PAYNUM='01098277229';
let ck={step:1,name:'',phone:'',addr:'',pay:'cod',file:null,url:'',err:'',done:false,up:'',purl:''};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function openCk(){ if(!cart.length)return; ck={...ck,step:1,err:'',done:false}; closeSheet($('#cd'),$('#cov')); $('#ck').hidden=false; document.body.style.overflow='hidden'; renderCk(); }
function closeCk(){ $('#ck').hidden=true; document.body.style.overflow=''; }
function ckSummary(){ return cart.map(c=>{const p=P.find(x=>x.id===c.id);return `<div class="ri"><img src="${p.img}" alt=""><div class="rm"><b>${esc(p[lang])}</b><small>${c.size==='ONE'?t('oneSize'):c.size} · ${esc(c.colorName)}</small><span class="rq" dir="ltr">× ${c.qty}</span></div><div class="rp">${fmt(p.price*c.qty)}</div></div>`;}).join('')+`<div class="rs tt"><span>${t('total')}</span><b class="rp">${fmt(cartTotal())}</b></div>`; }
function renderCk(){
  const el=$('#ck');
  if(ck.done){ el.innerHTML=`<div class="ck-in done"><svg class="okc" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l8 8 14-16"/></svg><h2>${t('doneH')}</h2><p>${t('doneP')}</p><button class="btn dark full" id="ckDone">${t('done')}</button></div>`; $('#ckDone').onclick=closeCk; return; }
  const steps=[1,2].map(n=>`<div class="stp${ck.step===n?' on':''}${ck.step>n?' okd':''}"><i>${ck.step>n?'✓':n}</i><span>${t(n===1?'ck1':'ck3')}</span></div>`).join('<u></u>');
  let body='';
  if(ck.step===1) body=`<label class="fld"><span>${t('fname')}</span><input id="kName" autocomplete="name" value="${esc(ck.name)}"></label>
   <label class="fld"><span>${t('fphone')}</span><input id="kPhone" type="tel" inputmode="numeric" autocomplete="tel" dir="ltr" placeholder="01XXXXXXXXX" value="${esc(ck.phone)}"></label>
   <label class="fld"><span>${t('faddr')}</span><textarea id="kAddr" rows="3" autocomplete="street-address">${esc(ck.addr)}</textarea></label>`;
  if(ck.step===2) body=`<h4>${t('revH')}</h4><div class="rev">${ckSummary()}</div>
   <div class="rev info"><div><small>${t('nameL')}</small><b>${esc(ck.name)}</b></div><div><small>${t('phoneL')}</small><b dir="ltr">${esc(ck.phone)}</b></div><div><small>${t('addrL')}</small><b>${esc(ck.addr)}</b></div></div>
   <p class="mini-n">${t('demoOrder')}</p>`;
  
  el.innerHTML=`<div class="ck-in"><div class="ck-h"><b>${t('ckT')}</b><button class="x2" id="ckX" aria-label="${t('close')}">×</button></div><div class="steps">${steps}</div>
   <div class="ck-b" key="${ck.step}">${body}<p class="err" id="kErr" ${ck.err?'':'hidden'}>${ck.err}</p></div>
   <div class="ck-f"><div class="row">${ck.step>1?`<button class="btn line" id="kBack">${t('back')}</button>`:''}<button class="btn ${ck.step===2?'wa':'dark'} grow" id="kNext">${ck.step===2?t('confirm'):t('next')}</button></div></div></div>`;
  $('#ckX').onclick=closeCk;
  const sync=()=>{ if($('#kName')){ck.name=$('#kName').value;ck.phone=$('#kPhone').value;ck.addr=$('#kAddr').value;} };
  if($('#kBack')) $('#kBack').onclick=()=>{sync();ck.step--;ck.err='';renderCk();};
  $('#kNext').onclick=()=>{
    sync(); ck.err='';
    if(ck.step===1){ const ph=ck.phone.replace(/[\s-]/g,'');
      if(ck.name.trim().length<2) ck.err=t('eName'); else if(!/^01[0125]\d{8}$/.test(ph)) ck.err=t('ePhone'); else if(ck.addr.trim().length<5) ck.err=t('eAddr'); else ck.phone=ph; }
    if(ck.err){ const e=$('#kErr'); e.textContent=ck.err; e.hidden=false; e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); return; }
    if(ck.step<2){ck.step++;renderCk();el.scrollTop=0;return;}
    window.open('https://wa.me/'+CFG.wa+'?text='+encodeURIComponent(waMsg()),'_blank'); finishCk();
  };
}
function waMsg(){
  const A=T.ar;
  const lines=cart.map(c=>{const p=P.find(x=>x.id===c.id);return `• ${p.ar} | ${A.sizeWord}: ${c.size==='ONE'?A.oneSize:c.size} | ${A.colorWord}: ${c.colorAr} | ${A.countWord}: ${c.qty} = ${p.price*c.qty} ${A.egp}`;});
  return [`طلب جديد ${A.orderNote}`,'————',...lines,'————',`${A.orderTotal}: ${cartTotal()} ${A.egp}`,'————',
   `${A.nameL}: ${ck.name.trim()}`,`${A.phoneL}: ${ck.phone}`,`${A.addrL}: ${ck.addr.trim()}`
  ].filter(Boolean).join('\n');
}
function finishCk(){ ck.done=true; cart=[]; saveCart(); renderCart(); renderCk(); }
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#ck').hidden)closeCk();});

renderHero(); applyLang(); fBadge();
function marq(){const w=lang==='ar'?['شحن لكل المحافظات','استبدال خلال 14 يوم','الدفع عند الاستلام','موسم جديد','اطلب على واتساب']:['Nationwide delivery','14-day exchange','Cash on delivery','New season','Order on WhatsApp'];const s=w.map(x=>`<span>${x}</span><i></i>`).join('');$('#marq').innerHTML=s+s+s+s;}
marq();$('#lang').addEventListener('click',marq);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.sec-h,.cat-grid,.band-in>div,.br,.cta,.tools').forEach((el,i)=>{el.classList.add('rv');io.observe(el);});
const catObs=new MutationObserver(()=>document.querySelectorAll('#catGrid .cat').forEach((c,i)=>{c.style.setProperty('--d',i*80+'ms');io.observe(c);c.classList.add('rv');}));
catObs.observe($('#catGrid'),{childList:true});renderCats();
addEventListener('scroll',()=>document.querySelector('.top').classList.toggle('sm',scrollY>20),{passive:true});
function fly(src){const from=$('#pmArt img').getBoundingClientRect(),to=$('#openCart').getBoundingClientRect();const im=document.createElement('img');im.src=src;im.className='fly';im.style.cssText=`left:${from.left+from.width/2-40}px;top:${from.top+from.height/2-50}px`;document.body.appendChild(im);requestAnimationFrame(()=>{im.style.transform=`translate(${to.left+to.width/2-from.left-from.width/2}px,${to.top+to.height/2-from.top-from.height/2}px) scale(.15)`;im.style.opacity='.2';});setTimeout(()=>im.remove(),750);}


(function(){const s=$('#splash');$('#spn').textContent=CFG.brand[lang];const t0=performance.now();let done=false;
function hide(){if(done)return;done=true;const w=Math.max(0,1000-(performance.now()-t0));setTimeout(()=>{s.classList.add('out');setTimeout(()=>s.remove(),700);},w);}
addEventListener('load',hide);setTimeout(hide,3000);})();
