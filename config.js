// Ekiz Digital — Marka, İletişim, 2026 Piyasa Kıyaslı Fiyat & İçerik Ayarları
// Marka adını, fiyatları, WhatsApp numarasını veya Instagram hesabını tek noktadan yönetebilirsiniz.

window.AGENCY_CONFIG = {
  brandName: "Ekiz Digital",
  brandMark: "ED",
  tagline: "Antalya Web Tasarım & Dijital Vitrin Stüdyosu",
  siteUrl: "https://ilkekizm07.github.io/ekiz-digital/",
  phoneDisplay: "0539 649 84 38",
  phoneHref: "+905396498438",
  whatsappNumber: "905396498438",
  instagramHandle: "@ilkekizm07",
  instagramUrl: "https://instagram.com/ilkekizm07",
  email: "ioa05832@gmail.com",
  formEndpoint: "https://formsubmit.co/ajax/ioa05832@gmail.com",
  location: "Antalya (Muratpaşa, Lara, Konyaaltı) & Tüm Türkiye",
  depositRatio: 0.50,
  includedRevisions: 2,
  // İsteğe bağlı: Shopier / iyzico ödeme linki eklediğinizde kartla ödeme butonu otomatik görünür
  shopierLinks: {
    vitrin: "",
    pro: "",
    vip: ""
  }
};

window.PACKAGES = [
  {
    id: "vitrin",
    name: "Başlangıç Vitrin",
    badge: "Hızlı Başlangıç",
    featured: false,
    price: 5900,
    oldPrice: 8500,
    delivery: "2 – 3 İş Günü",
    summary: "Instagram'dan ve Google'dan gelen müşteriyi güvenle karşılayan, 95+ mobil hızlı ve modern tek sayfa işletme sitesi.",
    idealFor: "Kuaför, kafe, diyetisyen, avukat, emlak danışmanı, yerel esnaf",
    features: [
      "Markanıza özel sıfırdan modern tek sayfa tasarım (hazır şablon değil)",
      "%100 mobil, 5G uyumlu & Core Web Vitals hız optimizasyonu",
      "Siteden direkt form + WhatsApp + Instagram + tek tık arama",
      "Google Haritalar konum, yol tarifi & temel yerel SEO kurulumu",
      "Ücretsiz SSL güvenlik sertifikası & %100 müşteri adına domain sahipliği",
      "2 tur ücretsiz revize • Aylık sunucu (hosting) kirası 0 ₺"
    ]
  },
  {
    id: "pro",
    name: "Pro İşletme & Sipariş",
    badge: "En Çok Tercih Edilen",
    featured: true,
    price: 11900,
    oldPrice: 16500,
    delivery: "4 – 5 İş Günü",
    summary: "Ürünlerini veya hizmetlerini fiyatlarıyla sergileyip doğrudan siteden, WhatsApp'tan veya kart linkiyle komisyonsuz sipariş/randevu almak isteyenler için.",
    idealFor: "Çiçekçi, restoran & QR menü, butik, oto servis, güzellik merkezi",
    features: [
      "Başlangıç paketindeki tüm özellikler dahil",
      "Fiyatlı & kategorili interaktif ürün / hizmet / QR menü kataloğu",
      "Çok kanallı sipariş: Siteden Direkt + WhatsApp Fişi + Instagram + Kart Linki",
      "İnteraktif fiyat hesaplayıcı, sepet veya saatli online randevu modülü",
      "Google Search Console & Antalya/bölge odaklı teknik SEO altyapısı",
      "Teslim sonrası 30 gün ücretsiz metin, fiyat & fotoğraf güncellemesi"
    ]
  },
  {
    id: "vip",
    name: "Kurumsal & Çok Dilli VIP",
    badge: "Turizm, Klinik & Kurumsal",
    featured: false,
    price: 21900,
    oldPrice: 29500,
    delivery: "7 – 10 İş Günü",
    summary: "Yerli ve yabancı misafirlere, sağlık turizmine veya yüksek prestijli markalara hitap eden çok dilli, tam donanımlı dijital merkez.",
    idealFor: "Butik otel, villa kiralama, diş & estetik klinik, rent-a-car, kurumsal firmalar",
    features: [
      "Pro paketindeki tüm özellikler dahil",
      "Çoklu dil altyapısı (TR / EN / DE / RU dil seçici & SEO uyumu)",
      "Kolay fiyat & içerik güncelleme yapısı + kurumsal e-posta kurulum desteği",
      "İşletmeye özel 8 adet stüdyo kalitesinde özgün görsel prodüksiyon",
      "Google İşletme Profili (Haritalar) & yerel SEO üst sıra optimizasyonu",
      "60 gün öncelikli WhatsApp teknik destek & özel alan adı bağlantısı"
    ]
  }
];

window.SECTORS = [
  { id: "cicekci", label: "Çiçekçi & Hediye / Butik", icon: "🌹" },
  { id: "restoran", label: "Restoran, Kafe & Pastane", icon: "☕" },
  { id: "guzellik", label: "Kuaför, Güzellik & Estetik", icon: "✨" },
  { id: "klinik", label: "Klinik, Diş & Sağlık", icon: "🩺" },
  { id: "turizm", label: "Otel, Villa & Turizm", icon: "🏖️" },
  { id: "oto", label: "Oto Servis, Yıkama & Galeri", icon: "🚘" },
  { id: "ofis", label: "Avukat, Emlak & Danışmanlık", icon: "🏛️" },
  { id: "diger", label: "Diğer / Kişisel Marka", icon: "🚀" }
];

window.SECTOR_SOLUTIONS = [
  {
    id: "cicekci",
    tab: "🌹 Çiçekçi & Butik",
    title: "Aracı Komisyonu Olmadan Siteden & WhatsApp'tan Sipariş",
    desc: "Müşteri buketini, boyutunu, çikolatasını ve kart notunu sitenizden seçer; ister doğrudan siteden sipariş oluşturur ister WhatsApp/Instagram'dan iletir.",
    points: ["Fiyatlı & kategorili fotoğraf vitrini", "İlçe bazlı teslimat ücreti hesaplama", "Siteden direkt sipariş + WhatsApp + Kart linki", "Gönderim öncesi fotoğraf onay akışı"],
    recommendedPkg: "pro"
  },
  {
    id: "restoran",
    tab: "☕ Restoran & Kafe",
    title: "Yıllık Aboneliksiz, Işık Hızında QR Menü & Rezervasyon",
    desc: "Her yıl 5.000 – 10.000 ₺ QR menü aboneliği ödemeyin. Tek taramada açılan fotoğraflı dijital menü, çok dilli turist desteği ve doğrudan masa rezervasyonu tek seferlik kurulumla sizin olur.",
    points: ["Masa QR kodları baskıya hazır teslim", "Türkçe + İngilizce / Rusça / Almanca menü", "Tek tıkla Google yorum artırma linki", "Günlük kampanya & şefin önerisi alanı"],
    recommendedPkg: "pro"
  },
  {
    id: "guzellik",
    tab: "✨ Kuaför & Güzellik",
    title: "Instagram Takipçisini Anında Randevuya Çevirin",
    desc: "DM'de 'Fiyat nedir?' sorusuna tek tek cevap vermek yerine şeffaf hizmet listesi, galeri ve saatli doğrudan / WhatsApp randevu sistemi.",
    points: ["Hizmet & paket fiyat tablosu", "Uzman / ekip tanıtım kartları", "Tarih ve saat seçmeli online randevu", "Instagram reklamlarına tam uyumlu vitrin"],
    recommendedPkg: "vitrin"
  },
  {
    id: "klinik",
    tab: "🩺 Klinik & Sağlık",
    title: "Güven Veren Kurumsal Sağlık & Sağlık Turizmi Vitrini",
    desc: "Yerli ve yabancı hastalar için doktor/tedavi tanıtımı, mevzuata uygun sade güven mimarisi, çok dilli sayfa yapısı ve hızlı ön görüşme formu.",
    points: ["TR / EN / DE / RU çok dilli yapı", "Tedavi & branş detaylı açıklamaları", "Google Haritalar + konum + hızlı arama", "Yüksek güven veren minimalist tasarım"],
    recommendedPkg: "vip"
  },
  {
    id: "oto",
    tab: "🚘 Oto Servis & Esnaf",
    title: "Bölgenizde Google'dan Gelen Hazır Müşteriyi Yakalayın",
    desc: "Bakım paketleri, ekspertiz/seramik/PPF fiyat aralığı, anlık online/WhatsApp fiyat teklifi ve tek tıkla yol tarifi.",
    points: ["Hizmet bazlı net fiyat / teklif formu", "Araç modeli & işlem seçerek hızlı talep", "Yol tarifi + 7/24 acil yol yardım butonu", "Müşteri yorumları & çalışma saatleri"],
    recommendedPkg: "pro"
  },
  {
    id: "turizm",
    tab: "🏖️ Otel, Villa & Turizm",
    title: "Acente Komisyonundan Kurtaran 4 Dilli Direkt Rezervasyon",
    desc: "Antalya'daki odalarınızı, villalarınızı, turlarınızı veya araç filonuzu yabancı misafirlere kendi dilinde sunun; direkt siteden veya WhatsApp'tan komisyonsuz rezervasyon alın.",
    points: ["Çok dilli oda / tur / araç kataloğu", "Giriş-çıkış tarihli hızlı fiyat talebi", "Havalimanı transfer & konum rehberi", "Aylık 0 ₺ sunucu masrafıyla kesintisiz yayın"],
    recommendedPkg: "vip"
  }
];

window.WIZARD_ADDONS = [
  {
    id: "multilang",
    name: "Çoklu Dil Desteği (TR / EN / RU / DE)",
    desc: "Antalya turizmi ve yabancı müşteriler için eksiksiz dil seçici",
    price: 3500,
    monthly: false
  },
  {
    id: "qrmenu",
    name: "QR Menü veya Saatli Online Randevu Modülü",
    desc: "Yıllık kirası olmayan hızlı dijital menü veya randevu formu",
    price: 2000,
    monthly: false
  },
  {
    id: "visuals",
    name: "8 Adet Özel Stüdyo Görsel Prodüksiyon",
    desc: "Profesyonel fotoğrafınız yoksa markanıza özel lüks görseller",
    price: 2000,
    monthly: false
  },
  {
    id: "seo",
    name: "Google Haritalar & Yerel SEO Kurulumu",
    desc: "Google İşletme Profili + Search Console + yerel arama optimizasyonu",
    price: 1500,
    monthly: false
  },
  {
    id: "domain",
    name: ".com.tr / .com Alan Adı + Kurumsal E-posta Yönlendirme",
    desc: "İlk yıl müşteri adına alan adı tescili ve DNS / HTTPS bağlantısı",
    price: 850,
    monthly: false
  },
  {
    id: "care",
    name: "Opsiyonel Aylık Bakım, Fiyat & Kampanya Güncelleme",
    desc: "Zorunlu değil — her ay dilediğiniz menü/fiyat/fotoğraf değişikliğini biz yapalım",
    price: 950,
    monthly: true
  }
];

window.PORTFOLIO = [
  {
    id: "gungor-baba",
    title: "Güngör Baba Çiçekçilik",
    sector: "Çiçekçi & E-Katalog • Antalya",
    filter: "live",
    type: "live",
    badge: "● Canlı Yayın",
    image: "assets/images/portfolio-florist.jpg",
    domainTag: "Canlı Test Edilebilir",
    description: "8 özel stüdyo görselli katalog, boyut/çikolata özelleştirme, interaktif 'Kendi Buketini Tasarla' hesaplayıcısı ve otomatik sipariş fişi.",
    liveUrl: "https://ilkekizm07.github.io/gungor-baba-cicekcilik/",
    tags: ["Pro Paket", "Canlı Sepet", "Buket Hesaplayıcı"]
  },
  {
    id: "akdeniz-cafe",
    title: "Akdeniz Artisan Cafe & QR Menü",
    sector: "Yeme-İçme & Dijital Menü • Antalya",
    filter: "commerce",
    type: "concept",
    badge: "Sektör Örneği",
    image: "assets/images/concept-cafe.jpg",
    domainTag: "akdenizcafe.com.tr",
    description: "Yıllık QR menü abonelik ücreti olmadan anında açılan fotoğraflı dijital menü, masa rezervasyonu, çok dilli menü geçişi ve Google yorum linki.",
    presetSector: "restoran",
    presetPackage: "pro",
    presetAddons: ["qrmenu"],
    tags: ["0 ₺/Yıl QR Menü", "Rezervasyon", "Hızlı Mobil"]
  },
  {
    id: "nova-clinic",
    title: "Nova Estetik & Diş Kliniği",
    sector: "Sağlık Turizmi & Klinik • Antalya",
    filter: "service",
    type: "concept",
    badge: "Sektör Örneği",
    image: "assets/images/concept-clinic.jpg",
    domainTag: "novaklinik.com.tr",
    description: "Güven veren minimalist mimari, tedavi açıklamaları, TR/EN/DE/RU çoklu dil seçeneği ve doğrudan / WhatsApp ön muayene randevusu.",
    presetSector: "klinik",
    presetPackage: "vip",
    presetAddons: ["multilang", "seo"],
    tags: ["4 Dil", "Online Randevu", "Sağlık Turizmi"]
  },
  {
    id: "apex-auto",
    title: "Apex Auto Detailing & Servis",
    sector: "Otomotiv, Seramik & Bakım",
    filter: "service",
    type: "concept",
    badge: "Sektör Örneği",
    image: "assets/images/concept-auto.jpg",
    domainTag: "apexdetailing.com.tr",
    description: "Araç segmentine göre anlık seramik/PPF fiyat hesaplayıcı, işlem öncesi-sonrası vitrini, konum ve tek tıkla servis randevusu.",
    presetSector: "oto",
    presetPackage: "pro",
    presetAddons: ["seo"],
    tags: ["Fiyat Hesaplayıcı", "Oto Servis", "Yerel SEO"]
  },
  {
    id: "velvet-boutique",
    title: "Velvet Giyim & Aksesuar Butik",
    sector: "Moda, Butik & Online Satış",
    filter: "commerce",
    type: "concept",
    badge: "Sektör Örneği",
    image: "assets/images/concept-boutique.jpg",
    domainTag: "velvetbutik.com.tr",
    description: "Beden/renk seçmeli şık mağaza kataloğu, siteden direkt sipariş + Shopier kredi kartı/taksit linki ve Instagram biyografi entegrasyonu.",
    presetSector: "cicekci",
    presetPackage: "pro",
    presetAddons: ["visuals"],
    tags: ["E-Katalog", "Kartla Ödeme", "Instagram Uyumlu"]
  },
  {
    id: "med-villa",
    title: "Azure Butik Otel & Villa Kiralama",
    sector: "Turizm, Otel & Direkt Rezervasyon",
    filter: "service",
    type: "concept",
    badge: "Sektör Örneği",
    image: "assets/images/concept-hotel.jpg",
    domainTag: "azurevillaantalya.com",
    description: "Acente komisyonunu ortadan kaldıran 4 dilli oda/villa vitrini, giriş-çıkış tarihli hızlı rezervasyon formu ve havalimanı yol rehberi.",
    presetSector: "turizm",
    presetPackage: "vip",
    presetAddons: ["multilang", "domain"],
    tags: ["4 Dil (TR/EN/DE/RU)", "Direkt Rezervasyon", "VIP"]
  }
];

window.FAQS = [
  {
    q: "Siteyi yaptırdıktan sonra her ay sunucu (hosting) kirası veya yıllık yüksek yenileme ödeyecek miyim?",
    a: "Hayır! Geleneksel ajansların ve kiralık sistemlerin (Wix, QR menü SaaS vb.) her yıl 3.500 – 10.000 ₺ yenileme ücretinin aksine sitenizi modern küresel statik altyapıda yayınlıyoruz. Aylık barındırma kirası 0 ₺'dir. Yalnızca kendi özel alan adınız (.com.tr / .com) için yılda bir kez alan adı sağlayıcınıza standart tescil yenilemesi ödersiniz."
  },
  {
    q: "Alan adı (domain) ve kaynak kodları kimin adına oluyor? Sonradan başka yere taşıyabilir miyim?",
    a: "%100 sizin adınıza! Piyasadaki bazı firmalar gibi alan adınızı kendi üzerimize kilitlemiyoruz. Domain tamamen sizin veya şirketinizin hesabına tescil edilir, site dosyalarınız ve kaynak kodlarınız teslim edilir."
  },
  {
    q: "Fiyatlar neden geleneksel Antalya ajanslarına göre bu kadar avantajlı? Kaliteden mi kısılıyor?",
    a: "Kesinlikle hayır — aksine geleneksel ajanslardaki ağır, yavaş ve güvenlik açığı dolu hazır WordPress temaları yerine el yapımı, hafif, 95+ mobil hızlı modern kodlama kullanıyoruz. Büyük ofis kirası ve aracı ekip maliyetleri olmadığı için aynı stüdyo kalitesini yarı fiyatına ve 3–6 hafta yerine 2–5 günde teslim edebiliyoruz."
  },
  {
    q: "İnsanlar siteden nasıl sipariş verecek veya randevu alacak? Sadece WhatsApp mı var?",
    a: "Tüm kanallar tek sitede birleşir: Müşteriniz isterse WhatsApp'a hiç gitmeden doğrudan sitenizdeki sipariş/randevu formunu doldurup talebini anında e-postanıza düşürebilir; isterse tek tıkla WhatsApp veya Instagram DM'den yazabilir. Arzu ederseniz Shopier / iyzico bağlantısıyla kredi kartı ve taksitli online ödeme de ekliyoruz."
  },
  {
    q: "Ödeme nasıl işliyor? Görmeden ödeme yapmaktan çekiniyorum.",
    a: "Sıfır riskle çalışıyoruz: Önce işletmenize özel tek sayfalık ön taslağı 24 saat içinde ücretsiz hazırlayıp telefonunuza gönderiyoruz. Beğenip başlamaya karar verirseniz %50 başlangıç ödemesiyle tam kurulumu yapıyoruz; kalan %50 ödeme ancak bitmiş siteyi kontrol edip onayladıktan sonra alınır."
  },
  {
    q: "Google'da ve Google Haritalar'da üst sıralarda çıkmam için ne yapıyorsunuz?",
    a: "Tüm sitelerimizi temiz semantik HTML5, yüksek mobil hız (Core Web Vitals), SSL, Open Graph ve bölgesel SEO (Antalya / ilçe + sektör anahtar kelimeleri) standartlarıyla kuruyoruz. Pro ve VIP paketlerde Google Search Console ve Google İşletme Profili (Haritalar) kurulumunu da destekliyoruz."
  },
  {
    q: "Site bittikten sonra fiyat veya fotoğraf değiştirmek istersem ne olacak?",
    a: "Pro pakette ilk 30 gün, VIP pakette ilk 60 gün küçük metin/fiyat/görsel güncellemeleri ücretsizdir. Sonrasında isterseniz opsiyonel aylık bakım desteğimizle her ay limitsiz güncelleme alabilir, isterseniz tek seferlik küçük revize talep edebilir veya kolay yapılandırma dosyasından kendiniz değiştirebilirsiniz."
  }
];
