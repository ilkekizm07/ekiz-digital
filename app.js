// Ekiz Digital — İnteraktif Fiyat Hesaplayıcı, Sektör Sekmeleri & WhatsApp Sipariş Motoru
(() => {
  const cfg = window.AGENCY_CONFIG;

  const state = {
    sectorId: window.SECTORS[0].id,
    activeSectorTab: window.SECTOR_SOLUTIONS[0].id,
    portfolioFilter: "all",
    packageId: "pro",
    addonIds: new Set()
  };

  function formatTRY(n) {
    return new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(Math.round(n)) + " ₺";
  }

  function slugifyDomain(text) {
    const trMap = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", Ç: "c", Ğ: "g", Ö: "o", Ş: "s", Ü: "u" };
    const clean = String(text || "")
      .replace(/[çğıİöşüÇĞÖŞÜ]/g, (ch) => trMap[ch] || ch)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    return clean ? `www.${clean.slice(0, 26)}.com.tr` : "www.isletmeniz.com.tr";
  }

  function waLink(message) {
    const clean = String(cfg.whatsappNumber).replace(/\D/g, "");
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
  }

  function showToast(msg) {
    const wrap = document.getElementById("toastWrap");
    wrap.innerHTML = `<div class="toast">${msg}</div>`;
    setTimeout(() => { wrap.innerHTML = ""; }, 2600);
  }

  function applyConfig() {
    const logoEl = document.getElementById("navLogo");
    if (logoEl) logoEl.textContent = cfg.brandMark;
    document.getElementById("navBrand").textContent = cfg.brandName;
    document.getElementById("footerBrand").textContent = cfg.brandName;

    const defaultWaMsg = `Merhaba ${cfg.brandName}, işletmem için web sitesi yaptırmak hakkında bilgi almak istiyorum.`;
    const defaultWaUrl = waLink(defaultWaMsg);

    ["navInstaLink", "ctaInstaBtn", "chInsta", "footerInsta"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = cfg.instagramUrl;
    });

    ["ctaWaBtn", "chWa", "footerWa", "floatWa", "mobileBarWa"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = defaultWaUrl;
    });

    document.getElementById("chWaText").textContent = cfg.phoneDisplay;
    document.getElementById("chPhoneText").textContent = cfg.phoneDisplay;
    document.getElementById("chPhone").href = `tel:${cfg.phoneHref}`;
    document.getElementById("chInstaText").textContent = cfg.instagramHandle;
    document.getElementById("chMailText").textContent = cfg.email;
    document.getElementById("chMail").href = `mailto:${cfg.email}`;

    document.getElementById("dSector").innerHTML = window.SECTORS.map(
      (s) => `<option value="${s.label}">${s.icon} ${s.label}</option>`
    ).join("");
  }

  function renderSectorShowcase() {
    document.getElementById("sectorTabs").innerHTML = window.SECTOR_SOLUTIONS.map((s) => `
      <button type="button" class="sector-tab-btn ${state.activeSectorTab === s.id ? "active" : ""}" data-sector-tab="${s.id}">
        ${s.tab}
      </button>
    `).join("");

    const active = window.SECTOR_SOLUTIONS.find((s) => s.id === state.activeSectorTab) || window.SECTOR_SOLUTIONS[0];
    const recPkg = window.PACKAGES.find((p) => p.id === active.recommendedPkg) || window.PACKAGES[1];

    document.getElementById("sectorShowcaseBox").innerHTML = `
      <div>
        <span class="eyebrow">${active.tab} Çözümü</span>
        <h3 style="font-family:var(--font-display);font-size:1.55rem;margin-bottom:10px;line-height:1.2;">${active.title}</h3>
        <p style="color:var(--muted);font-size:0.92rem;">${active.desc}</p>
        <ul class="sector-points">
          ${active.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
      </div>
      <div style="background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:16px;padding:22px;">
        <span style="font-size:0.75rem;color:var(--gold-strong);font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">Bu Sektör İçin Önerilen</span>
        <strong style="display:block;font-family:var(--font-display);font-size:1.35rem;margin:6px 0 4px;">${recPkg.name}</strong>
        <div style="font-family:var(--font-display);font-size:1.9rem;font-weight:700;color:var(--gold-strong);margin-bottom:12px;">${formatTRY(recPkg.price)}</div>
        <p style="font-size:0.82rem;color:var(--muted);margin-bottom:16px;">Tek seferlik kurulum • ${recPkg.delivery} teslim • 0 ₺ aylık sunucu kirası</p>
        <button type="button" class="btn btn-gold" data-apply-sector="${active.id}" data-apply-pkg="${recPkg.id}" style="width:100%;">
          Bu Sektöre Göre Fiyat Hesapla →
        </button>
      </div>
    `;
  }

  function renderPricing() {
    document.getElementById("pricingGrid").innerHTML = window.PACKAGES.map((pkg) => `
      <article class="price-card ${pkg.featured ? "featured" : ""}">
        <span class="pkg-badge">${pkg.badge}</span>
        <h3>${pkg.name}</h3>
        <p class="pkg-summary">${pkg.summary}</p>
        <div class="pkg-price-box">
          <span class="pkg-old">${formatTRY(pkg.oldPrice)}</span>
          <span class="pkg-now">${formatTRY(pkg.price)}</span>
          <span class="pkg-delivery">⚡ Ortalama Teslim: ${pkg.delivery}</span>
        </div>
        <ul class="pkg-features">
          ${pkg.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>
        <div class="pkg-ideal"><strong>İdeal:</strong> ${pkg.idealFor}</div>
        <button type="button" class="btn ${pkg.featured ? "btn-gold" : "btn-outline"}" data-pick-package="${pkg.id}" style="width:100%;">
          Bu Paketi Seç &amp; Özelleştir →
        </button>
      </article>
    `).join("");
  }

  function renderWizard() {
    document.getElementById("wizardSectors").innerHTML = window.SECTORS.map((s) => `
      <button type="button" class="select-tile ${state.sectorId === s.id ? "active" : ""}" data-w-sector="${s.id}">
        <span>${s.icon}</span>
        <span>${s.label}</span>
      </button>
    `).join("");

    document.getElementById("wizardPackages").innerHTML = window.PACKAGES.map((p) => `
      <button type="button" class="pkg-tile ${state.packageId === p.id ? "active" : ""}" data-w-pkg="${p.id}">
        <strong>${p.name}</strong>
        <span>${formatTRY(p.price)}</span>
        <small>${p.delivery}</small>
      </button>
    `).join("");

    document.getElementById("wizardAddons").innerHTML = window.WIZARD_ADDONS.map((a) => {
      const checked = state.addonIds.has(a.id);
      return `
        <label class="addon-row ${checked ? "active" : ""}">
          <div class="addon-left">
            <input type="checkbox" data-w-addon="${a.id}" ${checked ? "checked" : ""} />
            <div>
              <strong>${a.name}</strong>
              <small>${a.desc}</small>
            </div>
          </div>
          <span class="addon-price">+${formatTRY(a.price)}${a.monthly ? "/ay" : ""}</span>
        </label>
      `;
    }).join("");

    updateWizardSummary();
  }

  function computeTotals() {
    const sector = window.SECTORS.find((s) => s.id === state.sectorId) || window.SECTORS[0];
    const pkg = window.PACKAGES.find((p) => p.id === state.packageId) || window.PACKAGES[1];
    const selectedAddons = window.WIZARD_ADDONS.filter((a) => state.addonIds.has(a.id));

    const oneTimeAddons = selectedAddons.filter((a) => !a.monthly);
    const monthlyAddons = selectedAddons.filter((a) => a.monthly);

    const oneTimeTotal = pkg.price + oneTimeAddons.reduce((s, a) => s + a.price, 0);
    const monthlyTotal = monthlyAddons.reduce((s, a) => s + a.price, 0);
    const deposit = Math.round(oneTimeTotal * cfg.depositRatio);

    return { sector, pkg, oneTimeAddons, monthlyAddons, oneTimeTotal, monthlyTotal, deposit };
  }

  function updateWizardSummary() {
    const { sector, pkg, oneTimeAddons, monthlyAddons, oneTimeTotal, monthlyTotal, deposit } = computeTotals();

    const rows = [
      `<li><span>Sektör</span><strong>${sector.icon} ${sector.label}</strong></li>`,
      `<li><span>Temel Paket</span><strong>${pkg.name} (${formatTRY(pkg.price)})</strong></li>`,
      ...oneTimeAddons.map((a) => `<li><span>+ ${a.name}</span><strong>${formatTRY(a.price)}</strong></li>`),
      ...monthlyAddons.map((a) => `<li><span>+ ${a.name}</span><strong>${formatTRY(a.price)}/ay</strong></li>`),
      `<li><span>Tahmini Teslim</span><strong style="color:var(--emerald);">${pkg.delivery}</strong></li>`,
      `<li><span>Sunucu / Barındırma</span><strong style="color:var(--emerald);">0 ₺ / Ay</strong></li>`
    ];

    document.getElementById("wizardSummaryList").innerHTML = rows.join("");
    document.getElementById("wizardTotal").textContent = formatTRY(oneTimeTotal);

    const monthlyEl = document.getElementById("wizardMonthlyNote");
    if (monthlyTotal > 0) {
      monthlyEl.style.display = "block";
      monthlyEl.textContent = `+ Opsiyonel Aylık Destek: ${formatTRY(monthlyTotal)} / ay`;
    } else {
      monthlyEl.style.display = "none";
    }

    const pct = Math.round(cfg.depositRatio * 100);
    document.getElementById("wizardDepositBox").innerHTML =
      `Güvenli 2 aşamalı ödeme: <strong>%${pct} (${formatTRY(deposit)})</strong> başlangıçta, kalan <strong>${formatTRY(oneTimeTotal - deposit)}</strong> bitmiş siteyi onaylayıp alan adınıza geçerken!`;

    // Opsiyonel Shopier kredi kartı linki tanımlıysa butonu göster
    const shopierBtn = document.getElementById("shopierPayBtn");
    const shopierUrl = cfg.shopierLinks && cfg.shopierLinks[pkg.id];
    if (shopierBtn) {
      if (shopierUrl) {
        shopierBtn.style.display = "inline-flex";
        shopierBtn.href = shopierUrl;
        shopierBtn.textContent = `💳 Kredi Kartıyla %${pct} Başlangıç Öde (${formatTRY(deposit)})`;
      } else {
        shopierBtn.style.display = "none";
      }
    }
  }

  function renderPortfolio() {
    const items = window.PORTFOLIO.filter(
      (item) => state.portfolioFilter === "all" || item.filter === state.portfolioFilter
    );

    document.querySelectorAll("#portfolioFilters .pf-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.pf === state.portfolioFilter);
    });

    document.getElementById("portfolioGrid").innerHTML = items.map((item) => {
      return `
        <article class="portfolio-card">
          <div class="portfolio-media">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <span class="p-badge ${item.type}">${item.badge}</span>
            ${item.domainTag ? `<span class="domain-overlay-tag">🔒 ${item.domainTag}</span>` : ""}
          </div>
          <div class="portfolio-body">
            <div class="portfolio-sector">${item.sector}</div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="tag-row">
              ${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
            </div>
            ${item.type === "live"
              ? `<a href="${item.liveUrl}" target="_blank" rel="noopener" class="btn btn-gold" style="width:100%;">Canlı Siteyi Aç &amp; Test Et ↗</a>`
              : `<button type="button" class="btn btn-outline" data-preset-card="${item.id}" style="width:100%;">Bu Tarzda Site Tasarla →</button>`
            }
          </div>
        </article>
      `;
    }).join("");
  }

  function renderFaqs() {
    document.getElementById("faqList").innerHTML = window.FAQS.map((item, i) => `
      <div class="faq-item ${i === 0 ? "open" : ""}">
        <button type="button" class="faq-q" data-faq-toggle>
          <span>${item.q}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-a"><p>${item.a}</p></div>
      </div>
    `).join("");
  }

  // Modals & Mobile Drawer
  const overlay = document.getElementById("overlay");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function openModal(id) {
    closeAll();
    document.getElementById(id).classList.add("open");
    overlay.classList.add("open");
  }

  function openDrawer() {
    closeAll();
    mobileDrawer.classList.add("open");
    overlay.classList.add("open");
  }

  function closeAll() {
    document.querySelectorAll(".modal.open").forEach((m) => m.classList.remove("open"));
    mobileDrawer.classList.remove("open");
    overlay.classList.remove("open");
  }

  async function sendDirectToBackend(payload) {
    if (!cfg.formEndpoint) return { ok: false };
    try {
      const res = await fetch(cfg.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) return { ok: false };
      try {
        const data = await res.json();
        if (data && (data.success === false || data.success === "false")) {
          return { ok: false };
        }
      } catch {}
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }

  function showOrderResultModal({ mode, refNo, summaryText, directDelivered }) {
    const eyebrow = document.getElementById("orderModalEyebrow");
    const title = document.getElementById("orderModalTitle");
    const sub = document.getElementById("orderModalSubtitle");
    const banner = document.getElementById("orderStatusBanner");

    if (mode === "direct") {
      if (directDelivered) {
        eyebrow.textContent = "Siparişiniz Kaydedildi ✓";
        title.textContent = `Teşekkürler! (${refNo})`;
        sub.textContent = `Talebiniz doğrudan ${cfg.brandName} sistemine iletildi. En kısa sürede ${cfg.phoneDisplay} numaramızdan size dönüş yapacağız.`;
        banner.style.display = "block";
        banner.innerHTML = `<strong>✅ Siteden siparişiniz başarıyla alındı!</strong> İsterseniz süreci daha da hızlandırmak için aşağıdan WhatsApp'tan da yazabilirsiniz.`;
      } else {
        eyebrow.textContent = "Sipariş Özeti Hazır";
        title.textContent = `Siparişinizi Tamamlayın (${refNo})`;
        sub.textContent = "Anlık bağlantı yoğunluğu nedeniyle siparişinizi tek tıkla WhatsApp üzerinden iletebilir veya kopyalayabilirsiniz.";
        banner.style.display = "none";
      }
    } else {
      eyebrow.textContent = "WhatsApp Sipariş Özeti";
      title.textContent = `Proje Özetiniz (${refNo})`;
      sub.textContent = `Aşağıdaki özet doğrudan ${cfg.brandName} WhatsApp hattına aktarılır. Dilerseniz metni kopyalayıp Instagram DM'den de gönderebilirsiniz.`;
      banner.style.display = "none";
    }

    document.getElementById("orderReceiptText").textContent = summaryText;
    document.getElementById("orderWaLink").href = waLink(summaryText);
    openModal("orderModal");
  }

  async function handleOrder(mode = "whatsapp") {
    const isFreeDraft = mode === "draft";
    const isDirect = mode === "direct";

    const biz = document.getElementById("wBizName").value.trim();
    const name = document.getElementById("wName").value.trim();
    const phone = document.getElementById("wPhone").value.trim();
    const insta = document.getElementById("wInsta").value.trim();
    const note = document.getElementById("wNote").value.trim();

    if (!isFreeDraft && (!biz || !name || !phone)) {
      showToast("⚠️ Lütfen işletme adı, adınız ve telefonunuzu girin.");
      document.getElementById("wBizName").focus();
      return;
    }

    const { sector, pkg, oneTimeAddons, monthlyAddons, oneTimeTotal, monthlyTotal, deposit } = computeTotals();
    const refNo = "ED-" + Math.floor(10000 + Math.random() * 90000);
    const pct = Math.round(cfg.depositRatio * 100);

    const lines = [
      isFreeDraft
        ? `👀 *ÜCRETSİZ TASLAK & FİYAT TALEBİ — ${cfg.brandName.toLocaleUpperCase("tr-TR")}*`
        : `🚀 *YENİ WEB SİTESİ SİPARİŞİ — ${cfg.brandName.toLocaleUpperCase("tr-TR")}*`,
      `Talep No: *${refNo}*`,
      ``,
      `*MÜŞTERİ & İŞLETME:*`,
      `• İşletme: ${biz || "Belirtilecek"}`,
      biz ? `• Öneri Alan Adı: ${slugifyDomain(biz)}` : null,
      `• Ad Soyad: ${name || "Belirtilecek"}`,
      `• Telefon: ${phone || "Belirtilecek"}`,
      insta ? `• Instagram: ${insta}` : null,
      ``,
      `*SEÇİLEN PAKET & ÖZELLİKLER:*`,
      `• Sektör: ${sector.label}`,
      `• Paket: ${pkg.name} (${formatTRY(pkg.price)})`,
      oneTimeAddons.length ? `• Ekstralar: ${oneTimeAddons.map((a) => `${a.name} (+${formatTRY(a.price)})`).join(", ")}` : `• Ekstralar: Yok`,
      monthlyAddons.length ? `• Aylık Destek: ${formatTRY(monthlyTotal)} / ay` : null,
      note ? `• Özel Not: ${note}` : null,
      ``,
      `*TOPLAM KURULUM: ${formatTRY(oneTimeTotal)}*`,
      `_(%${pct} Başlangıç: ${formatTRY(deposit)} • Kalanı site onayında • Teslim: ${pkg.delivery})_`
    ].filter((l) => l !== null).join("\n");

    if (isDirect) {
      const btn = document.getElementById("directOrderBtn");
      const oldText = btn.textContent;
      btn.disabled = true;
      btn.textContent = "⏳ Siparişiniz Kaydediliyor...";

      const result = await sendDirectToBackend({
        _subject: `[${refNo}] Yeni Web Sitesi Siparişi — ${biz}`,
        _template: "table",
        _captcha: "false",
        "Takip No": refNo,
        "İşletme Adı": biz,
        "Öneri Alan Adı": slugifyDomain(biz),
        "Ad Soyad": name,
        "Telefon": phone,
        "Instagram": insta || "Belirtilmedi",
        "Sektör": sector.label,
        "Paket": `${pkg.name} (${formatTRY(pkg.price)})`,
        "Ekstralar": oneTimeAddons.length ? oneTimeAddons.map((a) => `${a.name} (+${formatTRY(a.price)})`).join(", ") : "Yok",
        "Aylık Destek": monthlyTotal > 0 ? `${formatTRY(monthlyTotal)} / ay` : "Yok",
        "Toplam Kurulum": formatTRY(oneTimeTotal),
        "Başlangıç (%50)": formatTRY(deposit),
        "Özel Not": note || "-"
      });

      btn.disabled = false;
      btn.textContent = oldText;

      showOrderResultModal({
        mode: "direct",
        refNo,
        summaryText: lines,
        directDelivered: result.ok
      });
      return;
    }

    showOrderResultModal({
      mode: "whatsapp",
      refNo,
      summaryText: lines,
      directDelivered: false
    });
  }

  function bindEvents() {
    overlay.addEventListener("click", closeAll);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
    });

    document.getElementById("openDemoModalBtn").addEventListener("click", () => openModal("demoModal"));
    document.getElementById("explainerDemoBtn")?.addEventListener("click", () => openModal("demoModal"));
    document.getElementById("drawerDemoBtn").addEventListener("click", () => openModal("demoModal"));
    document.getElementById("openTermsBtn").addEventListener("click", () => openModal("termsModal"));
    document.getElementById("openMobileMenuBtn").addEventListener("click", openDrawer);
    document.getElementById("closeMobileMenuBtn").addEventListener("click", closeAll);

    document.getElementById("directOrderBtn").addEventListener("click", () => handleOrder("direct"));
    document.getElementById("startOrderBtn").addEventListener("click", () => handleOrder("whatsapp"));
    document.getElementById("requestFreeDraftFromWizardBtn").addEventListener("click", () => {
      const biz = document.getElementById("wBizName").value.trim();
      const phone = document.getElementById("wPhone").value.trim();
      if (!biz || !phone) {
        const sec = window.SECTORS.find((s) => s.id === state.sectorId);
        if (sec) document.getElementById("dSector").value = sec.label;
        if (biz) document.getElementById("dBiz").value = biz;
        if (phone) document.getElementById("dPhone").value = phone;
        openModal("demoModal");
        return;
      }
      handleOrder("draft");
    });

    document.getElementById("wBizName").addEventListener("input", (e) => {
      document.getElementById("liveDomainPreview").textContent = slugifyDomain(e.target.value);
    });

    function buildDemoPayload() {
      const biz = document.getElementById("dBiz").value.trim();
      const phone = document.getElementById("dPhone").value.trim();
      const sector = document.getElementById("dSector").value;
      const insta = document.getElementById("dInsta").value.trim() || "Belirtilmedi";
      const refNo = "TS-" + Math.floor(10000 + Math.random() * 90000);
      const msg = [
        `✨ *24 SAATTE ÜCRETSİZ TASLAK TALEBİ — ${cfg.brandName.toLocaleUpperCase("tr-TR")}*`,
        `Talep No: *${refNo}*`,
        `• İşletme Adı: ${biz}`,
        `• Telefon: ${phone}`,
        `• Öneri Alan Adı: ${slugifyDomain(biz)}`,
        `• Sektör: ${sector}`,
        `• Instagram / Not: ${insta}`,
        ``,
        `Merhaba, işletmem için ücretsiz önizleme taslağı hazırlayabilir misiniz?`
      ].join("\n");
      return { biz, phone, sector, insta, refNo, msg };
    }

    document.getElementById("demoForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const { biz, phone, sector, insta, refNo, msg } = buildDemoPayload();
      const btn = document.getElementById("demoDirectSubmitBtn");
      const oldText = btn.textContent;
      btn.disabled = true;
      btn.textContent = "⏳ Talebiniz Gönderiliyor...";

      const result = await sendDirectToBackend({
        _subject: `[${refNo}] Ücretsiz Taslak Talebi — ${biz}`,
        _template: "table",
        _captcha: "false",
        "Talep No": refNo,
        "İşletme Adı": biz,
        "Telefon": phone,
        "Öneri Alan Adı": slugifyDomain(biz),
        "Sektör": sector,
        "Instagram / Not": insta
      });

      btn.disabled = false;
      btn.textContent = oldText;
      e.target.reset();

      showOrderResultModal({
        mode: "direct",
        refNo,
        summaryText: msg,
        directDelivered: result.ok
      });
    });

    document.getElementById("demoWaBtn").addEventListener("click", () => {
      const form = document.getElementById("demoForm");
      if (!form.reportValidity()) return;
      const { refNo, msg } = buildDemoPayload();
      form.reset();
      showOrderResultModal({
        mode: "whatsapp",
        refNo,
        summaryText: msg,
        directDelivered: false
      });
    });

    document.getElementById("copyOrderBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(document.getElementById("orderReceiptText").textContent);
        showToast("📋 Proje özeti kopyalandı!");
      } catch {
        showToast("Metni seçerek kopyalayabilirsiniz.");
      }
    });

    document.addEventListener("click", (e) => {
      const target = e.target;

      if (target.closest("[data-close-modal]") || target.closest("[data-close-drawer]")) {
        closeAll();
        return;
      }

      const pfBtn = target.closest("[data-pf]");
      if (pfBtn) {
        state.portfolioFilter = pfBtn.dataset.pf;
        renderPortfolio();
        return;
      }

      const tabBtn = target.closest("[data-sector-tab]");
      if (tabBtn) {
        state.activeSectorTab = tabBtn.dataset.sectorTab;
        renderSectorShowcase();
        return;
      }

      const applySec = target.closest("[data-apply-sector]");
      if (applySec) {
        state.sectorId = applySec.dataset.applySector;
        state.packageId = applySec.dataset.applyPkg;
        renderWizard();
        document.getElementById("fiyat-hesapla").scrollIntoView({ behavior: "smooth" });
        showToast("✓ Sektör ve önerilen paket hesaplayıcıya yüklendi");
        return;
      }

      const pickPkg = target.closest("[data-pick-package]");
      if (pickPkg) {
        state.packageId = pickPkg.dataset.pickPackage;
        renderWizard();
        document.getElementById("fiyat-hesapla").scrollIntoView({ behavior: "smooth" });
        showToast("✓ Paket hesaplayıcıda seçildi");
        return;
      }

      const wSector = target.closest("[data-w-sector]");
      if (wSector) {
        state.sectorId = wSector.dataset.wSector;
        renderWizard();
        return;
      }

      const wPkg = target.closest("[data-w-pkg]");
      if (wPkg) {
        state.packageId = wPkg.dataset.wPkg;
        renderWizard();
        return;
      }

      const presetCard = target.closest("[data-preset-card]");
      if (presetCard) {
        const item = window.PORTFOLIO.find((p) => p.id === presetCard.dataset.presetCard);
        if (item) {
          state.sectorId = item.presetSector || state.sectorId;
          state.packageId = item.presetPackage || state.packageId;
          state.addonIds = new Set(item.presetAddons || []);
          renderWizard();
          document.getElementById("fiyat-hesapla").scrollIntoView({ behavior: "smooth" });
          showToast(`✓ "${item.title}" şablonu hesaplayıcıya yüklendi`);
        }
        return;
      }

      const faqBtn = target.closest("[data-faq-toggle]");
      if (faqBtn) {
        faqBtn.closest(".faq-item").classList.toggle("open");
      }
    });

    document.addEventListener("change", (e) => {
      const addonChk = e.target.closest("[data-w-addon]");
      if (addonChk) {
        if (addonChk.checked) state.addonIds.add(addonChk.dataset.wAddon);
        else state.addonIds.delete(addonChk.dataset.wAddon);
        renderWizard();
      }
    });
  }

  applyConfig();
  renderSectorShowcase();
  renderPricing();
  renderWizard();
  renderPortfolio();
  renderFaqs();
  bindEvents();
})();
