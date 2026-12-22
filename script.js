"use strict";

const products = [
  {
    id: "photo-bullet-camera", brand: "Category sample", name: "Outdoor Bullet CCTV Camera — Photo Sample", nameAr: "كاميرا مراقبة خارجية Bullet — صورة مرجعية", category: "Security", type: "Outdoor bullet", typeAr: "كاميرا خارجية Bullet", price: 10500, badge: "Demo listing", badgeAr: "إدراج تجريبي",
    image: "images/camera-bullet.jpg", images: ["images/camera-bullet.jpg"],
    description: "Licensed category photo of bullet CCTV cameras. This is not a confirmed make or model; confirm stock, exact specifications, and final price on WhatsApp.",
    descriptionAr: "صورة مرخّصة توضيحية لفئة كاميرات Bullet، وليست تأكيدًا لماركة أو موديل. أكّد التوفر والمواصفات والسعر النهائي عبر واتساب.",
    specs: { "Listing": "Category photo reference", "Exact model": "Not specified", "Price": "Illustrative sample" },
    specsAr: { "الإدراج": "صورة مرجعية للفئة", "الموديل المحدد": "غير محدد", "السعر": "تجريبي للتوضيح" }
  },
  {
    id: "axis-q60-ptz-photo", brand: "Axis (photo reference)", name: "AXIS Q60-S PTZ Camera — Photo Reference", nameAr: "كاميرا AXIS Q60-S PTZ — صورة مرجعية", category: "Security", type: "Outdoor PTZ", typeAr: "كاميرا PTZ خارجية", price: 18500, badge: "Demo listing", badgeAr: "إدراج تجريبي",
    image: "images/camera-ptz.jpg", images: ["images/camera-ptz.jpg"],
    description: "The licensed reference photo is identified by its source as an AXIS Q60-S. Stock, exact specifications, and final price are not confirmed; ask us on WhatsApp.",
    descriptionAr: "المصدر يعرّف الصورة المرخّصة بأنها AXIS Q60-S. التوفر والمواصفات والسعر النهائي غير مؤكدة؛ استفسر عبر واتساب.",
    specs: { "Photo reference": "AXIS Q60-S", "Availability": "Confirm on WhatsApp", "Price": "Illustrative sample" },
    specsAr: { "مرجع الصورة": "AXIS Q60-S", "التوفر": "يُؤكد عبر واتساب", "السعر": "تجريبي للتوضيح" }
  },
  {
    id: "photo-dome-camera", brand: "Category sample", name: "Dome CCTV Camera — Photo Sample", nameAr: "كاميرا مراقبة Dome — صورة مرجعية", category: "Security", type: "Dome camera", typeAr: "كاميرا Dome", price: 7200, badge: "Demo listing", badgeAr: "إدراج تجريبي",
    image: "images/camera-dome.jpg", images: ["images/camera-dome.jpg"],
    description: "Licensed photo of dome CCTV cameras. The make and model are not specified; confirm stock, compatibility, and final price on WhatsApp.",
    descriptionAr: "صورة مرخّصة لكاميرات مراقبة Dome. الماركة والموديل غير محددين؛ أكّد التوفر والتوافق والسعر النهائي عبر واتساب.",
    specs: { "Listing": "Category photo reference", "Exact model": "Not specified", "Price": "Illustrative sample" },
    specsAr: { "الإدراج": "صورة مرجعية للفئة", "الموديل المحدد": "غير محدد", "السعر": "تجريبي للتوضيح" }
  },
  {
    id: "photo-surveillance-drive", brand: "Category sample", name: "Hard Drive — Photo Sample", nameAr: "قرص صلب — صورة مرجعية", category: "Accessories", type: "Storage drive", typeAr: "وسائط تخزين", price: 4200, badge: "Demo listing", badgeAr: "إدراج تجريبي",
    image: "images/storage-drive.jpg", images: ["images/storage-drive.jpg"],
    description: "Licensed category photo of a hard drive. Capacity, make, model, compatibility, stock, and final price must be confirmed on WhatsApp.",
    descriptionAr: "صورة مرخّصة توضيحية لقرص صلب. السعة والماركة والموديل والتوافق والتوفر والسعر النهائي تُؤكد عبر واتساب.",
    specs: { "Listing": "Category photo reference", "Exact model": "Not specified", "Price": "Illustrative sample" },
    specsAr: { "الإدراج": "صورة مرجعية للفئة", "الموديل المحدد": "غير محدد", "السعر": "تجريبي للتوضيح" }
  }
];

function createDemoProduct(product) {
  const listingNote = "This is a demonstration catalog entry, not a confirmed SKU. The image may show a category example rather than the exact model; confirm the exact product, specifications, availability, and final price on WhatsApp.";
  const listingNoteAr = "هذا إدراج تجريبي للكتالوج وليس موديلًا مؤكدًا. قد تكون الصورة مثالًا للفئة وليست للموديل نفسه؛ أكّد المنتج والمواصفات والتوفر والسعر النهائي عبر واتساب.";
  return {
    ...product,
    badge: "Demo listing",
    badgeAr: "إدراج تجريبي",
    images: [product.image],
    description: listingNote,
    descriptionAr: listingNoteAr,
    specs: {
      "Listing": "Demonstration only",
      "Exact model": "Not confirmed",
      "Availability": "Confirm on WhatsApp",
      "Price": "Illustrative EGP price"
    },
    specsAr: {
      "الإدراج": "للتوضيح فقط",
      "الموديل المحدد": "غير مؤكد",
      "التوفر": "يُؤكد عبر واتساب",
      "السعر": "سعر تجريبي بالجنيه"
    }
  };
}

products.push(
  createDemoProduct({
    id: "sentinel-cam-pro", brand: "RatoolaTech demo", name: "Ratwla Cam Pro 2K", nameAr: "Ratwla Cam Pro 2K",
    category: "Security", type: "Outdoor security camera", typeAr: "كاميرا مراقبة خارجية", price: 6500,
    image: "images/unsplash-photo-1558002038-1055907df827.jpg"
  }),
  createDemoProduct({
    id: "nimbus-laptop-air", brand: "Demo", name: "Nimbus Air 14 Laptop", nameAr: "لابتوب Nimbus Air 14",
    category: "Computers", type: "Laptop", typeAr: "لابتوب", price: 44500,
    image: "images/unsplash-photo-1496181133206-80ce9b88a853.jpg"
  }),
  createDemoProduct({
    id: "aura-smart-doorbell", brand: "Demo", name: "Aura Video Doorbell", nameAr: "جرس باب ذكي Aura",
    category: "Security", type: "Smart video doorbell", typeAr: "جرس باب بكاميرا", price: 3800,
    image: "images/unsplash-photo-1558618666-fcd25c85cd64.jpg"
  }),
  createDemoProduct({
    id: "orbit-smartphone", brand: "Demo", name: "Orbit X Smartphone", nameAr: "هاتف Orbit X",
    category: "Mobile", type: "Smartphone", typeAr: "هاتف ذكي", price: 28500,
    image: "images/unsplash-photo-1511707171634-5f897ff02aa9.jpg"
  }),
  createDemoProduct({
    id: "fortress-alarm-kit", brand: "Demo", name: "Fortress Home Alarm Kit", nameAr: "طقم إنذار منزلي Fortress",
    category: "Security", type: "Home alarm kit", typeAr: "طقم إنذار منزلي", price: 9800,
    image: "images/unsplash-photo-1557324232-b8917d3c3dcb.jpg"
  }),
  createDemoProduct({
    id: "studio-desktop", brand: "Demo", name: "Studio Desktop Workstation", nameAr: "كمبيوتر مكتبي Studio",
    category: "Computers", type: "Desktop computer", typeAr: "كمبيوتر مكتبي", price: 56000,
    image: "images/unsplash-photo-1587831990711-23ca6441447b.jpg"
  }),
  createDemoProduct({
    id: "pulse-earbuds", brand: "Demo", name: "Pulse Wireless Earbuds", nameAr: "سماعات Pulse لاسلكية",
    category: "Accessories", type: "Wireless earbuds", typeAr: "سماعات أذن لاسلكية", price: 2600,
    image: "images/unsplash-photo-1606220945770-b5b6c2c55bf1.jpg"
  }),
  createDemoProduct({
    id: "volt-power-bank", brand: "Demo", name: "Volt 20K Power Bank", nameAr: "باور بانك Volt سعة 20000",
    category: "Accessories", type: "Power bank", typeAr: "باور بانك", price: 1800,
    image: "images/unsplash-photo-1609091839311-d5365f9ff1c5.jpg"
  }),
  createDemoProduct({
    id: "hikvision-outdoor-bullet-demo", brand: "Hikvision", name: "Hikvision Outdoor Bullet Camera — Demo", nameAr: "كاميرا Hikvision خارجية Bullet — تجريبي",
    category: "Security", type: "Outdoor bullet camera", typeAr: "كاميرا خارجية Bullet", price: 10500,
    image: "images/unsplash-photo-1496368077930-c1e31b4e5b44.jpg"
  }),
  createDemoProduct({
    id: "dahua-dome-demo", brand: "Dahua", name: "Dahua CCTV Camera — Demo", nameAr: "كاميرا Dahua للمراقبة — تجريبي",
    category: "Security", type: "CCTV camera", typeAr: "كاميرا مراقبة", price: 7200,
    image: "images/unsplash-photo-1549109926-58f039549485.jpg"
  }),
  createDemoProduct({
    id: "hilook-dvr-kit-demo", brand: "HiLook", name: "HiLook DVR Camera Kit — Demo", nameAr: "طقم كاميرات ومسجل HiLook — تجريبي",
    category: "Security", type: "DVR camera kit", typeAr: "طقم كاميرات ومسجل DVR", price: 14800,
    image: "images/unsplash-photo-1585771724684-38269d6639fd.jpg"
  }),
  createDemoProduct({
    id: "yes-original-outdoor-demo", brand: "Yes Original", name: "Yes Original Outdoor Camera — Demo", nameAr: "كاميرا Yes Original خارجية — تجريبي",
    category: "Security", type: "Outdoor camera", typeAr: "كاميرا خارجية", price: 4900,
    image: "images/unsplash-photo-1618482914248-29272d021005.jpg"
  }),
  createDemoProduct({
    id: "tenda-indoor-camera-demo", brand: "Tenda", name: "Tenda Security Camera — Demo", nameAr: "كاميرا Tenda للمراقبة — تجريبي",
    category: "Security", type: "Security camera", typeAr: "كاميرا مراقبة", price: 1650,
    image: "images/unsplash-photo-1528312635006-8ea0bc49ec63.jpg"
  }),
  createDemoProduct({
    id: "unv-nvr-system-demo", brand: "UNV", name: "UNV NVR Camera System — Demo", nameAr: "نظام كاميرات ومسجل UNV — تجريبي",
    category: "Security", type: "NVR camera system", typeAr: "نظام كاميرات ومسجل NVR", price: 18900,
    image: "images/unsplash-photo-1605810230434-7631ac76ec81.jpg"
  }),
  createDemoProduct({
    id: "hikvision-ptz-demo", brand: "Hikvision", name: "Hikvision Outdoor Camera — Demo", nameAr: "كاميرا Hikvision خارجية — تجريبي",
    category: "Security", type: "Outdoor security camera", typeAr: "كاميرا مراقبة خارجية", price: 32000,
    image: "images/unsplash-photo-1589935447067-5531094415d1.jpg"
  }),
  createDemoProduct({
    id: "tenda-router-demo", brand: "Tenda", name: "Tenda Wi-Fi Router — Demo", nameAr: "راوتر Tenda Wi-Fi — تجريبي",
    category: "Networking", type: "Wi-Fi router", typeAr: "راوتر Wi-Fi", price: 4300,
    image: "images/unsplash-photo-1606904825846-647eb07f5be2.jpg"
  }),
  createDemoProduct({
    id: "hp-laptop-demo", brand: "HP", name: "HP Laptop — Demo Listing", nameAr: "لابتوب HP — نموذج تجريبي",
    category: "Computers", type: "Laptop", typeAr: "لابتوب", price: 28500,
    image: "images/unsplash-photo-1517336714731-489689fd1ca8.jpg"
  }),
  createDemoProduct({
    id: "dell-laptop-demo", brand: "Dell", name: "Dell Laptop — Demo Listing", nameAr: "لابتوب Dell — نموذج تجريبي",
    category: "Computers", type: "Laptop", typeAr: "لابتوب", price: 33500,
    image: "images/unsplash-photo-1593640408182-31c70c8268f5.jpg"
  }),
  createDemoProduct({
    id: "lenovo-laptop-demo", brand: "Lenovo", name: "Lenovo Laptop — Demo Listing", nameAr: "لابتوب Lenovo — نموذج تجريبي",
    category: "Computers", type: "Laptop", typeAr: "لابتوب", price: 32000,
    image: "images/unsplash-photo-1558965088-2e9062616292.jpg"
  }),
  createDemoProduct({
    id: "asus-laptop-demo", brand: "ASUS", name: "ASUS Laptop — Demo Listing", nameAr: "لابتوب ASUS — نموذج تجريبي",
    category: "Computers", type: "Laptop", typeAr: "لابتوب", price: 35500,
    image: "images/unsplash-photo-1618424181497-157f25b6ddd5.jpg"
  }),
  createDemoProduct({
    id: "oppo-phone-demo", brand: "OPPO", name: "OPPO Smartphone — Demo Listing", nameAr: "هاتف OPPO — نموذج تجريبي",
    category: "Mobile", type: "Smartphone", typeAr: "هاتف ذكي", price: 14500,
    image: "images/unsplash-photo-1598327105666-5b89351aff97.jpg"
  }),
  createDemoProduct({
    id: "realme-phone-demo", brand: "realme", name: "realme Smartphone — Demo Listing", nameAr: "هاتف realme — نموذج تجريبي",
    category: "Mobile", type: "Smartphone", typeAr: "هاتف ذكي", price: 13800,
    image: "images/unsplash-photo-1583291023438-41cef6453b1f.jpg"
  }),
  createDemoProduct({
    id: "iphone-demo", brand: "Apple", name: "iPhone — Demo Listing", nameAr: "iPhone — نموذج تجريبي",
    category: "Mobile", type: "Smartphone", typeAr: "هاتف ذكي", price: 46000,
    image: "images/unsplash-photo-1605236453806-6ff36851218e.jpg"
  }),
  createDemoProduct({
    id: "honor-phone-demo", brand: "HONOR", name: "HONOR Smartphone — Demo Listing", nameAr: "هاتف HONOR — نموذج تجريبي",
    category: "Mobile", type: "Smartphone", typeAr: "هاتف ذكي", price: 18000,
    image: "images/unsplash-photo-1691256676376-357c3aa66c89.jpg"
  }),
  createDemoProduct({
    id: "samsung-note10-demo", brand: "Samsung", name: "Samsung Galaxy Note10 Series — Demo", nameAr: "سلسلة Samsung Galaxy Note10 — تجريبي",
    category: "Mobile", type: "Smartphone", typeAr: "هاتف ذكي", price: 24500,
    image: "images/samsung-galaxy-phone.jpg"
  }),
  createDemoProduct({
    id: "usb-c-fast-charger-demo", brand: "Accessories demo", name: "65W USB-C Fast Charger — Demo", nameAr: "شاحن USB-C سريع 65 واط — تجريبي",
    category: "Accessories", type: "USB-C charger", typeAr: "شاحن USB-C", price: 1200,
    image: "images/unsplash-photo-1586254116951-5263e2cdb44c.jpg"
  }),
  createDemoProduct({
    id: "iphone-charger-demo", brand: "Apple accessories demo", name: "USB-C iPhone Charger — Demo", nameAr: "شاحن USB-C لهواتف iPhone — تجريبي",
    category: "Accessories", type: "Phone charger", typeAr: "شاحن هاتف", price: 1800,
    image: "images/unsplash-photo-1682828511261-1d481875deb6.jpg"
  }),
  createDemoProduct({
    id: "usb-c-cable-demo", brand: "Accessories demo", name: "USB-C to USB-C Cable — Demo", nameAr: "وصلة USB-C إلى USB-C — تجريبي",
    category: "Accessories", type: "USB-C cable", typeAr: "وصلة USB-C", price: 250,
    image: "images/unsplash-photo-1630955539632-7463e7d65b5b.jpg"
  }),
  createDemoProduct({
    id: "lightning-cable-demo", brand: "Accessories demo", name: "USB-C to Lightning Cable — Demo", nameAr: "وصلة USB-C إلى Lightning — تجريبي",
    category: "Accessories", type: "Lightning cable", typeAr: "وصلة Lightning", price: 450,
    image: "images/unsplash-photo-1499033300314-43c811cff6d5.jpg"
  }),
  createDemoProduct({
    id: "wired-earphones-demo", brand: "Accessories demo", name: "Wired Earphones — Demo", nameAr: "سماعة أذن سلكية — تجريبي",
    category: "Accessories", type: "Wired earphones", typeAr: "سماعة أذن سلكية", price: 300,
    image: "images/unsplash-photo-1484704849700-f032a568e944.jpg"
  }),
  createDemoProduct({
    id: "over-ear-headphones-demo", brand: "Accessories demo", name: "Bluetooth Over-Ear Headphones — Demo", nameAr: "سماعة رأس Bluetooth — تجريبي",
    category: "Accessories", type: "Bluetooth headphones", typeAr: "سماعة رأس Bluetooth", price: 1750,
    image: "images/unsplash-photo-1505740420928-5e560c06d30e.jpg"
  })
);

const WHATSAPP_PHONE = "201005460161";
const translations = {
  en: {
    ".announcement p": "Smart security. Smarter living. <strong>Sample prices — confirm by WhatsApp</strong>",
    ".announcement a": 'Shop the collection <span aria-hidden="true">→</span>',
    ".header-help small": "Need help?",
    ".header-help strong": "Talk to an expert",
    ".search-bar button": "Search",
    ".cart-label": "Cart",
    ".nav-link[href='#home']": "Home",
    ".nav-link[href='#products']:not([data-nav-category])": "Shop all",
    ".nav-link[data-nav-category='Security']": "CCTV cameras",
    ".nav-link[data-nav-category='Computers']": "Computers",
    ".nav-link[data-nav-category='Mobile']": "Mobile &amp; accessories",
    ".nav-link[href='#about']": "About us",
    ".nav-link[href='#contact']": "Contact",
    ".nav-promo": '✦ Curated tech. Trusted advice.',
    ".hero-copy .eyebrow": '<span class="eyebrow-line"></span>Technology you can trust',
    ".hero h1": 'Feel safer.<br><span>Live smarter.</span>',
    ".hero-copy > p": "Thoughtful technology for the things that matter most. Discover reliable security, powerful devices, and expert support—all in one place.",
    ".hero-actions .button-primary": 'Explore products <span aria-hidden="true">→</span>',
    ".hero-actions .text-link": 'Why RatoolaTech <span aria-hidden="true">↗</span>',
    ".hero-proof strong": "Helpful advice, just a message away",
    ".hero-proof small": "Confirm models and availability on WhatsApp",
    ".secure-card strong": "Your home, in good hands",
    ".secure-card small": "Ask us about the right setup",
    ".hero-caption span:last-child": "Connected living",
    ".hero-bottom > span": "Explore by category",
    ".hero-categories a": ["⌁ Security <span>↗</span>", "▱ Computers <span>↗</span>", "▯ Mobile <span>↗</span>", "⌘ Accessories <span>↗</span>"],
    ".trust-item strong": ["Ask about product details", "Delivery in Egypt", "Friendly support", "Order with confidence"],
    ".trust-item small": ["Ask us to confirm the exact model", "Confirm delivery details on WhatsApp", "Get help choosing your system", "Check availability before ordering"],
    ".categories-section .eyebrow": '<span class="eyebrow-line"></span>Find your fit',
    ".categories-section h2": 'Shop by <span>category</span>',
    ".categories-section .section-heading > p": "From peace of mind to peak performance, find the right technology for every part of your life.",
    ".category-content small": ["01 / PROTECT", "02 / CREATE", "03 / CONNECT", "04 / UPGRADE"],
    ".category-content strong": ["Security<br>systems", "Computers<br>&amp; laptops", "Mobile<br>&amp; accessories", "Tech tools<br>&amp; essentials"],
    ".category-content > span": ['Explore security <b>↗</b>', 'Find your next device <b>↗</b>', 'Stay connected <b>↗</b>', 'Discover essentials <b>↗</b>'],
    "#products .eyebrow": '<span class="eyebrow-line"></span>Carefully selected',
    "#products h2": 'Popular <span>right now</span>',
    "#view-all-link": 'View all products <span aria-hidden="true">→</span>',
    ".filter-tab[data-filter='All']": "All products",
    ".filter-tab[data-filter='Security']": "Security",
    ".filter-tab[data-filter='Computers']": "Computers",
    ".filter-tab[data-filter='Mobile']": "Mobile",
    ".filter-tab[data-filter='Accessories']": "Accessories",
    ".filter-tab[data-filter='Networking']": "Networking",
    ".brand-filter > span": "Brand",
    ".type-filter > span": "Product type",
    ".sort-control:not(.brand-filter):not(.type-filter) > span": "Sort by",
    "#brand-select option[value='All']": "All brands",
    "#type-select option[value='All']": "All product types",
    "#sort-select option[value='featured']": "Featured",
    "#sort-select option[value='price-low']": "Price: low to high",
    "#sort-select option[value='price-high']": "Price: high to low",
    "#sort-select option[value='rating']": "Top rated",
    ".sample-price-note": "The catalog now includes the original demo cards plus sample listings for requested brands and categories. Names, models, specifications, stock, and EGP prices are examples only; photos may be general category photos, not the exact item. Confirm everything on WhatsApp before ordering.",
    ".empty-state h3": "No products found",
    ".empty-state p": "Try another search or choose a different category.",
    "#clear-filters": "Clear filters",
    ".offer-copy .eyebrow": '<span class="eyebrow-line"></span>A little peace of mind',
    ".offer-copy h2": 'Make home your<br><span>safe place.</span>',
    ".offer-copy p": "Browse demo listings for Hikvision, Dahua, HiLook, Tenda, UNV, and Yes Original. These are examples, not confirmed stock; ask us to confirm the exact model and price on WhatsApp.",
    ".offer-copy .button-light": 'Browse security cameras <span aria-hidden="true">→</span>',
    ".offer-terms": "Sample prices only. Confirm final price and availability on WhatsApp.",
    ".offer-tag": "<span>6</span><small>CAMERA<br>BRANDS</small>",
    ".about-note strong": "Technology,<br>made more human.",
    ".about-note span": "That’s our promise.",
    ".about-copy .eyebrow": '<span class="eyebrow-line"></span>A little about us',
    ".about-copy h2": 'Good tech should<br>make life <span>feel easier.</span>',
    ".about-copy .about-lead": "At RatoolaTech, we help you find practical technology that fits your home, work, and budget.",
    ".about-copy > p:not(.about-lead)": "This catalog is a preview with demonstration listings across security, computers, phones, and accessories. Product details, prices, and availability are not verified; contact us to confirm the real item before ordering.",
    ".about-stats > div:nth-child(1) strong": '35<span> demo listings</span>',
    ".about-stats > div:nth-child(1) small": "Illustrative catalog items",
    ".about-stats > div:nth-child(2) strong": '5<span> categories</span>',
    ".about-stats > div:nth-child(2) small": "Security, computers, mobile, accessories, networking",
    ".about-stats > div:nth-child(3) strong": "WhatsApp",
    ".about-stats > div:nth-child(3) small": "Orders and product questions",
    ".about-copy > .text-link": 'Ask our team <span aria-hidden="true">→</span>',
    ".testimonial-copy .eyebrow": '<span class="eyebrow-line"></span>Helpful before you order',
    ".testimonial-copy blockquote": "Not sure which camera fits your space? Send us a message. We’ll help you compare options and confirm the exact model, price, and availability before you order.",
    ".testimonial-author strong": "RatoolaTech",
    ".testimonial-author small": "Product support on WhatsApp",
    ".testimonial-author .stars": "",
    ".testimonial-side > strong": '6<span> brands</span>',
    ".testimonial-side small": "Hikvision · Dahua · HiLook · Tenda · UNV · Yes Original",
    ".contact-copy .eyebrow": '<span class="eyebrow-line"></span>We’re here for you',
    ".contact-copy h2": 'Let’s find your<br><span>perfect setup.</span>',
    ".contact-copy > p": "Need help choosing a camera or checking a price? Message us directly on WhatsApp.",
    ".contact-details small": ["Give us a call", "Order or ask on WhatsApp", "Serving customers in Egypt"],
    ".contact-details > div strong": "Delivery coverage confirmed on WhatsApp",
    ".social-links > span": "Follow along",
    ".form-heading strong": "Send us a message",
    ".form-heading span": "This demo form is not connected. For orders, message us on WhatsApp.",
    ".contact-form .form-submit": 'Send message <span aria-hidden="true">→</span>',
    ".newsletter-inner > div strong": "A smarter inbox starts here.",
    ".newsletter-inner > div small": "New arrivals, useful tips, and subscriber-only offers.",
    "#newsletter-form button": 'Sign me up <span aria-hidden="true">→</span>',
    ".footer-brand > p": "Technology, security products, and helpful advice from RatoolaTech.",
    ".footer-column > strong": ["Explore", "We're here to help", "Talk to us"],
    ".footer-column:not(.footer-hours) a": ["Shop all", "Security systems", "Computers", "Mobile &amp; accessories", "Contact us", "Shipping &amp; returns", "Warranty support", "FAQs"],
    ".footer-hours > span:not(.footer-status)": ["Questions and orders on WhatsApp", "Serving customers in Egypt"],
    ".footer-status": '<i></i>WhatsApp support',
    ".footer-bottom > span:first-child": '© <span id="current-year"></span> RatoolaTech. All rights reserved.',
    ".footer-bottom > span:last-child": "Technology and security, made simpler.",
    ".footer-bottom > span:nth-child(2) a": ["Privacy", "Terms", "Accessibility", "Image credits"],
    ".drawer-header > div > small": "Your selection",
    ".drawer-header h2": 'Your cart <span id="drawer-cart-count">(0)</span>',
    ".cart-empty strong": "Your cart is waiting.",
    ".cart-empty p": "Find something that makes your day a little better.",
    "#continue-shopping": "Explore products",
    ".cart-summary > div > span": "Subtotal",
    ".cart-summary > small": "Confirm delivery and final price on WhatsApp.",
    "#checkout-button": 'Order on WhatsApp <span>→</span>',
    "#continue-shopping-bottom": "Continue shopping",
    ".whatsapp-label": "Order on WhatsApp"
  },
  ar: {
    ".announcement p": "أمان ذكي لحياة أسهل. <strong>أسعار تجريبية — أكّد السعر عبر واتساب</strong>",
    ".announcement a": 'تصفح المنتجات <span aria-hidden="true">←</span>',
    ".header-help small": "تحتاج مساعدة؟",
    ".header-help strong": "تحدث مع فريقنا",
    ".search-bar button": "بحث",
    ".cart-label": "السلة",
    ".nav-link[href='#home']": "الرئيسية",
    ".nav-link[href='#products']:not([data-nav-category])": "كل المنتجات",
    ".nav-link[data-nav-category='Security']": "كاميرات مراقبة",
    ".nav-link[data-nav-category='Computers']": "أجهزة الكمبيوتر",
    ".nav-link[data-nav-category='Mobile']": "الهواتف والإكسسوارات",
    ".nav-link[href='#about']": "من نحن",
    ".nav-link[href='#contact']": "تواصل معنا",
    ".nav-promo": "✦ تقنية مختارة ونصيحة موثوقة",
    ".hero-copy .eyebrow": '<span class="eyebrow-line"></span>تقنية تثق بها',
    ".hero h1": 'اطمئن أكثر.<br><span>وعِش بذكاء.</span>',
    ".hero-copy > p": "تقنيات مختارة للأشياء الأهم في حياتك. اكتشف كاميرات المراقبة وأجهزة المنزل والكمبيوتر والهواتف، واسألنا لنساعدك في الاختيار.",
    ".hero-actions .button-primary": 'اكتشف المنتجات <span aria-hidden="true">←</span>',
    ".hero-actions .text-link": 'لماذا RatoolaTech؟ <span aria-hidden="true">↖</span>',
    ".hero-proof strong": "نساعدك في اختيار النظام المناسب",
    ".hero-proof small": "تأكد من الموديل والتوفر عبر واتساب",
    ".secure-card strong": "بيتك في أيدٍ أمينة",
    ".secure-card small": "اسألنا عن النظام المناسب",
    ".hero-caption span:last-child": "تقنيات متصلة",
    ".hero-bottom > span": "تسوق حسب الفئة",
    ".hero-categories a": ["⌁ كاميرات مراقبة <span>↖</span>", "▱ كمبيوتر <span>↖</span>", "▯ هواتف <span>↖</span>", "⌘ إكسسوارات <span>↖</span>"],
    ".trust-item strong": ["تفاصيل المنتج", "توصيل داخل مصر", "دعم ومساعدة", "اطلب بثقة"],
    ".trust-item small": ["اسألنا عن الموديل بالتحديد", "اسأل عن التوصيل لمنطقتك", "نساعدك في اختيار النظام", "تحقق من التوفر قبل الطلب"],
    ".categories-section .eyebrow": '<span class="eyebrow-line"></span>اختر ما يناسبك',
    ".categories-section h2": 'تسوق حسب <span>الفئة</span>',
    ".categories-section .section-heading > p": "من راحة البال إلى إنجاز مهامك، اكتشف التقنية المناسبة لكل يوم.",
    ".category-content small": ["01 / حماية", "02 / إنجاز", "03 / اتصال", "04 / تطوير"],
    ".category-content strong": ["أنظمة<br>المراقبة", "كمبيوتر<br>ولابتوب", "هواتف<br>وإكسسوارات", "أدوات<br>تقنية"],
    ".category-content > span": ['اكتشف أنظمة المراقبة <b>↖</b>', 'اختر جهازك القادم <b>↖</b>', 'ابقَ على اتصال <b>↖</b>', 'اكتشف الإكسسوارات <b>↖</b>'],
    "#products .eyebrow": '<span class="eyebrow-line"></span>اختياراتنا',
    "#products h2": 'منتجات <span>متنوعة</span>',
    "#view-all-link": 'عرض كل المنتجات <span aria-hidden="true">←</span>',
    ".filter-tab[data-filter='All']": "كل المنتجات",
    ".filter-tab[data-filter='Security']": "كاميرات المراقبة",
    ".filter-tab[data-filter='Computers']": "كمبيوتر",
    ".filter-tab[data-filter='Mobile']": "هواتف",
    ".filter-tab[data-filter='Accessories']": "إكسسوارات",
    ".filter-tab[data-filter='Networking']": "شبكات",
    ".brand-filter > span": "العلامة التجارية",
    ".type-filter > span": "نوع المنتج",
    ".sort-control:not(.brand-filter):not(.type-filter) > span": "ترتيب حسب",
    "#brand-select option[value='All']": "كل العلامات",
    "#type-select option[value='All']": "كل أنواع المنتجات",
    "#sort-select option[value='featured']": "المميزة",
    "#sort-select option[value='price-low']": "السعر: من الأقل للأعلى",
    "#sort-select option[value='price-high']": "السعر: من الأعلى للأقل",
    "#sort-select option[value='rating']": "الأعلى تقييمًا",
    ".sample-price-note": "أعدنا بطاقات العرض القديمة وأضفنا أمثلة للعلامات والفئات المطلوبة. الأسماء والموديلات والمواصفات والمخزون والأسعار بالجنيه تجريبية فقط؛ وقد تكون الصور عامة للفئة وليست للمنتج نفسه. أكّد كل التفاصيل عبر واتساب قبل الطلب.",
    ".empty-state h3": "لم نعثر على منتجات",
    ".empty-state p": "جرّب البحث بكلمة أخرى أو اختر فئة مختلفة.",
    "#clear-filters": "مسح عوامل التصفية",
    ".offer-copy .eyebrow": '<span class="eyebrow-line"></span>اطمئن على بيتك',
    ".offer-copy h2": 'اجعل بيتك<br><span>أكثر أمانًا.</span>',
    ".offer-copy p": "تصفح أمثلة لأنظمة المراقبة من Hikvision وDahua وHiLook وTenda وUNV وYes Original. هذه إدراجات تجريبية وليست مخزونًا مؤكدًا؛ اسألنا عبر واتساب عن الموديل والسعر الفعلي.",
    ".offer-copy .button-light": 'تصفح كاميرات المراقبة <span aria-hidden="true">←</span>',
    ".offer-terms": "الأسعار المعروضة تجريبية. أكّد السعر والتوفر عبر واتساب.",
    ".offer-tag": "<span>6</span><small>علامات<br>كاميرات</small>",
    ".about-note strong": "تقنية،<br>بأسلوب إنساني.",
    ".about-note span": "هذا هو وعدنا.",
    ".about-copy .eyebrow": '<span class="eyebrow-line"></span>من نحن',
    ".about-copy h2": 'التقنية الجيدة<br>تجعل حياتك <span>أسهل.</span>',
    ".about-copy .about-lead": "في RatoolaTech نساعدك في العثور على تقنية عملية تناسب منزلك واحتياجاتك وميزانيتك.",
    ".about-copy > p:not(.about-lead)": "الكتالوج معاينة تجريبية تشمل أمثلة للكاميرات والكمبيوتر والهواتف والإكسسوارات. بيانات المنتجات والأسعار والتوفر غير مؤكدة؛ تواصل معنا لتأكيد المنتج الحقيقي قبل الطلب.",
    ".about-stats > div:nth-child(1) strong": '35<span> إدراجًا تجريبيًا</span>',
    ".about-stats > div:nth-child(1) small": "عناصر توضيحية للكتالوج",
    ".about-stats > div:nth-child(2) strong": '5<span> فئات</span>',
    ".about-stats > div:nth-child(2) small": "مراقبة وكمبيوتر وهواتف وإكسسوارات وشبكات",
    ".about-stats > div:nth-child(3) strong": "واتساب",
    ".about-stats > div:nth-child(3) small": "للطلب والاستفسار",
    ".about-copy > .text-link": 'اسأل فريقنا <span aria-hidden="true">←</span>',
    ".testimonial-copy .eyebrow": '<span class="eyebrow-line"></span>نساعدك قبل الطلب',
    ".testimonial-copy blockquote": "غير متأكد من الكاميرا المناسبة؟ راسلنا وسنساعدك في مقارنة الخيارات وتأكيد الموديل والسعر والتوفر قبل الطلب.",
    ".testimonial-author strong": "RatoolaTech",
    ".testimonial-author small": "مساعدة واختيار عبر واتساب",
    ".testimonial-author .stars": "",
    ".testimonial-side > strong": '6<span> علامات</span>',
    ".testimonial-side small": "Hikvision · Dahua · HiLook · Tenda · UNV · Yes Original",
    ".contact-copy .eyebrow": '<span class="eyebrow-line"></span>نحن هنا لمساعدتك',
    ".contact-copy h2": 'لنختر معًا<br><span>النظام المناسب.</span>',
    ".contact-copy > p": "تحتاج مساعدة في اختيار كاميرا أو معرفة السعر؟ راسلنا مباشرة عبر واتساب.",
    ".contact-details small": ["اتصل بنا", "اطلب أو استفسر عبر واتساب", "نخدم العملاء داخل مصر"],
    ".contact-details > div strong": "تأكد من مناطق التوصيل عبر واتساب",
    ".social-links > span": "تابعنا",
    ".form-heading strong": "أرسل لنا رسالة",
    ".form-heading span": "النموذج التجريبي غير متصل. للطلبات، راسلنا عبر واتساب.",
    ".contact-form .form-submit": 'إرسال الرسالة <span aria-hidden="true">←</span>',
    ".newsletter-inner > div strong": "تابع جديد التقنية معنا.",
    ".newsletter-inner > div small": "منتجات جديدة ونصائح وعروض للمشتركين.",
    "#newsletter-form button": 'اشترك <span aria-hidden="true">←</span>',
    ".footer-brand > p": "تقنية ومنتجات أمنية ونصائح مفيدة من RatoolaTech.",
    ".footer-column > strong": ["استكشف", "نساعدك", "تواصل معنا"],
    ".footer-column:not(.footer-hours) a": ["كل المنتجات", "كاميرات مراقبة", "أجهزة الكمبيوتر", "الهواتف والإكسسوارات", "تواصل معنا", "الشحن والاسترجاع", "الضمان والدعم", "الأسئلة الشائعة"],
    ".footer-hours > span:not(.footer-status)": ["للاستفسارات والطلبات عبر واتساب", "نخدم العملاء داخل مصر"],
    ".footer-status": '<i></i>دعم عبر واتساب',
    ".footer-bottom > span:first-child": '© <span id="current-year"></span> RatoolaTech. جميع الحقوق محفوظة.',
    ".footer-bottom > span:last-child": "تقنية وأمان لحياة أسهل.",
    ".footer-bottom > span:nth-child(2) a": ["الخصوصية", "الشروط", "إمكانية الوصول", "مصادر الصور"],
    ".drawer-header > div > small": "اختياراتك",
    ".drawer-header h2": 'سلة التسوق <span id="drawer-cart-count">(0)</span>',
    ".cart-empty strong": "سلتك بانتظارك.",
    ".cart-empty p": "اكتشف ما يجعل يومك أسهل.",
    "#continue-shopping": "تصفح المنتجات",
    ".cart-summary > div > span": "الإجمالي",
    ".cart-summary > small": "أكد التوصيل والسعر النهائي عبر واتساب.",
    "#checkout-button": 'اطلب عبر واتساب <span>←</span>',
    "#continue-shopping-bottom": "متابعة التسوق",
    ".whatsapp-label": "اطلب عبر واتساب"
  }
};

const categoryLabels = {
  en: { All: "All products", Security: "Security", Computers: "Computers", Mobile: "Mobile", Accessories: "Accessories", Networking: "Networking" },
  ar: { All: "كل المنتجات", Security: "كاميرات المراقبة", Computers: "كمبيوتر", Mobile: "هواتف", Accessories: "إكسسوارات", Networking: "شبكات" }
};

const productGrid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const filterButtons = [...document.querySelectorAll(".filter-tab")];
const searchInput = document.getElementById("site-search");
const activeSearch = document.getElementById("active-search");
const cart = loadCart();
let activeCategory = "All";
let activeBrand = "All";
let activeType = "All";
let searchTerm = "";
let currentPage = 1;
const productsPerPage = 24;
let toastTimer;
let currentLanguage = loadLanguage();

function loadLanguage() {
  try {
    return localStorage.getItem("ratoolatech-language") === "en" ? "en" : "ar";
  } catch (error) {
    console.warn("Could not read the saved language preference.", error);
    return "ar";
  }
}

function saveLanguage() {
  try {
    localStorage.setItem("ratoolatech-language", currentLanguage);
  } catch (error) {
    console.warn("Could not save the language preference.", error);
  }
}

function setTranslatedContent(selector, values) {
  const elements = [...document.querySelectorAll(selector)];
  const translationsForElements = Array.isArray(values) ? values : elements.map(() => values);
  elements.forEach((element, index) => {
    if (translationsForElements[index] !== undefined) element.innerHTML = translationsForElements[index];
  });
}

function setLeadingText(selector, values) {
  const elements = [...document.querySelectorAll(selector)];
  const translationsForElements = Array.isArray(values) ? values : elements.map(() => values);
  elements.forEach((element, index) => {
    if (translationsForElements[index] === undefined) return;
    const textNode = [...element.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    if (textNode) textNode.textContent = translationsForElements[index];
  });
}

function applyStaticTranslations() {
  const languageCopy = translations[currentLanguage];
  Object.entries(languageCopy).forEach(([selector, values]) => setTranslatedContent(selector, values));
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = currentLanguage === "ar" ? "RatoolaTech | التقنية والأمان" : "RatoolaTech | Technology, protected";
  document.getElementById("language-toggle").textContent = currentLanguage === "ar" ? "English" : "العربية";
  document.getElementById("language-toggle").setAttribute("aria-label", currentLanguage === "ar" ? "Switch to English" : "التبديل إلى العربية");
  document.getElementById("site-search").placeholder = currentLanguage === "ar" ? "ابحث عن كاميرا أو لابتوب أو إكسسوار..." : "Search cameras, laptops, accessories...";
  document.getElementById("site-search").setAttribute("aria-label", currentLanguage === "ar" ? "ابحث عن المنتجات" : "Search products");
  document.querySelector("#search-form label").textContent = currentLanguage === "ar" ? "ابحث عن المنتجات" : "Search products";
  document.getElementById("search-form").querySelector("button").setAttribute("aria-label", currentLanguage === "ar" ? "بحث" : "Search");
  document.getElementById("open-cart").setAttribute("aria-label", currentLanguage === "ar" ? "فتح سلة التسوق" : "Open shopping cart");
  document.getElementById("main-nav").setAttribute("aria-label", currentLanguage === "ar" ? "القائمة الرئيسية" : "Main navigation");
  document.querySelector(".filter-tabs").setAttribute("aria-label", currentLanguage === "ar" ? "تصفية المنتجات حسب الفئة" : "Filter products by category");
  document.getElementById("brand-select").setAttribute("aria-label", currentLanguage === "ar" ? "التصفية حسب العلامة التجارية" : "Filter by brand");
  document.getElementById("type-select").setAttribute("aria-label", currentLanguage === "ar" ? "التصفية حسب نوع المنتج" : "Filter by product type");
  document.getElementById("sort-select").setAttribute("aria-label", currentLanguage === "ar" ? "ترتيب المنتجات" : "Sort products");
  document.getElementById("catalog-pagination").setAttribute("aria-label", currentLanguage === "ar" ? "صفحات المنتجات" : "Product pages");
  document.getElementById("previous-page").textContent = currentLanguage === "ar" ? "السابق" : "← Previous";
  document.getElementById("next-page").textContent = currentLanguage === "ar" ? "التالي" : "Next →";
  document.getElementById("cart-drawer").setAttribute("aria-label", currentLanguage === "ar" ? "سلة التسوق" : "Shopping cart");
  document.getElementById("close-cart").setAttribute("aria-label", currentLanguage === "ar" ? "إغلاق السلة" : "Close cart");
  document.getElementById("close-modal").setAttribute("aria-label", currentLanguage === "ar" ? "إغلاق تفاصيل المنتج" : "Close product details");
  document.getElementById("menu-toggle").setAttribute("aria-label", currentLanguage === "ar" ? "فتح القائمة" : "Open navigation menu");
  document.querySelector(".social-links").setAttribute("aria-label", currentLanguage === "ar" ? "روابط التواصل الاجتماعي" : "Social media");
  document.querySelector('meta[name="description"]').content = currentLanguage === "ar"
    ? "RatoolaTech: كاميرات مراقبة وأنظمة أمن وأجهزة كمبيوتر وهواتف. تواصل واطلب عبر واتساب في مصر."
    : "RatoolaTech security cameras, CCTV systems, computers and mobile devices. Order by WhatsApp in Egypt.";
  const imageDescriptions = currentLanguage === "ar"
    ? ["كاميرا مراقبة منزلية", "كاميرا مراقبة خارجية", "لابتوب", "هاتف ذكي", "إكسسوارات تقنية", "كاميرا مراقبة", "مساحة عمل تقنية"]
    : ["Home security camera", "Outdoor security camera", "Laptop", "Smartphone", "Technology accessories", "Security camera", "Technology workspace"];
  [".hero-image-frame img", ".category-security img", ".category-computers img", ".category-mobile img", ".category-accessories img", ".offer-art img", ".about-image-wrap > img"]
    .forEach((selector, index) => { document.querySelector(selector).alt = imageDescriptions[index]; });
  setLeadingText("#contact-form .form-row label", currentLanguage === "ar" ? ["الاسم", "البريد الإلكتروني"] : ["Your name", "Email address"]);
  setLeadingText("#contact-form > label", currentLanguage === "ar" ? ["ما الذي يمكننا مساعدتك فيه؟", "رسالتك"] : ["What can we help with?", "Your message"]);
  setLeadingText("#newsletter-form label", currentLanguage === "ar" ? "بريدك الإلكتروني" : "Your email address");
  document.querySelector("#contact-form input[name='name']").placeholder = currentLanguage === "ar" ? "الاسم" : "Alex Morgan";
  document.querySelector("#contact-form input[name='email']").placeholder = currentLanguage === "ar" ? "name@example.com" : "alex@example.com";
  document.querySelector("#contact-form textarea").placeholder = currentLanguage === "ar" ? "اكتب رسالتك هنا..." : "Tell us a little more...";
  document.querySelector("#newsletter-email").placeholder = currentLanguage === "ar" ? "بريدك الإلكتروني" : "Your email address";
  const topicOptions = [...document.querySelector("#contact-form select[name='topic']").options];
  const topics = currentLanguage === "ar"
    ? ["اختر موضوعًا", "استشارة حول منتج", "مساعدة بخصوص طلب", "الاسترجاع والضمان", "موضوع آخر"]
    : ["Choose a topic", "Product advice", "Order support", "Returns and warranty", "Other"];
  topicOptions.forEach((option, index) => { option.textContent = topics[index]; });
  document.getElementById("empty-state").querySelector(".button").setAttribute("aria-label", languageCopy["#clear-filters"]);
  document.getElementById("current-year").textContent = new Date().getFullYear();
  renderFilterOptions();
}

function renderFilterOptions() {
  const brandSelect = document.getElementById("brand-select");
  const typeSelect = document.getElementById("type-select");
  const savedBrand = activeBrand;
  const savedType = activeType;
  const allBrands = [...new Set(products.map(product => product.brand))].sort((a, b) => a.localeCompare(b));
  const allTypes = [...new Set(products.map(product => product.type))].sort((a, b) => a.localeCompare(b));
  brandSelect.innerHTML = `<option value="All">${currentLanguage === "ar" ? "كل العلامات" : "All brands"}</option>${allBrands.map(brand => `<option value="${escapeHTML(brand)}">${escapeHTML(brand)}</option>`).join("")}`;
  typeSelect.innerHTML = `<option value="All">${currentLanguage === "ar" ? "كل أنواع المنتجات" : "All product types"}</option>${allTypes.map(type => {
    const product = products.find(item => item.type === type);
    return `<option value="${escapeHTML(type)}">${escapeHTML(currentLanguage === "ar" ? product.typeAr : type)}</option>`;
  }).join("")}`;
  brandSelect.value = allBrands.includes(savedBrand) || savedBrand === "All" ? savedBrand : "All";
  typeSelect.value = allTypes.includes(savedType) || savedType === "All" ? savedType : "All";
  activeBrand = brandSelect.value;
  activeType = typeSelect.value;
}

function localized(product, field) {
  return currentLanguage === "ar" ? (product[`${field}Ar`] || product[field]) : product[field];
}

function setLanguage(language) {
  if (language !== "ar" && language !== "en") return;
  currentLanguage = language;
  saveLanguage();
  applyStaticTranslations();
  renderProducts();
  renderCart();
  const modalProduct = document.querySelector("#product-detail-content [data-add]");
  if (modalProduct) openProductModal(modalProduct.dataset.add);
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("sentineltech-cart") || "[]");
    return Array.isArray(saved) ? saved.filter(item => products.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch (error) {
    console.warn("Could not read the saved cart.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("sentineltech-cart", JSON.stringify(cart));
  } catch (error) {
    console.warn("Could not save the cart in this browser.", error);
  }
}

function formatPrice(price) {
  const locale = currentLanguage === "ar" ? "ar-EG" : "en-EG";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0
  }).format(price);
}

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function getProductOrderMessage(product, quantity) {
  if (currentLanguage === "ar") {
    return `مرحبًا RatoolaTech، أريد الاستفسار عن/طلب:\n${localized(product, "name")}\nالعلامة التجارية: ${product.brand}\nالكمية: ${quantity}\nالسعر المعروض تجريبي (${formatPrice(product.price)}). يرجى تأكيد الموديل والسعر والتوفر والتوصيل.`;
  }
  return `Hello RatoolaTech, I'd like to ask about/order:\n${product.name}\nBrand: ${product.brand}\nQuantity: ${quantity}\nThe displayed price is illustrative (${formatPrice(product.price)}). Please confirm the exact model, price, availability, and delivery.`;
}

function getCartOrderMessage() {
  const lines = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    return product ? `${localized(product, "name")} × ${item.quantity} — ${formatPrice(product.price * item.quantity)}` : "";
  }).filter(Boolean);
  const total = cart.reduce((sum, item) => {
    const product = products.find(entry => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  return currentLanguage === "ar"
    ? `مرحبًا RatoolaTech، أريد طلب المنتجات التالية:\n${lines.join("\n")}\nالإجمالي المعروض تجريبي (${formatPrice(total)}). يرجى تأكيد الموديلات والأسعار والتوصيل.`
    : `Hello RatoolaTech, I'd like to order:\n${lines.join("\n")}\nThe displayed total is illustrative (${formatPrice(total)}). Please confirm the models, prices, and delivery.`;
}

function categoryLabel(category) {
  return categoryLabels[currentLanguage][category] || category;
}

function productCard(product) {
  const badge = product.badge ? `<span class="product-badge">${escapeHTML(localized(product, "badge"))}</span>` : "";
  const displayName = escapeHTML(localized(product, "name"));
  const displayType = escapeHTML(localized(product, "type"));
  const detailsLabel = currentLanguage === "ar" ? "عرض تفاصيل المنتج" : "View product details";
  const wishLabel = currentLanguage === "ar" ? "إضافة إلى المفضلة" : "Add to wishlist";
  const cartLabel = currentLanguage === "ar" ? "إضافة إلى السلة" : "Add to cart";
  const orderLabel = currentLanguage === "ar" ? "اطلب عبر واتساب" : "Order via WhatsApp";
  const priceLabel = currentLanguage === "ar" ? "سعر تجريبي" : "Sample price";
  const imageAlt = currentLanguage === "ar"
    ? `صورة توضيحية لفئة ${localized(product, "type")} وليست صورة للموديل المحدد`
    : `Illustrative ${product.type} category image, not the exact listed model`;
  return `
    <article class="product-card">
      <div class="product-image-wrap" data-product="${product.id}" tabindex="0" role="button" aria-label="${detailsLabel}: ${displayName}">
        <img src="${product.image}" alt="${escapeHTML(imageAlt)}" loading="lazy">
        ${badge}
        <button class="wishlist-button" type="button" aria-label="${wishLabel}: ${displayName}" aria-pressed="false">♡</button>
      </div>
      <div class="product-info">
        <span class="product-category">${escapeHTML(product.brand)} · ${categoryLabel(product.category)}</span>
        <a class="product-name" href="#product-${product.id}" data-product="${product.id}">${displayName}</a>
        <div class="product-type-label">${displayType}</div>
        <div class="product-price-row"><span><span class="product-price">${formatPrice(product.price)}</span><small class="sample-price-label">${priceLabel}</small></span>
          <button class="add-cart-button" type="button" data-add="${product.id}" aria-label="${cartLabel}: ${displayName}">+</button>
        </div>
        <a class="product-whatsapp-link" href="${whatsappUrl(getProductOrderMessage(product, 1))}" target="_blank" rel="noopener noreferrer">${orderLabel} <span aria-hidden="true">↗</span></a>
      </div>
    </article>`;
}

function getVisibleProducts() {
  const term = searchTerm.trim().toLowerCase();
  const selected = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesBrand = activeBrand === "All" || product.brand === activeBrand;
    const matchesType = activeType === "All" || product.type === activeType;
    const searchable = `${product.name} ${product.nameAr} ${product.brand} ${product.type} ${product.typeAr} ${product.category} ${product.description} ${product.descriptionAr}`.toLowerCase();
    const matchesSearch = !term || searchable.includes(term);
    return matchesCategory && matchesBrand && matchesType && matchesSearch;
  });
  const sort = document.getElementById("sort-select").value;
  if (sort === "price-low") selected.sort((a, b) => a.price - b.price);
  if (sort === "price-high") selected.sort((a, b) => b.price - a.price);
  if (sort === "rating") selected.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  return selected;
}

function renderProducts() {
  const visible = getVisibleProducts();
  const pageCount = Math.max(1, Math.ceil(visible.length / productsPerPage));
  currentPage = Math.min(currentPage, pageCount);
  const firstItem = visible.length ? ((currentPage - 1) * productsPerPage) + 1 : 0;
  const lastItem = Math.min(currentPage * productsPerPage, visible.length);
  productGrid.innerHTML = visible.slice(firstItem - 1, lastItem).map(productCard).join("");
  emptyState.hidden = visible.length > 0;
  document.getElementById("catalog-count").textContent = currentLanguage === "ar"
    ? `عرض ${firstItem}–${lastItem} من ${visible.length} منتج`
    : `Showing ${firstItem}–${lastItem} of ${visible.length} products`;
  const pagination = document.getElementById("catalog-pagination");
  pagination.hidden = visible.length <= productsPerPage;
  document.getElementById("previous-page").disabled = currentPage <= 1;
  document.getElementById("next-page").disabled = currentPage >= pageCount;
  document.getElementById("catalog-page-status").textContent = currentLanguage === "ar"
    ? `الصفحة ${currentPage} من ${pageCount}`
    : `Page ${currentPage} of ${pageCount}`;
  activeSearch.hidden = !searchTerm.trim();
  if (searchTerm.trim()) {
    activeSearch.innerHTML = currentLanguage === "ar"
      ? `نتائج البحث عن <strong>“${escapeHTML(searchTerm.trim())}”</strong> · ${visible.length} منتج`
      : `Showing results for <strong>“${escapeHTML(searchTerm.trim())}”</strong> · ${visible.length} product${visible.length === 1 ? "" : "s"}`;
  } else {
    activeSearch.textContent = "";
  }
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function setCategory(category) {
  activeCategory = category;
  currentPage = 1;
  filterButtons.forEach(button => button.classList.toggle("active", button.dataset.filter === category));
  renderProducts();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  saveCart();
  renderCart();
  showToast(currentLanguage === "ar" ? `تمت إضافة ${localized(product, "name")} إلى السلة` : `${product.name} added to your cart`);
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(entry => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  document.getElementById("cart-count").textContent = totalCount;
  document.getElementById("drawer-cart-count").textContent = `(${totalCount})`;
  document.getElementById("cart-subtotal").textContent = formatPrice(totalPrice);
  document.getElementById("checkout-button").href = cart.length ? whatsappUrl(getCartOrderMessage()) : "#";
  document.getElementById("cart-empty").hidden = cart.length > 0;
  document.getElementById("cart-summary").hidden = cart.length === 0;
  document.getElementById("cart-items").innerHTML = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return "";
    const name = escapeHTML(localized(product, "name"));
    return `<article class="cart-line">
      <img src="${product.image}" alt="${currentLanguage === "ar" ? "صورة توضيحية لفئة المنتج" : "Illustrative product category image"}">
      <div class="cart-line-info"><strong>${name}</strong><small>${formatPrice(product.price)} ${currentLanguage === "ar" ? "للقطعة" : "each"}</small>
        <div class="quantity-control"><button type="button" data-quantity="-1" data-id="${product.id}" aria-label="${currentLanguage === "ar" ? "تقليل الكمية" : "Decrease quantity"}">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-id="${product.id}" aria-label="${currentLanguage === "ar" ? "زيادة الكمية" : "Increase quantity"}">+</button></div>
      </div>
      <div class="cart-line-price">${formatPrice(product.price * item.quantity)}<br><button class="remove-item" type="button" data-remove="${product.id}">${currentLanguage === "ar" ? "حذف" : "Remove"}</button></div>
    </article>`;
  }).join("");
}

function changeQuantity(productId, amount) {
  const item = cart.find(entry => entry.id === productId);
  if (!item) return;
  if (!Number.isFinite(amount)) {
    cart.splice(cart.indexOf(item), 1);
    saveCart();
    renderCart();
    return;
  }
  item.quantity += amount;
  if (item.quantity <= 0) cart.splice(cart.indexOf(item), 1);
  saveCart();
  renderCart();
}

function setOverlay(open) {
  document.getElementById("overlay").classList.toggle("is-visible", open);
  document.body.classList.toggle("no-scroll", open);
}

function openCart() {
  closeProductModal();
  document.getElementById("cart-drawer").classList.add("is-open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "false");
  setOverlay(true);
  document.getElementById("close-cart").focus();
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("is-open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "true");
  const modalOpen = document.getElementById("product-modal").classList.contains("is-open");
  setOverlay(modalOpen);
}

function openProductModal(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  closeCart();
  const modal = document.getElementById("product-modal");
  const name = escapeHTML(localized(product, "name"));
  const description = escapeHTML(localized(product, "description"));
  const specs = currentLanguage === "ar" ? (product.specsAr || product.specs) : product.specs;
  const orderLabel = currentLanguage === "ar" ? "اطلب أو استفسر عبر واتساب" : "Order or ask on WhatsApp";
  const addLabel = currentLanguage === "ar" ? "أضف إلى السلة" : "Add to cart";
  const availability = currentLanguage === "ar" ? "يُرجى تأكيد التوفر عبر واتساب" : "Please confirm availability on WhatsApp";
  const detailsHeading = currentLanguage === "ar" ? "تفاصيل المنتج" : "Product details";
  const imageAlt = currentLanguage === "ar"
    ? `صورة توضيحية لفئة ${localized(product, "type")} وليست صورة للموديل المحدد`
    : `Illustrative ${product.type} category image, not the exact listed model`;
  const samplePrice = currentLanguage === "ar"
    ? "الصورة توضيحية للفئة فقط — السعر تجريبي، أكّد السعر النهائي عبر واتساب"
    : "Illustrative category image only; sample price — confirm the final price on WhatsApp";
  document.getElementById("product-detail-content").innerHTML = `
    <div class="detail-grid">
      <div class="detail-gallery">
        <img class="detail-main-image" id="detail-main-image" src="${product.images[0]}" alt="${escapeHTML(imageAlt)}">
        <div class="detail-thumbnails">${product.images.map((image, index) => `<button class="detail-thumbnail ${index === 0 ? "active" : ""}" type="button" data-image="${image}" aria-label="${currentLanguage === "ar" ? `عرض الصورة ${index + 1}` : `View product image ${index + 1}`}"><img src="${image}" alt=""></button>`).join("")}</div>
      </div>
      <div class="detail-info">
        <span class="product-category">${escapeHTML(product.brand)} · ${categoryLabel(product.category)}</span>
        <h2 id="modal-product-name">${name}</h2>
        <p class="detail-description">${description}</p>
        <div class="detail-price">${formatPrice(product.price)}</div>
        <p class="detail-sample-note">${samplePrice}</p>
        <div class="availability"><i></i> ${availability}</div>
        <h3>${detailsHeading}</h3>
        <ul class="spec-list">${Object.entries(specs).map(([label, value]) => `<li><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></li>`).join("")}</ul>
        <a class="button button-whatsapp detail-wa" href="${whatsappUrl(getProductOrderMessage(product, 1))}" target="_blank" rel="noopener noreferrer">${orderLabel} <span>↗</span></a>
        <button class="button button-secondary detail-add" type="button" data-add="${product.id}">${addLabel} <span>+</span></button>
      </div>
    </div>`;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  setOverlay(true);
  document.getElementById("close-modal").focus();
  history.replaceState(null, "", `#product-${product.id}`);
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  setOverlay(document.getElementById("cart-drawer").classList.contains("is-open"));
  if (location.hash.startsWith("#product-")) history.replaceState(null, "", "#products");
}

document.addEventListener("click", event => {
  const filter = event.target.closest("[data-filter]");
  if (filter) setCategory(filter.dataset.filter);

  const categoryLink = event.target.closest("[data-category-link], [data-nav-category], [data-offer-filter]");
  if (categoryLink) {
    const category = categoryLink.dataset.categoryLink || categoryLink.dataset.navCategory || categoryLink.dataset.offerFilter;
    if (category) setCategory(category);
  }

  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(addButton.dataset.add);

  const productTarget = event.target.closest("[data-product]");
  if (productTarget && !event.target.closest(".wishlist-button")) openProductModal(productTarget.dataset.product);

  const favorite = event.target.closest(".wishlist-button");
  if (favorite) {
    favorite.classList.toggle("is-favorite");
    favorite.setAttribute("aria-pressed", favorite.classList.contains("is-favorite"));
    favorite.textContent = favorite.classList.contains("is-favorite") ? "♥" : "♡";
    const added = favorite.classList.contains("is-favorite");
    showToast(currentLanguage === "ar" ? (added ? "تمت الإضافة إلى المفضلة" : "تمت الإزالة من المفضلة") : (added ? "Added to your wishlist" : "Removed from your wishlist"));
  }

  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) changeQuantity(quantityButton.dataset.id, Number(quantityButton.dataset.quantity));

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) changeQuantity(removeButton.dataset.remove, -Infinity);

  const thumbnail = event.target.closest("[data-image]");
  if (thumbnail) {
    document.getElementById("detail-main-image").src = thumbnail.dataset.image;
    document.querySelectorAll(".detail-thumbnail").forEach(button => button.classList.toggle("active", button === thumbnail));
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeProductModal();
    document.getElementById("main-nav").classList.remove("is-open");
    document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".product-image-wrap[role='button']")) {
    event.preventDefault();
    openProductModal(event.target.dataset.product);
  }
});

document.getElementById("search-form").addEventListener("submit", event => {
  event.preventDefault();
  searchTerm = searchInput.value;
  currentPage = 1;
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", () => {
  if (!searchInput.value.trim()) {
    searchTerm = "";
    currentPage = 1;
    renderProducts();
  }
});
document.getElementById("sort-select").addEventListener("change", () => {
  currentPage = 1;
  renderProducts();
});
document.getElementById("brand-select").addEventListener("change", event => {
  activeBrand = event.currentTarget.value;
  currentPage = 1;
  renderProducts();
});
document.getElementById("type-select").addEventListener("change", event => {
  activeType = event.currentTarget.value;
  currentPage = 1;
  renderProducts();
});
document.getElementById("previous-page").addEventListener("click", () => {
  if (currentPage > 1) currentPage -= 1;
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("next-page").addEventListener("click", () => {
  const pageCount = Math.ceil(getVisibleProducts().length / productsPerPage);
  if (currentPage < pageCount) currentPage += 1;
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("language-toggle").addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});
document.getElementById("view-all-link").addEventListener("click", () => {
  setCategory("All");
  activeBrand = "All";
  activeType = "All";
  currentPage = 1;
  renderFilterOptions();
  searchTerm = "";
  searchInput.value = "";
  renderProducts();
});
document.getElementById("clear-filters").addEventListener("click", () => {
  setCategory("All");
  activeBrand = "All";
  activeType = "All";
  currentPage = 1;
  renderFilterOptions();
  searchTerm = "";
  searchInput.value = "";
  renderProducts();
});
document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
document.getElementById("close-modal").addEventListener("click", closeProductModal);
document.getElementById("overlay").addEventListener("click", () => { closeCart(); closeProductModal(); });
document.getElementById("continue-shopping").addEventListener("click", () => { closeCart(); document.getElementById("products").scrollIntoView({ behavior: "smooth" }); });
document.getElementById("continue-shopping-bottom").addEventListener("click", closeCart);

document.getElementById("menu-toggle").addEventListener("click", event => {
  const nav = document.getElementById("main-nav");
  const isOpen = nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  event.currentTarget.setAttribute("aria-label", currentLanguage === "ar"
    ? (isOpen ? "إغلاق القائمة" : "فتح القائمة")
    : (isOpen ? "Close navigation menu" : "Open navigation menu"));
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  document.getElementById("main-nav").classList.remove("is-open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
}));

document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("form-feedback").textContent = currentLanguage === "ar"
    ? "هذا النموذج تجريبي ولا يرسل الرسائل. للطلب أو الاستفسار، تواصل معنا عبر واتساب."
    : "This demo form does not send messages. For orders or questions, contact us on WhatsApp.";
  event.currentTarget.reset();
});
document.getElementById("newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("newsletter-feedback").textContent = currentLanguage === "ar"
    ? "القائمة البريدية غير مفعّلة في هذه النسخة التجريبية."
    : "The mailing list is not connected in this demo.";
  event.currentTarget.reset();
});

applyStaticTranslations();
renderProducts();
renderCart();

if (location.hash.startsWith("#product-")) {
  const productId = location.hash.slice("#product-".length);
  if (products.some(product => product.id === productId)) openProductModal(productId);
}
