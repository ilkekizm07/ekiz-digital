// Ekiz Digital — İnteraktif Fiyat Hesaplayıcı, Paket Seçici & WhatsApp Sipariş Motoru
(() => {
  const cfg = window.AGENCY_CONFIG;

  const state = {
    sectorId: window.SECTORS[0].id,
    packageId: "pro",
    addonIds: new Set()
  };

  function formatTRY(n) {
    return new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(Math.round(n)) + " ₺";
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
    document.getElementById("navLogo").textContent = cfg.brandMark;
    document.getElementById("navBrand").textContent = cfg.brandName;
    document.getElementById("footerBrand").textContent = cfg.brandName;

    const defaultWaMsg = `Merhaba ${cfg.brandName}, işletmem için web sitesi yaptırmak hakkında bilgi almak istiyorum.`;
    const defaultWaUrl = waLink(defaultWaMsg);

    ["navInstaLink", "ctaInstaBtn", "chInsta", "footerInsta"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = cfg.instagramUrl;
    });

    ["ctaWaBtn", "chWa", "footerWa", "floatWa"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = defaultWaUrl;
    });

    document.getElementById("chWaText").textContent = cfg.phoneDisplay;
    document.getElementById("chPhoneText").textContent = cfg.phoneDisplay;
    document.getElementById("chPhone").href = `tel:${cfg.phoneHref}`;
    document.getElementById("chInstaText").textContent = cfg.instagramHandle;
    document.getElementById("chMailText").textContent = cfg.email;
    document.getElementById("chMail").href = `mailto:${cfg.email}`;

    // Populate demo modal sectors
    document.getElementById("dSector").innerHTML = window.SECTORS.map(
      (s) => `<option value="${s.label}">${s.icon} ${s.label}</option>`
    ).join("");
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

    document.getElementById("wizardDepositBox").innerHTML =
      `Başlangıç ön ödemesi (%30): <strong>${formatTRY(deposit)}</strong> — Kalan <strong>${formatTRY(oneTimeTotal - deposit)}</strong> site canlı teslim edilince!`;
  }

  function renderPortfolio() {
    document.getElementById("portfolioGrid").innerHTML = window.PORTFOLIO.map((item) => `
      <article class="portfolio-card">
        <div class="portfolio-media">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span class="p-badge ${item.type}">${item.badge}</span>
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
    `).join("");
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

  // Modals
  const overlay = document.getElementById("overlay");

  function openModal(id) {
    closeModals();
    document.getElementById(id).classList.add("open");
    overlay.classList.add("open");
  }

  function closeModals() {
    document.querySelectorAll(".modal.open").forEach((m) => m.classList.remove("open"));
    overlay.classList.remove("open");
  }

  function handleStartOrder(isFreeDraft = false) {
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

    const lines = [
      isFreeDraft
        ? `👀 *ÜCRETSİZ TASLAK & FİYAT TALEBİ — ${cfg.brandName.toLocaleUpperCase("tr-TR")}*`
        : `🚀 *YENİ WEB SİTESİ SİPARİŞİ — ${cfg.brandName.toLocaleUpperCase("tr-TR")}*`,
      `Talep No: *${refNo}*`,
      ``,
      `*MÜŞTERİ & İŞLETME:*`,
      `• İşletme: ${biz || "Belirtilecek"}`,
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
      `_(%30 Başlangıç: ${formatTRY(deposit)} • Teslim: ${pkg.delivery})_`
    ].filter((l) => l !== null).join("\n");

    document.getElementById("orderReceiptText").textContent = lines;
    document.getElementById("orderWaLink").href = waLink(lines);
    openModal("orderModal");
  }

  function bindEvents() {
    overlay.addEventListener("click", closeModals);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModals();
    });

    document.getElementById("openDemoModalBtn").addEventListener("click", () => openModal("demoModal"));
    document.getElementById("bannerDemoBtn").addEventListener("click", () => openModal("demoModal"));
    document.getElementById("startOrderBtn").addEventListener("click", () => handleStartOrder(false));
    document.getElementById("requestFreeDraftFromWizardBtn").addEventListener("click", () => handleStartOrder(true));

    document.getElementById("demoForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const biz = document.getElementById("dBiz").value.trim();
      const sector = document.getElementById("dSector").value;
      const insta = document.getElementById("dInsta").value.trim() || "Belirtilmedi";

      const msg = [
        `✨ *24 SAATTE ÜCRETSİZ TASLAK TALEBİ — ${cfg.brandName.toLocaleUpperCase("tr-TR")}*`,
        `• İşletme Adı: ${biz}`,
        `• Sektör: ${sector}`,
        `• Instagram / Not: ${insta}`,
        ``,
        `Merhaba, işletmem için ücretsiz önizleme taslağı hazırlayabilir misiniz?`
      ].join("\n");

      document.getElementById("orderReceiptText").textContent = msg;
      document.getElementById("orderWaLink").href = waLink(msg);
      e.target.reset();
      openModal("orderModal");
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

      if (target.closest("[data-close-modal]")) {
        closeModals();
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
  renderPricing();
  renderWizard();
  renderPortfolio();
  renderFaqs();
  bindEvents();
})();
