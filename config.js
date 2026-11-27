// Ekiz Digital — Marka, İletişim & Fiyat Ayarları
// Marka adını, fiyatları, WhatsApp numarasını veya Instagram hesabını sadece buradan değiştirebilirsiniz.

window.AGENCY_CONFIG = {
  brandName: "Ekiz Digital",
  brandMark: "ED",
  tagline: "Web Tasarım & Dijital Vitrin Stüdyosu",
  siteUrl: "https://ilkekizm07.github.io/ekiz-digital/",
  phoneDisplay: "0539 649 84 38",
  phoneHref: "+905396498438",
  whatsappNumber: "905396498438",
  instagramHandle: "@ilkekizm07",
  instagramUrl: "https://instagram.com/ilkekizm07",
  email: "ioa05832@gmail.com",
  formEndpoint: "https://formsubmit.co/ajax/ioa05832@gmail.com",
  location: "Antalya & Tüm Türkiye (Online Hizmet)",
  depositRatio: 0.50,
  includedRevisions: 2,
  // İsteğe bağlı: Shopier kredi kartı ödeme linkleri eklediğinizde kartla ödeme butonu otomatik aktif olur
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
    price: 3900,
    oldPrice: 5500,
    delivery: "2 – 3 Gün",
    summary: "Instagram'dan ve Google'dan gelen müşteriyi güvenle karşılayan, hızlı ve şık tek sayfa işletme sitesi.",
    idealFor: "Kuaför, kafe, diyetisyen, avukat, emlak danışmanı, yerel esnaf",
    features: [
      "Özel, sıfırdan modern tek sayfa tasarım",
      "%100 mobil & 5G telefon uyumlu ekran",
      "Siteden direkt form + WhatsApp + Instagram + Arama yönlendirmesi",
      "Google Haritalar konum & yol tarifi entegrasyonu",
      "Ücretsiz SSL güvenlik sertifikası & hızlı yayın",
      "2 tur ücretsiz revize • Aylık sunucu kirası YOK"
    ]
  },
  {
    id: "pro",
    name: "Pro İşletme & Sipariş",
    badge: "En Çok Tercih Edilen",
    featured: true,
    price: 7900,
    oldPrice: 11500,
    delivery: "4 – 5 Gün",
    summary: "Ürünlerini veya hizmetlerini fiyatlarıyla sergilemek ve doğrudan siteden, WhatsApp'tan veya Instagram'dan sipariş/randevu almak isteyenler için.",
    idealFor: "Çiçekçi, restoran & QR menü, butik, oto servis, güzellik merkezi",
    features: [
      "Başlangıç paketindeki tüm özellikler dahil",
      "Fiyatlı & kategorili interaktif ürün/hizmet kataloğu",
      "Çok kanallı sipariş: Siteden Direkt + WhatsApp + Instagram + Kredi Kartı Linki",
      "İnteraktif fiyat hesaplayıcı veya QR Menü / Randevu modülü",
      "Google arama uyumlu temel SEO kurulumu",
      "Teslim sonrası 1 ay ücretsiz metin & fiyat güncellemesi"
    ]
  },
  {
    id: "vip",
    name: "Kurumsal & Çok Dilli VIP",
    badge: "Turizm & Kurumsal",
    featured: false,
    price: 14900,
    oldPrice: 21000,
    delivery: "7 – 10 Gün",
    summary: "Yabancı turistlere, kurumsal müşterilere veya yüksek prestijli markalara hitap eden tam donanımlı dijital vitrin.",
    idealFor: "Otel, klinik, estetik/diş merkezi, rent-a-car, ihracat & kurumsal firmalar",
    features: [
      "Pro paketindeki tüm özellikler dahil",
      "Çoklu dil desteği (TR / EN / DE / RU seçenekleri)",
      "Canlı fiyat & içerik güncelleme paneli altyapısı",
      "İşletmeye özel 8 adet stüdyo kalitesinde görsel prodüksiyon",
      "Google Haritalar & İşletme Profili optimizasyon desteği",
      "Öncelikli teknik destek & özel alan adı bağlantısı"
    ]
  }
];

window.SECTORS = [
  { id: "cicekci", label: "Çiçekçi & Hediye / Butik", icon: "🌹" },
  { id: "restoran", label: "Restoran, Kafe & Pastane", icon: "☕" },
  { id: "guzellik", label: "Kuaför, Güzellik & Estetik", icon: "✨" },
  { id: "klinik", label: "Klinik, Diş & Sağlık", icon: "🩺" },
  { id: "turizm", label: "Otel, Pansiyon & Turizm", icon: "🏖️" },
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
    title: "Işık Hızında QR Menü & Masa Rezervasyonu",
    desc: "PDF indirten yavaş menüler yerine tek taramada açılan fotoğraflı dijital menü, çok dilli turist desteği ve doğrudan masa rezervasyonu.",
    points: ["Masa QR kodu hazır teslim", "Türkçe + İngilizce / Rusça / Almanca menü", "Tek tıkla Google yorum artırma linki", "Günlük kampanya & şefin önerisi alanı"],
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
    title: "Güven Veren Kurumsal Sağlık & Turizm Vitrini",
    desc: "Yerli ve yabancı hastalar için doktor/tedavi tanıtımı, çok dilli sayfa yapısı ve hızlı ön görüşme formu.",
    points: ["TR / EN / DE / RU çok dilli yapı", "Tedavi & branş detaylı açıklamaları", "Google Haritalar + konum + hızlı arama", "Yüksek güven veren minimalist tasarım"],
    recommendedPkg: "vip"
  },
  {
    id: "oto",
    tab: "🚘 Oto Servis & Esnaf",
    title: "Bölgenizde Google'dan Gelen Hazır Müşteriyi Yakalayın",
    desc: "Bakım paketleri, ekspertiz/detaylı temizlik fiyat aralığı, anlık online/WhatsApp fiyat teklifi ve tek tıkla yol tarifi.",
    points: ["Hizmet bazlı net fiyat / teklif formu", "Araç modeli & işlem seçerek hızlı talep", "Yol tarifi + 7/24 acil yol yardım butonu", "Müşteri yorumları & çalışma saatleri"],
    recommendedPkg: "vitrin"
  },
  {
    id: "turizm",
    tab: "🏖️ Otel & Turizm",
    title: "Booking / Acente Komisyonundan Kurtaran Direkt Rezervasyon",
    desc: "Odalarınızı, turlarınızı veya araç filonuzu yabancı misafirlere kendi dilinde sunun, direkt siteden veya WhatsApp'tan rezervasyon alın.",
    points: ["Çok dilli oda / tur / araç kataloğu", "Giriş-çıkış tarihli hızlı fiyat talebi", "Havalimanı transfer & konum rehberi", "Aylık 0 ₺ sunucu masrafıyla kesintisiz yayın"],
    recommendedPkg: "vip"
  }
];

window.WIZARD_ADDONS = [
  {
    id: "multilang",
    name: "Çoklu Dil Desteği (TR / EN / RU / DE)",
    desc: "Yabancı müşteriler ve turistler için eksiksiz dil seçici",
    price: 2500,
    monthly: false
  },
  {
    id: "qrmenu",
    name: "QR Menü veya Online Randevu Modülü",
    desc: "Masanızda okutulan hızlı dijital menü veya saatli randevu formu",
    price: 1500,
    monthly: false
  },
  {
    id: "visuals",
    name: "8 Adet Özel Stüdyo Görsel Prodüksiyon",
    desc: "Profesyonel fotoğrafınız yoksa markanıza özel lüks görseller",
    price: 1500,
    monthly: false
  },
  {
    id: "seo",
    name: "Google Haritalar & Yerel SEO Paketi",
    desc: "Bölgenizdeki aramalarda öne çıkmanız için teknik optimizasyon",
    price: 1000,
    monthly: false
  },
  {
    id: "domain",
    name: ".com.tr Alan Adı + Profesyonel Bağlantı",
    desc: "İlk yıl alan adı tescili ve DNS / HTTPS kurulumu dahil",
    price: 500,
    monthly: false
  },
  {
    id: "care",
    name: "Aylık Bakım, Fiyat & Kampanya Güncelleme",
    desc: "Zorunlu değil — her ay dilediğiniz fiyat/fotoğraf değişikliğini biz yapalım",
    price: 750,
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
    description: "8 özel stüdyo görselli katalog, boyut/çikolata özelleştirme, interaktif 'Kendi Buketini Tasarla' hesaplayıcısı ve otomatik sipariş fişi.",
    liveUrl: "https://ilkekizm07.github.io/gungor-baba-cicekcilik/",
    tags: ["Pro Paket", "Canlı Sepet", "Buket Hesaplayıcı"]
  },
  {
    id: "akdeniz-cafe",
    title: "Akdeniz Artisan Cafe & QR Menü",
    sector: "Yeme-İçme & Dijital Menü",
    filter: "commerce",
    type: "concept",
    badge: "Sektör Örneği",
    image: "assets/images/concept-cafe.jpg",
    description: "Telefonla anında açılan fotoğraflı QR menü, masa rezervasyonu, çok dilli menü geçişi ve tek tıkla Google yorum yönlendirmesi.",
    presetSector: "restoran",
    presetPackage: "pro",
    presetAddons: ["qrmenu"],
    tags: ["QR Menü", "Rezervasyon", "Hızlı Mobil"]
  },
  {
    id: "nova-clinic",
    title: "Nova Estetik & Diş Kliniği",
    sector: "Sağlık, Klinik & Turizm",
    filter: "service",
    type: "concept",
    badge: "Sektör Örneği",
    image: "assets/images/concept-clinic.jpg",
    description: "Güven veren minimalist mimari, tedavi açıklamaları, TR/EN/DE çoklu dil seçeneği ve doğrudan / WhatsApp ön muayene randevusu.",
    presetSector: "klinik",
    presetPackage: "vip",
    presetAddons: ["multilang", "seo"],
    tags: ["Çoklu Dil", "Online Randevu", "Kurumsal"]
  },
  {
    id: "apex-auto",
    title: "Apex Auto Detailing & Servis",
    sector: "Otomotiv, Seramik & Bakım",
    filter: "service",
    type: "concept",
    badge: "Sektör Örneği",
    mockup: {
      theme: "auto",
      url: "apexdetailing.com.tr",
      eyebrow: "ANTALYA • PPF & SERAMİK KAPLAMA",
      headline: "Aracınız İçin Fabrika Çıkışı Koruma.",
      pills: ["Seramik • 12.500 ₺", "PPF Kaplama", "Online Randevu"],
      cta: "Araç Seç & Fiyat Al →"
    },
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
    mockup: {
      theme: "boutique",
      url: "velvetbutik.com.tr",
      eyebrow: "YENİ SEZON KOLEKSİYON",
      headline: "Zamansız Parçalar, Hızlı Sipariş.",
      pills: ["Beden Seçici", "Kartla Ödeme", "Instagram Shop"],
      cta: "Sepete Ekle • 1.890 ₺"
    },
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
    mockup: {
      theme: "hotel",
      url: "azurevillaantalya.com",
      eyebrow: "TR • EN • DE • RU",
      headline: "Akdeniz'de Komisyonsuz Direkt Tatil.",
      pills: ["Tarih Seçici", "4 Dil Desteği", "Transfer Dahil"],
      cta: "Müsaitlik & Fiyat Sor →"
    },
    description: "Acente komisyonunu ortadan kaldıran 4 dilli oda/villa vitrini, giriş-çıkış tarihli hızlı rezervasyon formu ve havalimanı yol rehberi.",
    presetSector: "turizm",
    presetPackage: "vip",
    presetAddons: ["multilang", "domain"],
    tags: ["4 Dil (TR/EN/DE/RU)", "Direkt Rezervasyon", "VIP"]
  }
];

window.FAQS = [
  {
    q: "Siteyi yaptırdıktan sonra her ay sunucu (hosting) kirası ödeyecek miyim?",
    a: "Hayır! Geleneksel ajansların aksine sitenizi modern, küresel ve ultra hızlı altyapı üzerine kuruyoruz. Aylık barındırma masrafı 0 ₺'dir. Sadece isterseniz kendi alan adınız (.com.tr yaklaşık 200–300 ₺/yıl) için yılda bir kez yenileme ödersiniz."
  },
  {
    q: "İnsanlar siteden nasıl sipariş verecek veya randevu alacak? Sadece WhatsApp mı var?",
    a: "Hayır, tüm kanallar tek sitede birleşir! Müşteriniz isterse WhatsApp'a hiç gitmeden doğrudan sitenizdeki sipariş/randevu formunu doldurup talebini anında e-postanıza ve sisteminize düşürebilir; isterse tek tıkla WhatsApp veya Instagram DM'den yazabilir. Arzu ederseniz Shopier / sanal POS bağlantısıyla kredi kartı ve taksitli online ödeme de ekleyebiliyoruz."
  },
  {
    q: "Ödeme nasıl işliyor? İki taraf da nasıl güvende oluyor?",
    a: "Önce işletmenize özel ön taslağı 24 saat içinde ücretsiz hazırlayıp telefonunuzdan incelemenizi sağlıyoruz. Başlamaya karar verdiğinizde %50 ön ödeme ile tam kurulumu yapıyoruz. Bitmiş siteyi test linkimizden kontrol edip onayladıktan sonra kalan %50 ödeme ile kendi alan adınıza canlı yayına alıyoruz."
  },
  {
    q: "Kendi alan adımı (.com.tr / .com) bağlayabilir miyim? Sonradan içerik değişir mi?",
    a: "Evet! Mevcut alan adınız varsa ücretsiz bağlıyoruz, yoksa sizin adınıza tescil edip bağlıyoruz. Site yayına girdikten sonra içindeki yazıları, fiyatları ve fotoğrafları dilediğiniz zaman güncelleyebilirsiniz."
  },
  {
    q: "Mevcut fotoğraflarım yok, yine de premium bir sitem olabilir mi?",
    a: "Kesinlikle. Kendi fotoğraflarınız varsa doğrudan kullanıyoruz; yoksa işletmenizin tarzına uygun stüdyo kalitesinde özgün görselleri biz üretip siteye yerleştiriyoruz."
  },
  {
    q: "Tüm telefonlarda ve mobil internette (4.5G / 5G) sorunsuz açılır mı?",
    a: "Evet. Sitenizi hem iPhone hem Android cihazlarda gerçek mobil ölçülerde test ediyor, Türkiye'deki tüm operatörlerde (Turkcell, Türk Telekom, Vodafone 5G dahil) sorunsuz ve hızlı açılan altyapıda yayınlıyoruz."
  }
];
