export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export const AGENCY_CONFIG = {
  brandName: "Ekiz Digital",
  brandMark: "ED",
  tagline: "Antalya Web Tasarım & Dijital Deneyim Stüdyosu",
  siteUrl: "https://ilkekizm07.github.io/ekiz-digital/",
  phoneDisplay: "0539 649 84 38",
  phoneHref: "+905396498438",
  whatsappNumber: "905396498438",
  instagramHandle: "@ilkekizm07",
  instagramUrl: "https://instagram.com/ilkekizm07",
  email: "ioa05832@gmail.com",
  formEndpoint: "https://formsubmit.co/ajax/ioa05832@gmail.com",
  location: "Antalya (Muratpaşa, Lara, Konyaaltı) & Tüm Türkiye",
  depositRatio: 0.5,
  includedRevisions: 2,
} as const;

export interface PackageItem {
  id: "vitrin" | "pro" | "vip";
  name: string;
  tag: string;
  featured: boolean;
  price: number;
  oldPrice: number;
  delivery: string;
  summary: string;
  idealFor: string;
  features: string[];
}

export const PACKAGES: PackageItem[] = [
  {
    id: "vitrin",
    name: "Başlangıç Vitrin",
    tag: "Lansman Fırsatı",
    featured: false,
    price: 7500,
    oldPrice: 10500,
    delivery: "2 – 3 İş Günü",
    summary:
      "Markanızı rakiplerden anında ayıran, akıcı animasyonlu, 95+ mobil hızlı ve sıfırdan kodlanmış özel tek sayfa işletme vitrini.",
    idealFor: "Kuaför, kafe, diyetisyen, avukat, emlak danışmanı, mimarlık & yerel markalar",
    features: [
      "Markanıza özel sıfırdan modern tek sayfa tasarım (hazır şablon değil)",
      "Akıcı sinematik geçişler, %100 mobil & Core Web Vitals hız optimizasyonu",
      "Siteden direkt form + WhatsApp + Instagram + tek tık arama",
      "Google Haritalar konum, yol tarifi & temel yerel SEO kurulumu",
      "Ücretsiz SSL güvenlik sertifikası & %100 müşteri adına domain sahipliği",
      "2 tur ücretsiz revize · Aylık sunucu (hosting) kirası 0 ₺",
    ],
  },
  {
    id: "pro",
    name: "Pro İşletme & Sipariş",
    tag: "En Çok Tercih Edilen",
    featured: true,
    price: 14900,
    oldPrice: 19900,
    delivery: "4 – 6 İş Günü",
    summary:
      "Ürün ve hizmetlerini premium katalogla sergileyip doğrudan siteden, WhatsApp'tan veya kart linkiyle komisyonsuz sipariş/randevu almak isteyenler için.",
    idealFor: "Çiçekçi, restoran & QR menü, butik, oto detailing, güzellik merkezi",
    features: [
      "Başlangıç paketindeki tüm özellikler ve sinematik hareket sistemi dahil",
      "Fiyatlı & kategorili interaktif ürün / hizmet / QR menü kataloğu",
      "Çok kanallı sipariş: Siteden Direkt + WhatsApp Fişi + Instagram + Kart Linki",
      "İnteraktif fiyat hesaplayıcı, sepet veya saatli online randevu modülü",
      "Google Search Console & Antalya/bölge odaklı teknik SEO altyapısı",
      "Teslim sonrası 30 gün ücretsiz metin, fiyat & fotoğraf güncellemesi",
    ],
  },
  {
    id: "vip",
    name: "Kurumsal & 3D Çok Dilli VIP",
    tag: "Turizm, Klinik & Amiral Gemisi",
    featured: false,
    price: 29900,
    oldPrice: 39000,
    delivery: "7 – 12 İş Günü",
    summary:
      "Yerli ve yabancı misafirlere, sağlık turizmine, VIP transfer/otel veya yüksek prestijli markalara özel 3D etkileşimli çok dilli dijital amiral gemisi.",
    idealFor: "Butik otel, villa kiralama, diş & estetik klinik, VIP transfer, mimarlık & kurumsal firmalar",
    features: [
      "Pro paketindeki tüm özellikler + etkileşimli 3D WebGL / özel animasyon sahneleri",
      "Çoklu dil altyapısı (TR / EN / DE / RU dil seçici & uluslararası SEO)",
      "Kolay fiyat & içerik güncelleme yapısı + kurumsal e-posta kurulum desteği",
      "İşletmeye özel 8 adet stüdyo kalitesinde özgün görsel prodüksiyon",
      "Google İşletme Profili (Haritalar) & yerel SEO üst sıra optimizasyonu",
      "60 gün öncelikli WhatsApp teknik destek & özel alan adı bağlantısı",
    ],
  },
];

export interface SectorSolution {
  id: string;
  label: string;
  short: string;
  title: string;
  desc: string;
  points: string[];
  recommendedPkg: "vitrin" | "pro" | "vip";
}

export const SECTOR_SOLUTIONS: SectorSolution[] = [
  {
    id: "turizm",
    label: "Otel, Villa & VIP Turizm",
    short: "Turizm & VIP",
    title: "Acente Komisyonundan Kurtaran Çok Dilli Direkt Rezervasyon",
    desc: "Antalya'daki odalarınızı, villalarınızı, turlarınızı veya VIP araç filonuzu yabancı misafirlere kendi dilinde sunun; direkt siteden veya WhatsApp'tan komisyonsuz rezervasyon alın.",
    points: [
      "TR / EN / DE / RU çok dilli oda, tur veya filo kataloğu",
      "Canlı harita ve rota bazlı anlık fiyat hesaplayıcı",
      "Havalimanı transfer, konum ve QR dijital voucher akışı",
      "Aylık 0 ₺ sunucu masrafıyla kesintisiz küresel yayın",
    ],
    recommendedPkg: "vip",
  },
  {
    id: "cicekci",
    label: "Çiçekçi & Hediye Butiği",
    short: "Çiçekçi & Butik",
    title: "Aracı Komisyonu Olmadan Siteden & WhatsApp'tan Sipariş",
    desc: "Müşteri buketini, boyutunu, çikolatasını ve kart notunu sitenizden seçer; ister doğrudan siteden sipariş oluşturur ister WhatsApp/Instagram'dan iletir.",
    points: [
      "Fiyatlı & kategorili fotoğraf vitrini",
      "İlçe bazlı teslimat ücreti hesaplama",
      "Siteden direkt sipariş + WhatsApp fişi + Kart linki",
      "Gönderim öncesi fotoğraf onay akışı",
    ],
    recommendedPkg: "pro",
  },
  {
    id: "restoran",
    label: "Restoran, Kafe & QR Menü",
    short: "Restoran & QR",
    title: "Yıllık Aboneliksiz, Işık Hızında QR Menü & Rezervasyon",
    desc: "Her yıl 5.000 – 10.000 ₺ QR menü aboneliği ödemeyin. Tek taramada açılan fotoğraflı dijital menü, çok dilli turist desteği ve doğrudan masa rezervasyonu tek seferlik kurulumla sizin olur.",
    points: [
      "Masa QR kodları baskıya hazır teslim",
      "Türkçe + İngilizce / Rusça / Almanca menü geçişi",
      "Tek tıkla Google yorum artırma linki",
      "Günlük kampanya & şefin önerisi alanı",
    ],
    recommendedPkg: "pro",
  },
  {
    id: "klinik",
    label: "Klinik, Diş & Sağlık",
    short: "Klinik & Sağlık",
    title: "Güven Veren Kurumsal Sağlık & Sağlık Turizmi Vitrini",
    desc: "Yerli ve yabancı hastalar için doktor/tedavi tanıtımı, mevzuata uygun sade güven mimarisi, çok dilli sayfa yapısı ve hızlı ön görüşme formu.",
    points: [
      "TR / EN / DE / RU çok dilli sayfa mimarisi",
      "Tedavi & branş detaylı açıklamaları",
      "Google Haritalar + konum + tek tıkla arama",
      "6698 KVKK uyumlu ön görüşme ve aydınlatma altyapısı",
    ],
    recommendedPkg: "vip",
  },
  {
    id: "guzellik",
    label: "Kuaför, Güzellik & Estetik",
    short: "Güzellik",
    title: "Instagram Takipçisini Anında Randevuya Çevirin",
    desc: "DM'de 'Fiyat nedir?' sorusuna tek tek cevap vermek yerine şeffaf hizmet listesi, galeri ve saatli doğrudan / WhatsApp randevu sistemi.",
    points: [
      "Hizmet & paket fiyat tablosu",
      "Uzman / ekip tanıtım vitrini",
      "Tarih ve saat seçmeli online randevu",
      "Instagram reklamlarına tam uyumlu mobil hız",
    ],
    recommendedPkg: "vitrin",
  },
  {
    id: "oto",
    label: "Oto Servis, Detailing & Galeri",
    short: "Oto Servis",
    title: "Bölgenizde Google'dan Gelen Hazır Müşteriyi Yakalayın",
    desc: "Bakım paketleri, ekspertiz/seramik/PPF fiyat aralığı, anlık online/WhatsApp fiyat teklifi ve tek tıkla yol tarifi.",
    points: [
      "Hizmet bazlı net fiyat / teklif formu",
      "Araç modeli & işlem seçerek hızlı talep",
      "Yol tarifi + 7/24 acil yol yardım butonu",
      "Müşteri yorumları & çalışma saatleri",
    ],
    recommendedPkg: "pro",
  },
];

export interface WizardAddon {
  id: string;
  name: string;
  desc: string;
  price: number;
  monthly: boolean;
}

export const WIZARD_ADDONS: WizardAddon[] = [
  {
    id: "multilang",
    name: "Çoklu Dil Desteği (TR / EN / RU / DE)",
    desc: "Antalya turizmi ve yabancı müşteriler için eksiksiz dil seçici",
    price: 4500,
    monthly: false,
  },
  {
    id: "qrmenu",
    name: "QR Menü veya Saatli Online Randevu Modülü",
    desc: "Yıllık kirası olmayan hızlı dijital menü veya randevu formu",
    price: 3000,
    monthly: false,
  },
  {
    id: "visuals",
    name: "8 Adet Özel Stüdyo Görsel Prodüksiyon",
    desc: "Profesyonel fotoğrafınız yoksa markanıza özel lüks görseller",
    price: 3000,
    monthly: false,
  },
  {
    id: "seo",
    name: "Google Haritalar & Yerel SEO Kurulumu",
    desc: "Google İşletme Profili + Search Console + yerel arama optimizasyonu",
    price: 2500,
    monthly: false,
  },
  {
    id: "domain",
    name: ".com.tr / .com Alan Adı + Kurumsal E-posta Yönlendirme",
    desc: "İlk yıl müşteri adına alan adı tescili ve DNS / HTTPS bağlantısı",
    price: 1250,
    monthly: false,
  },
  {
    id: "care",
    name: "Opsiyonel Aylık Bakım, Fiyat & Kampanya Güncelleme",
    desc: "Zorunlu değil — her ay dilediğiniz menü/fiyat/fotoğraf değişikliğini biz yapalım",
    price: 1500,
    monthly: true,
  },
];

export interface PortfolioProject {
  id: string;
  title: string;
  sector: string;
  filter: "live" | "commerce" | "service";
  isLive: boolean;
  badge: string;
  image: string;
  domainTag: string;
  description: string;
  liveUrl?: string;
  presetSector?: string;
  presetPackage?: "vitrin" | "pro" | "vip";
  presetAddons?: string[];
  tags: string[];
}

export const PORTFOLIO: PortfolioProject[] = [
  {
    id: "imperial-vip",
    title: "IMPERIAL Vip Travel",
    sector: "Ultra Lüks VIP Transfer & Operasyon · Antalya",
    filter: "live",
    isLive: true,
    badge: "Canlı Yayın",
    image: "/assets/images/portfolio-imperial.webp",
    domainTag: "imperial-vip-travel.vercel.app",
    description:
      "7 dilli (TR/EN/DE/RU/AR RTL) VIP rezervasyon motoru, 5 sınıflı Kraliyet Filosu, canlı Antalya/Alanya uydu haritası, QR dijital voucher ve şoför/admin operasyon panelleri.",
    liveUrl: "https://imperial-vip-travel.vercel.app",
    tags: ["7 Dil & RTL", "Canlı Harita", "Admin & Şoför PWA"],
  },
  {
    id: "gungor-baba",
    title: "Güngör Baba Çiçekçilik",
    sector: "Çiçekçi & E-Katalog · Antalya",
    filter: "live",
    isLive: true,
    badge: "Canlı Yayın",
    image: "/assets/images/portfolio-florist.jpg",
    domainTag: "Canlı Test Edilebilir",
    description:
      "8 özel stüdyo görselli katalog, boyut/çikolata özelleştirme, interaktif 'Kendi Buketini Tasarla' hesaplayıcısı ve otomatik WhatsApp sipariş fişi.",
    liveUrl: "https://ilkekizm07.github.io/gungor-baba-cicekcilik/",
    tags: ["Pro Paket", "Canlı Sepet", "Buket Hesaplayıcı"],
  },
  {
    id: "akdeniz-cafe",
    title: "Akdeniz Artisan Cafe & QR Menü",
    sector: "Yeme-İçme & Dijital Menü · Antalya",
    filter: "commerce",
    isLive: false,
    badge: "Sektör Örneği",
    image: "/assets/images/concept-cafe.jpg",
    domainTag: "akdenizcafe.com.tr",
    description:
      "Yıllık QR menü abonelik ücreti olmadan anında açılan fotoğraflı dijital menü, masa rezervasyonu, çok dilli menü geçişi ve Google yorum linki.",
    presetSector: "restoran",
    presetPackage: "pro",
    presetAddons: ["qrmenu"],
    tags: ["0 ₺/Yıl QR Menü", "Rezervasyon", "Hızlı Mobil"],
  },
  {
    id: "nova-clinic",
    title: "Nova Estetik & Diş Kliniği",
    sector: "Sağlık Turizmi & Klinik · Antalya",
    filter: "service",
    isLive: false,
    badge: "Sektör Örneği",
    image: "/assets/images/concept-clinic.jpg",
    domainTag: "novaklinik.com.tr",
    description:
      "Güven veren minimalist mimari, tedavi açıklamaları, TR/EN/DE/RU çoklu dil seçeneği ve doğrudan / WhatsApp ön muayene randevusu.",
    presetSector: "klinik",
    presetPackage: "vip",
    presetAddons: ["multilang", "seo"],
    tags: ["4 Dil", "Online Randevu", "Sağlık Turizmi"],
  },
  {
    id: "apex-auto",
    title: "Apex Auto Detailing & Servis",
    sector: "Otomotiv, Seramik & Bakım",
    filter: "service",
    isLive: false,
    badge: "Sektör Örneği",
    image: "/assets/images/concept-auto.jpg",
    domainTag: "apexdetailing.com.tr",
    description:
      "Araç segmentine göre anlık seramik/PPF fiyat hesaplayıcı, işlem öncesi-sonrası vitrini, konum ve tek tıkla servis randevusu.",
    presetSector: "oto",
    presetPackage: "pro",
    presetAddons: ["seo"],
    tags: ["Fiyat Hesaplayıcı", "Oto Servis", "Yerel SEO"],
  },
  {
    id: "med-villa",
    title: "Azure Butik Otel & Villa Kiralama",
    sector: "Turizm, Otel & Direkt Rezervasyon",
    filter: "service",
    isLive: false,
    badge: "Sektör Örneği",
    image: "/assets/images/concept-hotel.jpg",
    domainTag: "azurevillaantalya.com",
    description:
      "Acente komisyonunu ortadan kaldıran 4 dilli oda/villa vitrini, giriş-çıkış tarihli hızlı rezervasyon formu ve havalimanı yol rehberi.",
    presetSector: "turizm",
    presetPackage: "vip",
    presetAddons: ["multilang", "domain"],
    tags: ["4 Dil (TR/EN/DE/RU)", "Direkt Rezervasyon", "VIP"],
  },
];

export const FAQS = [
  {
    q: "Siteyi yaptırdıktan sonra her ay sunucu (hosting) kirası veya yıllık yüksek yenileme ödeyecek miyim?",
    a: "Hayır. Geleneksel ajansların ve kiralık sistemlerin (Wix, QR menü SaaS vb.) her yıl 3.500 – 10.000 ₺ yenileme ücretinin aksine sitenizi modern küresel statik altyapıda yayınlıyoruz. Aylık barındırma kirası 0 ₺'dir. Yalnızca kendi özel alan adınız (.com.tr / .com) için yılda bir kez alan adı sağlayıcınıza standart tescil yenilemesi ödersiniz.",
  },
  {
    q: "Alan adı (domain) ve kaynak kodları kimin adına oluyor? Sonradan başka yere taşıyabilir miyim?",
    a: "%100 sizin adınıza. Piyasadaki bazı firmalar gibi alan adınızı kendi üzerimize kilitlemiyoruz. Domain tamamen sizin veya şirketinizin hesabına tescil edilir, site dosyalarınız ve kaynak kodlarınız teslim edilir.",
  },
  {
    q: "Fiyatlar neden geleneksel Antalya ajanslarına göre bu kadar avantajlı? Kaliteden mi kısılıyor?",
    a: "Kesinlikle hayır — aksine geleneksel ajanslardaki ağır, yavaş ve güvenlik açığı dolu hazır WordPress temaları yerine el yapımı, hafif, 95+ mobil hızlı modern kodlama kullanıyoruz. Büyük ofis kirası ve aracı ekip maliyetleri olmadığı için aynı stüdyo kalitesini çok daha ulaşılabilir fiyata ve 2–5 günde teslim edebiliyoruz.",
  },
  {
    q: "İnsanlar siteden nasıl sipariş verecek veya randevu alacak? Sadece WhatsApp mı var?",
    a: "Tüm kanallar tek sitede birleşir: Müşteriniz isterse WhatsApp'a hiç gitmeden doğrudan sitenizdeki sipariş/randevu formunu doldurup talebini anında e-postanıza düşürebilir; isterse tek tıkla WhatsApp veya Instagram DM'den yazabilir. Arzu ederseniz Shopier / iyzico bağlantısıyla kredi kartı ve taksitli online ödeme de ekliyoruz.",
  },
  {
    q: "Ödeme nasıl işliyor? Görmeden ödeme yapmaktan çekiniyorum.",
    a: "Sıfır riskle çalışıyoruz: Önce işletmenize özel tek sayfalık ön taslağı 24 saat içinde ücretsiz hazırlayıp telefonunuza gönderiyoruz. Beğenip başlamaya karar verirseniz %50 başlangıç ödemesiyle tam kurulumu yapıyoruz; kalan %50 ödeme ancak bitmiş siteyi kontrol edip onayladıktan sonra alınır.",
  },
  {
    q: "Google'da ve Google Haritalar'da üst sıralarda çıkmam için ne yapıyorsunuz?",
    a: "Tüm sitelerimizi temiz semantik HTML5, yüksek mobil hız (Core Web Vitals), SSL, Open Graph ve bölgesel SEO (Antalya / ilçe + sektör anahtar kelimeleri) standartlarıyla kuruyoruz. Pro ve VIP paketlerde Google Search Console ve Google İşletme Profili (Haritalar) kurulumunu da destekliyoruz.",
  },
  {
    q: "Site bittikten sonra fiyat veya fotoğraf değiştirmek istersem ne olacak?",
    a: "Pro pakette ilk 30 gün, VIP pakette ilk 60 gün küçük metin/fiyat/görsel güncellemeleri ücretsizdir. Sonrasında isterseniz opsiyonel aylık bakım desteğimizle her ay güncelleme alabilir, isterseniz tek seferlik küçük revize talep edebilir veya kolay yapılandırma dosyasından kendiniz değiştirebilirsiniz.",
  },
];

export function formatTry(amount: number): string {
  return `${amount.toLocaleString("tr-TR")} ₺`;
}
