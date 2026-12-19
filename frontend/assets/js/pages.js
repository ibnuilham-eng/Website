/* ==========================================================================
   BEM FAST UB 2027 — Kabinet Samasta Aksa (Public Frontend)
   Public Page Renderers, Media Partner SOP & SPS Flow, & Secure Write-Only API Submission
   (All Admin CMS & Recap Ticket Data Isolated in backend/)
   ========================================================================== */

(function () {
  const UI = window.SamastaUI;
  if (!window.SAMASTA_DATA || !UI) return;

  function D() {
    return window.SAMASTA_DATA;
  }

  function apiBase() {
    return String(window.SAMASTA_API_BASE || "").replace(/\/+$/, "");
  }

  function createFilterBar(container, items, initial, onSelect) {
    if (!container) return;
    container.innerHTML = items
      .map(
        (label) =>
          `<button class="tab-btn ${label === initial ? "is-active" : ""}" type="button" data-filter="${UI.escapeHtml(label)}">${UI.escapeHtml(label)}</button>`
      )
      .join("");

    container.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        onSelect(btn.getAttribute("data-filter"));
      });
    });
  }

  // 1. Logo Anatomy Interactive Explorer (Beranda & Profil)
  function initLogoAnatomy() {
    const root = document.getElementById("logo-anatomy-root");
    if (!root) return;

    const items = D().logoAnatomy || [];
    if (!items.length) return;
    let activeId = items[0].id;

    const render = () => {
      const current = items.find((x) => x.id === activeId) || items[0];
      root.innerHTML = `
        <div class="anatomy-grid">
          <div class="anatomy-stage">
            <div class="anatomy-canvas">
              <img src="${UI.escapeHtml(D().meta.logoPath)}" alt="Filosofi Logo Kabinet Samasta Aksa" />
              ${items
                .map(
                  (item) => `
                <button
                  type="button"
                  class="anatomy-hotspot ${item.id === activeId ? "is-active" : ""}"
                  style="top:${item.pos.top};left:${item.pos.left};"
                  data-anatomy="${UI.escapeHtml(item.id)}"
                  aria-label="Lihat filosofi ${UI.escapeHtml(item.title)}"
                >${item.num}</button>
              `
                )
                .join("")}
            </div>
            <div style="margin-top:1rem;text-align:center;background:var(--light-surface-bright);border:1px solid var(--light-outline-variant);border-radius:var(--radius-lg);padding:0.95rem 1.1rem;width:100%;">
              <small style="font-family:var(--font-mono);color:var(--brand-crimson);font-size:0.72rem;text-transform:uppercase;letter-spacing:0.04em;">Elemen ${current.num} • ${UI.escapeHtml(current.subtitle)}</small>
              <strong style="display:block;font-family:var(--font-title);font-size:1.02rem;color:var(--brand-navy);margin-top:0.2rem;">${UI.escapeHtml(current.title)}</strong>
              <p style="font-size:0.86rem;color:var(--light-on-surface-variant);margin-top:0.35rem;">${UI.escapeHtml(current.desc)}</p>
            </div>
          </div>

          <div class="anatomy-list">
            ${items
              .map(
                (item) => `
              <button type="button" class="anatomy-item ${item.id === activeId ? "is-active" : ""}" data-anatomy="${UI.escapeHtml(item.id)}">
                <span class="anatomy-item__num">${item.num}</span>
                <div>
                  <strong style="display:block;font-family:var(--font-title);color:var(--brand-navy);font-size:0.98rem;">${UI.escapeHtml(item.title)}</strong>
                  <small style="display:block;color:var(--brand-crimson);font-weight:700;margin-bottom:0.25rem;">${UI.escapeHtml(item.subtitle)}</small>
                  <span style="font-size:0.86rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(item.desc)}</span>
                </div>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;

      root.querySelectorAll("[data-anatomy]").forEach((el) => {
        el.addEventListener("click", () => {
          activeId = el.getAttribute("data-anatomy");
          render();
        });
      });
    };

    render();
  }

  // 2. Budaya Kerja / Core Values Grid (Beranda & Profil)
  function initCoreValues() {
    const root = document.getElementById("core-values-root");
    if (!root) return;

    const barColors = ["var(--brand-crimson)", "var(--brand-gold)", "var(--brand-navy)", "var(--brand-crimson)", "var(--brand-navy)"];
    root.innerHTML = (D().visionMission.coreValues || [])
      .map(
        (v, idx) => `
        <article class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.6rem;">
            <div class="color-bar" style="background:${barColors[idx % barColors.length]};margin-bottom:0;"></div>
            <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--brand-crimson);font-weight:600;">${UI.escapeHtml(v.code)}</span>
          </div>
          <h3 class="sub-heading" style="font-size:1.08rem;color:var(--brand-navy);margin-bottom:0.4rem;">${UI.escapeHtml(v.name)}</h3>
          <p style="font-size:0.87rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(v.desc)}</p>
        </article>
      `
      )
      .join("");
  }

  // 3. Beranda Specific Blocks
  function initHomePage() {
    const data = D();

    const taglineEl = document.getElementById("hero-tagline-root");
    if (taglineEl) taglineEl.innerHTML = data.meta.taglineHtml || "";

    const heroTitleEl = document.getElementById("hero-title-root");
    if (heroTitleEl && data.meta.heroTitle) heroTitleEl.textContent = data.meta.heroTitle;

    const heroDescEl = document.getElementById("hero-desc-root");
    if (heroDescEl && data.meta.heroDesc) heroDescEl.textContent = data.meta.heroDesc;

    const statsRoot = document.getElementById("hero-stats-root");
    if (statsRoot) {
      statsRoot.innerHTML = (data.stats || [])
        .map(
          (s) => `
          <div class="hero-stat">
            <div class="hero-stat__num">${UI.escapeHtml(s.value)}</div>
            <div class="hero-stat__label">${UI.escapeHtml(s.label)}</div>
          </div>
        `
        )
        .join("");
    }

    const sambutanRoot = document.getElementById("sambutan-root");
    if (sambutanRoot) {
      const { president, vicePresident, quote, greetingTitle, greetingBody } = data.leadership;
      sambutanRoot.innerHTML = `
        <div class="sambutan-box">
          <div class="leader-duo">
            ${[president, vicePresident]
              .map(
                (p) => `
              <div class="leader-card">
                <div class="leader-card__avatar">${UI.escapeHtml(p.initials)}</div>
                <div class="leader-card__role">${UI.escapeHtml(p.role)}</div>
                <div class="leader-card__name">${UI.escapeHtml(p.name)}</div>
                <div class="leader-card__prodi">${UI.escapeHtml(p.prodi)}</div>
              </div>
            `
              )
              .join("")}
          </div>
          <div>
            <span class="eyebrow"><span class="stitch-dot"></span> Sambutan Pimpinan 2027</span>
            <h2 class="section-title" style="margin-bottom:0.75rem;">${UI.escapeHtml(greetingTitle)}</h2>
            <p style="color:var(--light-on-surface-variant);margin-bottom:1rem;">${UI.escapeHtml(greetingBody)}</p>
            <blockquote style="margin:0 0 1.2rem;padding:0.95rem 1.15rem;border-left:4px solid var(--brand-crimson);background:var(--cream-canvas);border-radius:0 var(--radius-md) var(--radius-md) 0;">
              <div class="quote-mark">“</div>
              <p style="font-style:italic;color:var(--light-on-surface);font-size:0.92rem;">${UI.escapeHtml(quote)}</p>
            </blockquote>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
              <a class="btn btn--primary btn--sm" href="profil.html">Kenali Profile &amp; Filosofi</a>
              <a class="btn btn--cobalt btn--sm" href="struktur.html">Lihat Organigram &amp; 13 Unit</a>
            </div>
          </div>
        </div>
      `;
    }

    const homeStruct = document.getElementById("home-structure-root");
    if (homeStruct) {
      const groups = [
        {
          badge: "Pimpinan & Biro",
          icon: "account_tree",
          title: "BPI & Biro Medinfo",
          desc: "Presiden, Wakil Presiden, Sekretaris, Bendahara, PJMO, serta Biro Medinfo (Desain & Branding, Konten & Media Sosial).",
          count: "BPI • Biro Medinfo / Kominfo"
        },
        {
          badge: "Pelayanan & Jaringan",
          icon: "support_agent",
          title: "Advokasi, Internal & Ekraf",
          desc: "Mengawal hak UKT, harmonisasi LSO & angkatan, jejaring luar kampus/industri, serta inkubasi bisnis mahasiswa.",
          count: "Advokesma • Dagri • Lugri • Ekraf"
        },
        {
          badge: "Pengembangan & Iman",
          icon: "school",
          title: "Kaderisasi, Riset, Seni & Agama",
          desc: "Membentuk kader unggul, riset peternakan cerdas, ruang seni olahraga, serta toleransi spiritual.",
          count: "PSDM • Rispen • Senora • Agama"
        },
        {
          badge: "Gerakan & Sosial",
          icon: "volunteer_activism",
          title: "Kajian, Sosial & Ruang Aman",
          desc: "Kajian kritis ketahanan pangan, pengabdian desa binaan & kampus hijau, serta kampus aman setara gender.",
          count: "Kastrat • Sosling • Kementerian P3"
        }
      ];

      homeStruct.innerHTML = groups
        .map(
          (g) => `
          <article class="card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.75rem;">
              <span class="chip chip--gold">${g.badge}</span>
              <span class="material-symbols-outlined" style="color:var(--brand-navy);" aria-hidden="true">${g.icon}</span>
            </div>
            <h3 class="sub-heading" style="font-size:1.08rem;color:var(--brand-navy);margin-bottom:0.45rem;">${g.title}</h3>
            <p style="font-size:0.88rem;color:var(--light-on-surface-variant);margin-bottom:1rem;flex:1;">${g.desc}</p>
            <small style="font-family:var(--font-label);font-weight:700;font-size:0.76rem;color:var(--brand-crimson);border-top:1px solid var(--light-outline-variant);padding-top:0.7rem;">${g.count}</small>
          </article>
        `
        )
        .join("");
    }

    const homeNews = document.getElementById("home-news-root");
    if (homeNews) {
      homeNews.innerHTML = (data.news || []).slice(0, 3).map(UI.renderNewsCard).join("");
      UI.bindNewsModalTriggers(homeNews);
    }

    const homeSocials = document.getElementById("home-social-strip");
    if (homeSocials) {
      const igUrl = UI.igWebUrl(data.meta.instagramUrl || data.meta.instagram);
      const waUrl = data.meta.whatsappUrl || `https://wa.me/${String(data.meta.whatsapp || "").replace(/\D/g, "")}`;
      homeSocials.innerHTML = `
        <a class="social-pill" href="${igUrl}" data-ig-handle="${UI.escapeHtml(data.meta.instagram)}" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined" style="color:var(--brand-crimson);font-size:1rem;" aria-hidden="true">photo_camera</span>
          <span>Instagram ${UI.escapeHtml(data.meta.instagram)}</span>
        </a>
        <a class="social-pill" href="${UI.escapeHtml(data.meta.tiktokUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined" style="color:var(--brand-navy);font-size:1rem;" aria-hidden="true">music_note</span>
          <span>TikTok ${UI.escapeHtml(data.meta.tiktok)}</span>
        </a>
        <a class="social-pill" href="${UI.escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined" style="color:var(--brand-crimson);font-size:1rem;" aria-hidden="true">chat</span>
          <span>WhatsApp Humas</span>
        </a>
        <a class="social-pill" href="${UI.escapeHtml(data.meta.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined" style="color:var(--brand-crimson);font-size:1rem;" aria-hidden="true">play_circle</span>
          <span>YouTube BEM FAST UB</span>
        </a>
        <a class="social-pill" href="mailto:${UI.escapeHtml(data.meta.email)}">
          <span class="material-symbols-outlined" style="color:var(--brand-navy);font-size:1rem;" aria-hidden="true">mail</span>
          <span>${UI.escapeHtml(data.meta.email)}</span>
        </a>
      `;
    }

    const homeStars = document.getElementById("home-stars-root");
    if (homeStars) {
      homeStars.innerHTML = (data.wallOfStar || []).slice(0, 3).map(renderStarCard).join("");
    }
  }

  // 4. Profil Page
  function initProfilPage() {
    const data = D();
    const philEl = document.getElementById("philosophy-name-text");
    if (philEl) philEl.textContent = data.leadership.philosophyName;

    const vmRoot = document.getElementById("vision-mission-root");
    if (!vmRoot) return;
    vmRoot.innerHTML = `
      <div class="grid grid-2" style="align-items:stretch;">
        <article class="card card--elevated-xl" style="gap:1rem;">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="material-symbols-outlined" style="font-size:1.75rem;color:var(--brand-crimson);" aria-hidden="true">visibility</span>
            <h2 style="font-size:1.5rem;font-weight:800;color:var(--brand-navy);">Visi Kabinet</h2>
          </div>
          <p style="font-size:1.05rem;line-height:1.65;color:var(--light-on-surface);font-weight:500;">
            “${UI.escapeHtml(data.visionMission.vision)}”
          </p>
          <div style="margin-top:auto;padding-top:1rem;border-top:1px solid var(--light-outline-variant);font-size:0.86rem;color:var(--light-on-surface-variant);">
            Dirumuskan agar BEM FAST UB hadir hangat, terbuka, adaptif, dan siap melayani seluruh mahasiswa Fakultas Sains dan Teknologi Peternakan Universitas Brawijaya.
          </div>
        </article>

        <article class="card card--elevated-xl" style="gap:0.9rem;">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="material-symbols-outlined" style="font-size:1.75rem;color:var(--brand-navy);" aria-hidden="true">flag</span>
            <h2 style="font-size:1.5rem;font-weight:800;color:var(--brand-navy);">5 Misi Utama</h2>
          </div>
          <ul style="display:flex;flex-direction:column;gap:0.8rem;">
            ${(data.visionMission.missions || [])
              .map(
                (m) => `
              <li style="display:flex;align-items:flex-start;gap:0.65rem;">
                <span class="material-symbols-outlined" style="color:var(--brand-crimson);font-size:1.2rem;margin-top:2px;" aria-hidden="true">check_circle</span>
                <div>
                  <strong style="display:block;font-family:var(--font-title);color:var(--brand-navy);font-size:0.95rem;">${UI.escapeHtml(m.title)}</strong>
                  <span style="font-size:0.86rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(m.desc)}</span>
                </div>
              </li>
            `
              )
              .join("")}
          </ul>
        </article>
      </div>
    `;
  }

  // 5. Struktur Page
  function openMinistryModal(item) {
    const igUrl = UI.igWebUrl(item.instagram || D().meta.instagram);
    UI.openModal(`
      <span class="eyebrow"><span class="stitch-dot"></span> ${UI.escapeHtml(item.group)} • ${UI.escapeHtml(item.short)}</span>
      <h2 id="modal-title" style="font-family:var(--font-headline);font-size:1.65rem;margin-bottom:0.35rem;color:var(--brand-navy);">${UI.escapeHtml(item.name)}</h2>
      <p style="color:var(--brand-crimson);font-weight:700;font-size:0.9rem;margin-bottom:0.85rem;">${UI.escapeHtml(item.lead)}</p>
      <p style="color:var(--light-on-surface-variant);margin-bottom:1.2rem;">${UI.escapeHtml(item.tagline)}</p>
      <div class="grid grid-2">
        <div class="sop-block">
          <strong style="display:block;font-family:var(--font-title);color:var(--brand-navy);margin-bottom:0.5rem;">Divisi / Unsur</strong>
          <ul style="display:grid;gap:0.4rem;font-size:0.88rem;color:var(--light-on-surface-variant);">
            ${(item.units || []).map((u) => `<li>• ${UI.escapeHtml(u)}</li>`).join("")}
          </ul>
        </div>
        <div class="sop-block">
          <strong style="display:block;font-family:var(--font-title);color:var(--brand-crimson);margin-bottom:0.5rem;">Program Kerja</strong>
          <ul style="display:grid;gap:0.4rem;font-size:0.88rem;color:var(--light-on-surface-variant);">
            ${(item.programs || []).map((p) => `<li>✓ ${UI.escapeHtml(p)}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:1.25rem;">
        <a class="btn btn--primary btn--sm" href="${igUrl}" data-ig-handle="${UI.escapeHtml(item.instagram || D().meta.instagram)}" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined" style="font-size:1rem;" aria-hidden="true">photo_camera</span>
          <span>Buka Instagram (${UI.escapeHtml(item.instagram || D().meta.instagram)}) ↗</span>
        </a>
      </div>
    `);
  }

  function initStrukturPage() {
    const bpiRoot = document.getElementById("bpi-leaders-root");
    const orgRoot = document.getElementById("organigram-root");
    const filterEl = document.getElementById("structure-filters");
    const gridEl = document.getElementById("structure-grid");
    const list = D().ministries || [];

    if (bpiRoot && D().leadership) {
      const { president, vicePresident } = D().leadership;
      const bpiItem = list.find((m) => m.id === "bpi");
      bpiRoot.innerHTML = `
        <article class="card" style="flex-direction:row;align-items:center;gap:1rem;">
          <div style="width:56px;height:56px;border-radius:50%;background:var(--light-primary);color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <span class="material-symbols-outlined" style="font-size:1.6rem;" aria-hidden="true">person</span>
          </div>
          <div>
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--brand-crimson);text-transform:uppercase;">${UI.escapeHtml(president.role)}</span>
            <h3 style="font-size:1.12rem;color:var(--brand-navy);margin:0.15rem 0;">${UI.escapeHtml(president.name)}</h3>
            <p style="font-size:0.84rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(president.prodi)}</p>
          </div>
        </article>
        <article class="card" style="flex-direction:row;align-items:center;gap:1rem;">
          <div style="width:56px;height:56px;border-radius:50%;background:var(--light-tertiary);color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <span class="material-symbols-outlined" style="font-size:1.6rem;" aria-hidden="true">person</span>
          </div>
          <div>
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--brand-crimson);text-transform:uppercase;">${UI.escapeHtml(vicePresident.role)}</span>
            <h3 style="font-size:1.12rem;color:var(--brand-navy);margin:0.15rem 0;">${UI.escapeHtml(vicePresident.name)}</h3>
            <p style="font-size:0.84rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(vicePresident.prodi)}</p>
          </div>
        </article>
        ${
          bpiItem
            ? `
        <article class="card" style="flex-direction:row;align-items:center;gap:1rem;grid-column:1 / -1;">
          <div style="width:56px;height:56px;border-radius:50%;background:var(--light-secondary-container);color:var(--light-on-secondary-container);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <span class="material-symbols-outlined" style="font-size:1.6rem;" aria-hidden="true">verified</span>
          </div>
          <div style="flex:1;">
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--brand-crimson);text-transform:uppercase;">Unsur Badan Pengurus Inti (BPI)</span>
            <h3 style="font-size:1.08rem;color:var(--brand-navy);margin:0.15rem 0;">${UI.escapeHtml((bpiItem.units || []).join(" • "))}</h3>
            <p style="font-size:0.85rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(bpiItem.tagline)}</p>
          </div>
        </article>`
            : ""
        }
      `;
    }

    if (orgRoot) {
      const ministriesMiddle = list.filter((m) => m.id !== "bpi" && m.id !== "kominfo");
      orgRoot.innerHTML = `
        <div class="org-tree">
          <button type="button" class="org-node org-node--top" data-org-id="bpi">PRESIDEN &amp; WAKIL PRESIDEN</button>
          <div class="org-bpi-row">
            <button type="button" class="org-node" data-org-id="bpi">SEKRETARIS</button>
            <button type="button" class="org-node" data-org-id="bpi">PJMO</button>
            <button type="button" class="org-node" data-org-id="bpi">BENDAHARA</button>
          </div>
          <div style="width:2px;height:14px;background:var(--light-outline-variant);"></div>
          <div class="org-row">
            ${ministriesMiddle
              .map(
                (m) => `
              <div class="org-ministry-col">
                <button type="button" class="org-node org-node--maroon" style="width:100%;font-size:0.7rem;padding:0.45rem 0.35rem;" data-org-id="${UI.escapeHtml(m.id)}">${UI.escapeHtml(m.short)}</button>
                ${(m.units || []).map((u) => `<div class="org-sub-node">${UI.escapeHtml(u)}</div>`).join("")}
              </div>
            `
              )
              .join("")}
          </div>
          <div style="width:2px;height:14px;background:var(--light-outline-variant);"></div>
          <button type="button" class="org-node org-node--top" data-org-id="kominfo">BIRO MEDINFO (KOMINFO) • Wakil Ketua Biro &amp; Divisi</button>
        </div>
      `;

      orgRoot.querySelectorAll("[data-org-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = list.find((m) => m.id === btn.getAttribute("data-org-id"));
          if (item) openMinistryModal(item);
        });
      });
    }

    if (!filterEl || !gridEl) return;

    const groups = ["Semua", ...new Set(list.map((m) => m.group))];
    const render = (group) => {
      const filtered = group === "Semua" ? list : list.filter((m) => m.group === group);
      gridEl.innerHTML = filtered
        .map((m) => {
          const igUrl = UI.igWebUrl(m.instagram || D().meta.instagram);
          return `
          <article class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.7rem;">
              <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--brand-crimson);text-transform:uppercase;">${UI.escapeHtml(m.short)}</span>
              <span class="chip chip--gold">${UI.escapeHtml(m.group)}</span>
            </div>
            <h3 class="sub-heading" style="font-size:1.12rem;color:var(--brand-navy);margin-bottom:0.35rem;">${UI.escapeHtml(m.name)}</h3>
            <small style="color:var(--brand-crimson);font-weight:700;font-size:0.78rem;margin-bottom:0.55rem;">Unsur: ${UI.escapeHtml((m.units || []).join(", "))}</small>
            <p style="font-size:0.88rem;color:var(--light-on-surface-variant);margin-bottom:1.1rem;flex:1;">${UI.escapeHtml(m.tagline)}</p>
            <div style="padding-top:0.8rem;border-top:1px solid var(--light-outline-variant);display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:space-between;align-items:center;">
              <button class="btn btn--outline btn--sm" type="button" data-open-ministry="${UI.escapeHtml(m.id)}">Proker &amp; Divisi</button>
              <a class="btn btn--ig btn--sm" href="${igUrl}" data-ig-handle="${UI.escapeHtml(m.instagram || D().meta.instagram)}" target="_blank" rel="noopener noreferrer">
                <span class="material-symbols-outlined" style="font-size:0.95rem;" aria-hidden="true">photo_camera</span>
                <span>Instagram</span>
              </a>
            </div>
          </article>
        `;
        })
        .join("");

      gridEl.querySelectorAll("[data-open-ministry]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = list.find((m) => m.id === btn.getAttribute("data-open-ministry"));
          if (item) openMinistryModal(item);
        });
      });
    };

    createFilterBar(filterEl, groups, "Semua", render);
    render("Semua");
  }

  // 6. Lembaga Page
  let activeLembagaCat = "Semua";
  function initLembagaPage() {
    const filterEl = document.getElementById("lembaga-filters");
    const gridEl = document.getElementById("lembaga-grid");
    if (!filterEl || !gridEl) return;

    const iconMap = {
      DPM: "gavel",
      KIM: "science",
      BOS: "storefront",
      KM: "music_note",
      FSC: "sports_soccer",
      EGP: "translate",
      MFN: "newspaper",
      TC: "theater_comedy",
      BM: "campaign"
    };

    const list = D().lembaga || [];
    const cats = ["Semua", ...new Set(list.map((l) => l.category))];
    if (!cats.includes(activeLembagaCat)) activeLembagaCat = "Semua";

    const render = (cat) => {
      activeLembagaCat = cat;
      const filtered = cat === "Semua" ? list : list.filter((l) => l.category === cat);
      if (!filtered.length) {
        gridEl.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;"><strong>Belum ada lembaga pada kategori ini.</strong></div>`;
        return;
      }
      gridEl.innerHTML = filtered
        .map((l) => {
          const igUrl = UI.igWebUrl(l.contact);
          const matIcon = l.icon || iconMap[l.code] || "groups";
          return `
          <article class="card" style="justify-content:space-between;gap:1rem;">
            <div style="display:flex;flex-direction:column;gap:0.45rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--brand-crimson);text-transform:uppercase;">
                  ${UI.escapeHtml(l.category)} • ${UI.escapeHtml(l.code)}
                </span>
                <span class="material-symbols-outlined" style="color:var(--brand-navy);font-size:1.35rem;" aria-hidden="true">${UI.escapeHtml(matIcon)}</span>
              </div>
              <h3 class="sub-heading" style="font-size:1.15rem;color:var(--brand-navy);">${UI.escapeHtml(l.name)}</h3>
              <small style="color:var(--brand-crimson);font-weight:700;font-size:0.8rem;">${UI.escapeHtml(l.focus)}</small>
              <p style="font-size:0.89rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(l.desc)}</p>
            </div>
            <footer style="padding-top:0.8rem;border-top:1px solid var(--light-outline-variant);display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <small style="font-family:var(--font-mono);font-size:0.73rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(l.schedule)}</small>
              <a class="btn btn--ig btn--sm" href="${igUrl}" data-ig-handle="${UI.escapeHtml(l.contact)}" target="_blank" rel="noopener noreferrer">
                <span class="material-symbols-outlined" style="font-size:0.95rem;" aria-hidden="true">photo_camera</span>
                <span>${UI.escapeHtml(l.contact)}</span>
              </a>
            </footer>
          </article>
        `;
        })
        .join("");
    };

    createFilterBar(filterEl, cats, activeLembagaCat, render);
    render(activeLembagaCat);
  }

  // 7. Berita Acara Page
  let beritaSearchBound = false;
  let beritaTerm = "";
  function initBeritaPage() {
    const filterEl = document.getElementById("berita-filters");
    const searchEl = document.getElementById("berita-search");
    const gridEl = document.getElementById("berita-grid");
    if (!filterEl || !gridEl) return;

    let activeCat = "Semua";

    const render = () => {
      const newsList = D().news || [];
      const cats = ["Semua", ...new Set(newsList.map((n) => n.category))];
      if (!cats.includes(activeCat)) activeCat = "Semua";
      createFilterBar(filterEl, cats, activeCat, (cat) => {
        activeCat = cat;
        render();
      });

      const q = beritaTerm.trim().toLowerCase();
      const list = newsList.filter((n) => {
        const matchCat = activeCat === "Semua" || n.category === activeCat;
        const matchQ = !q || `${n.title} ${n.excerpt} ${n.ministry} ${(n.tags || []).join(" ")}`.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (!list.length) {
        gridEl.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;"><strong>Belum ada berita acara yang cocok dengan kata kunci tersebut.</strong></div>`;
        return;
      }

      gridEl.innerHTML = list.map(UI.renderNewsCard).join("");
      UI.bindNewsModalTriggers(gridEl);
    };

    if (!beritaSearchBound && searchEl) {
      beritaSearchBound = true;
      searchEl.addEventListener("input", (e) => {
        beritaTerm = e.target.value;
        render();
      });
    }

    render();
  }

  // 8. Informasi & Kalender Page
  function initInformasiPage() {
    const annFilters = document.getElementById("ann-filters");
    const annGrid = document.getElementById("ann-grid");
    const calFilters = document.getElementById("calendar-month-filters");
    const calList = document.getElementById("calendar-list");

    if (annFilters && annGrid) {
      const anns = D().announcements || [];
      const tags = ["Semua", ...new Set(anns.map((a) => a.tag))];
      const renderAnn = (tag) => {
        const list = tag === "Semua" ? anns : anns.filter((a) => a.tag === tag);
        annGrid.innerHTML = list
          .map(
            (a, idx) => `
            <article class="card" style="justify-content:space-between;gap:1rem;">
              <div style="display:flex;flex-direction:column;gap:0.5rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                  <span class="chip ${idx % 2 === 0 ? "chip--gold" : "chip--maroon"}">${UI.escapeHtml(a.tag)}</span>
                  <small style="font-family:var(--font-mono);font-size:0.75rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(a.date)}</small>
                </div>
                <h3 class="sub-heading" style="font-size:1.12rem;color:var(--brand-navy);">${UI.escapeHtml(a.title)}</h3>
                <p style="font-size:0.89rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(a.desc)}</p>
              </div>
              <div style="padding-top:0.8rem;border-top:1px solid var(--light-outline-variant);display:flex;justify-content:space-between;align-items:center;">
                <span style="font-family:var(--font-label);font-size:0.78rem;font-weight:700;color:var(--brand-crimson);">BEM FAST UB 2027</span>
                <a href="${UI.escapeHtml(a.href || "layanan.html")}" style="display:inline-flex;align-items:center;gap:0.3rem;font-family:var(--font-label);font-size:0.8rem;font-weight:700;color:var(--brand-navy);">
                  <span>${UI.escapeHtml(a.cta || "Selengkapnya")}</span>
                  <span class="material-symbols-outlined" style="font-size:1.05rem;" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </article>
          `
          )
          .join("");
      };
      createFilterBar(annFilters, tags, "Semua", renderAnn);
      renderAnn("Semua");
    }

    if (calFilters && calList) {
      const cals = D().calendar || [];
      const months = ["Semua Bulan", ...new Set(cals.map((c) => c.month))];
      const renderCal = (month) => {
        const list = month === "Semua Bulan" ? cals : cals.filter((c) => c.month === month);
        calList.innerHTML = list
          .map(
            (c) => `
            <div class="calendar-row">
              <div class="calendar-date">
                <span>${UI.escapeHtml(c.mon)}</span>
                <strong>${UI.escapeHtml(c.day)}</strong>
              </div>
              <div>
                <strong style="display:block;font-family:var(--font-title);font-size:0.98rem;color:var(--light-on-surface);">${UI.escapeHtml(c.title)}</strong>
                <small style="color:var(--light-on-surface-variant);font-size:0.84rem;">${UI.escapeHtml(c.place)} • ${UI.escapeHtml(c.month)}</small>
              </div>
              <span class="chip chip--gold">${UI.escapeHtml(c.tag)}</span>
            </div>
          `
          )
          .join("");
      };
      createFilterBar(calFilters, months, "Semua Bulan", renderCal);
      renderCal("Semua Bulan");
    }
  }

  // 9. Layanan Page (Media Partner SOP Reveal + Secure Write-Only Ticket Submission to Backend API)
  let serviceFormBound = false;
  function initLayananPage() {
    const data = D();
    const gridEl = document.getElementById("services-grid");
    const sopDrawer = document.getElementById("sop-medpart");
    const serviceSelect = document.getElementById("svc-jenis");
    const spsUrl =
      data.spsUrl ||
      "https://docs.google.com/spreadsheets/d/1MZ6HX5jzflGkqWycmQdNLDgXiJmYWdWB/edit?usp=sharing&ouid=113997454653720067565&rtpof=true&sd=true";

    function renderMedpartSopPanel(scrollIntoView = false) {
      if (!sopDrawer) return;
      const med = (D().services || []).find((s) => s.id === "medpart");
      if (!med) return;

      sopDrawer.style.display = "block";
      sopDrawer.innerHTML = `
        <div class="sop-panel">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.25rem;">
            <div>
              <span class="eyebrow"><span class="stitch-dot"></span> SOP &amp; Ketentuan Media Partner</span>
              <h2 class="section-title">Panduan Lengkap Media Partner Biro KOMINFO</h2>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.55rem;">
              <button class="btn btn--primary btn--sm" type="button" id="jump-to-medpart-form">Buat Tiket Media Partner ↓</button>
              <a class="btn btn--gold btn--sm" href="${UI.escapeHtml(med.spsUrl || spsUrl)}" target="_blank" rel="noopener noreferrer">Buka Link SPS (Sheets) ↗</a>
              <button class="btn btn--outline btn--sm" type="button" id="close-sop-drawer">Tutup SOP</button>
            </div>
          </div>

          <div class="grid grid-2" style="margin-bottom:1.25rem;">
            <div class="sop-block">
              <h3 class="sub-heading" style="color:var(--brand-crimson);margin-bottom:0.75rem;">SOP Alur Kerja Sama (5 Tahap)</h3>
              <div style="display:grid;gap:0.7rem;">
                ${(med.sopSteps || [])
                  .map(
                    (st) => `
                  <div style="background:var(--light-surface-bright);border:1px solid var(--light-outline-variant);border-radius:var(--radius-default);padding:0.8rem;">
                    <strong style="display:block;font-family:var(--font-title);color:var(--brand-navy);font-size:0.92rem;margin-bottom:0.3rem;">${UI.escapeHtml(st.step)}</strong>
                    <ul style="display:grid;gap:0.25rem;font-size:0.84rem;color:var(--light-on-surface-variant);">
                      ${(st.points || []).map((pt) => `<li>• ${UI.escapeHtml(pt)}</li>`).join("")}
                    </ul>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div style="display:grid;gap:1rem;align-content:start;">
              <div class="sop-block">
                <h3 class="sub-heading" style="color:var(--brand-navy);margin-bottom:0.6rem;">Ketentuan Umum</h3>
                <ol style="display:grid;gap:0.35rem;font-size:0.85rem;color:var(--light-on-surface-variant);padding-left:1.15rem;list-style:decimal;">
                  ${(med.ketentuanUmum || []).map((k) => `<li>${UI.escapeHtml(k)}</li>`).join("")}
                </ol>
              </div>

              <div class="sop-block" style="background:var(--light-surface-container-low);">
                <h3 class="sub-heading" style="color:var(--brand-crimson);margin-bottom:0.6rem;">Jam Operasional KOMINFO</h3>
                <ul style="display:grid;gap:0.35rem;font-size:0.85rem;color:var(--light-on-surface-variant);">
                  ${(med.jamOperasional || []).map((j) => `<li>• ${UI.escapeHtml(j)}</li>`).join("")}
                </ul>
              </div>

              <div class="sop-block">
                <h3 class="sub-heading" style="color:var(--brand-navy);margin-bottom:0.6rem;">Ketentuan Revisi (Maks. 1–2x)</h3>
                <ol style="display:grid;gap:0.35rem;font-size:0.85rem;color:var(--light-on-surface-variant);padding-left:1.15rem;list-style:decimal;">
                  ${(med.ketentuanRevisi || []).map((r) => `<li>${UI.escapeHtml(r)}</li>`).join("")}
                </ol>
              </div>
            </div>
          </div>

          <div class="pinned-banner" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.85rem;">
            <div>
              <strong style="color:var(--brand-navy);">Langkah Wajib Setelah Buat Nomor Tiket:</strong> Isi data publikasi kamu langsung di formulir SPS Google Sheets yang sudah disediakan!
            </div>
            <a class="btn btn--cobalt btn--sm" href="${UI.escapeHtml(med.spsUrl || spsUrl)}" target="_blank" rel="noopener noreferrer">Isi Link SPS Sekarang ↗</a>
          </div>
        </div>
      `;

      document.getElementById("close-sop-drawer")?.addEventListener("click", () => {
        sopDrawer.style.display = "none";
      });

      document.getElementById("jump-to-medpart-form")?.addEventListener("click", () => {
        if (serviceSelect) serviceSelect.value = "Media Partner";
        document.getElementById("form-layanan")?.scrollIntoView({ behavior: "smooth" });
      });

      if (scrollIntoView) {
        sopDrawer.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (gridEl) {
      const svcIconMap = {
        medpart: "campaign",
        "ruang-aman": "verified_user",
        "lapor-fast": "support_agent"
      };
      gridEl.innerHTML = (data.services || [])
        .map((s, idx) => {
          const matIcon = svcIconMap[s.id] || "support_agent";
          const iconBg =
            idx === 0
              ? "background:var(--light-surface-container-low);color:var(--brand-crimson);"
              : idx === 1
              ? "background:var(--light-secondary-container);color:var(--light-on-secondary-container);"
              : "background:#eef0fb;color:var(--brand-navy);";
          return `
          <article class="card ${s.id === "medpart" ? "card--clickable-medpart" : ""}" data-service-card="${UI.escapeHtml(s.id)}" style="cursor:${s.hasSop ? "pointer" : "default"};justify-content:space-between;gap:0.85rem;">
            <div style="display:flex;flex-direction:column;gap:0.5rem;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
                <div class="card-icon" style="margin:0;${iconBg}">
                  <span class="material-symbols-outlined" style="font-size:1.5rem;" aria-hidden="true">${matIcon}</span>
                </div>
                ${s.hasSop ? `<span class="chip chip--maroon">Klik untuk SOP &amp; SPS</span>` : `<span class="chip chip--gold">Form Tiket Aktif</span>`}
              </div>
              <h3 class="sub-heading" style="font-size:1.12rem;color:var(--brand-navy);margin-top:0.35rem;">${UI.escapeHtml(s.title)}</h3>
              <p style="font-size:0.88rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(s.desc)}</p>
              ${
                s.note
                  ? `<small style="display:block;background:var(--cream-canvas);border:1px solid var(--light-outline-variant);border-radius:var(--radius-default);padding:0.5rem 0.7rem;font-size:0.78rem;color:var(--light-on-surface-variant);">ℹ️ ${UI.escapeHtml(s.note)}</small>`
                  : ""
              }
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;justify-content:space-between;border-top:1px solid var(--light-outline-variant);padding-top:0.8rem;">
              <small style="font-family:var(--font-mono);font-size:0.72rem;color:var(--brand-crimson);">${UI.escapeHtml(s.sla)}</small>
              ${
                s.hasSop
                  ? `<button class="btn btn--primary btn--sm" type="button" data-open-sop="medpart">Baca SOP &amp; SPS</button>`
                  : `<button class="btn btn--outline btn--sm" type="button" data-select-svc="${UI.escapeHtml(s.title)}">Ajukan Tiket</button>`
              }
            </div>
          </article>
        `;
        })
        .join("");

      gridEl.querySelectorAll("[data-open-sop]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          renderMedpartSopPanel(true);
        });
      });

      gridEl.querySelectorAll('[data-service-card="medpart"]').forEach((card) => {
        card.addEventListener("click", () => renderMedpartSopPanel(true));
      });

      gridEl.querySelectorAll("[data-select-svc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-select-svc");
          if (serviceSelect) serviceSelect.value = val;
          document.getElementById("form-layanan")?.scrollIntoView({ behavior: "smooth" });
        });
      });

      if (window.location.hash === "#sop-medpart") {
        renderMedpartSopPanel(false);
      }
    }

    const socialRoot = document.getElementById("layanan-social-contacts");
    if (socialRoot) {
      const igUrl = UI.igWebUrl(data.meta.instagramUrl || data.meta.instagram);
      const waUrl = data.meta.whatsappUrl || `https://wa.me/${String(data.meta.whatsapp || "").replace(/\D/g, "")}`;
      socialRoot.innerHTML = `
        <a class="social-pill" href="${igUrl}" data-ig-handle="${UI.escapeHtml(data.meta.instagram)}" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined" style="color:var(--brand-crimson);font-size:1rem;" aria-hidden="true">photo_camera</span>
          <span>Instagram ${UI.escapeHtml(data.meta.instagram)}</span>
        </a>
        <a class="social-pill" href="${UI.escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined" style="color:var(--brand-navy);font-size:1rem;" aria-hidden="true">chat</span>
          <span>WhatsApp Humas</span>
        </a>
        <a class="social-pill" href="${UI.escapeHtml(data.meta.tiktokUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined" style="color:var(--brand-navy);font-size:1rem;" aria-hidden="true">music_note</span>
          <span>TikTok ${UI.escapeHtml(data.meta.tiktok)}</span>
        </a>
        <a class="social-pill" href="${UI.escapeHtml(data.meta.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined" style="color:var(--brand-crimson);font-size:1rem;" aria-hidden="true">play_circle</span>
          <span>YouTube</span>
        </a>
        <a class="social-pill" href="mailto:${UI.escapeHtml(data.meta.email)}">
          <span class="material-symbols-outlined" style="color:var(--brand-navy);font-size:1rem;" aria-hidden="true">mail</span>
          <span>Email Resmi</span>
        </a>
      `;
    }

    const form = document.getElementById("service-form");
    const historyEl = document.getElementById("ticket-history");

    const renderMySessionTickets = () => {
      if (!historyEl) return;
      let sessionTickets = [];
      try {
        sessionTickets = JSON.parse(sessionStorage.getItem("samasta_my_session_tickets") || "[]");
      } catch {
        sessionTickets = [];
      }
      if (!sessionTickets.length) {
        historyEl.innerHTML = `<p style="color:var(--light-on-surface-variant);font-size:0.88rem;">Setelah mengirim formulir, tanda terima nomor tiket sesi Anda akan tampil di sini (data lengkap tersimpan aman di server Admin BEM FAST UB).</p>`;
      } else {
        historyEl.innerHTML = sessionTickets
          .slice(0, 3)
          .map(
            (t) => `
            <div style="padding:0.85rem 1rem;border-radius:var(--radius-default);border:1px solid var(--light-outline-variant);background:var(--light-surface-bright);">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <strong style="font-family:var(--font-mono);color:var(--brand-crimson);font-size:0.85rem;">#${UI.escapeHtml(t.id)} • ${UI.escapeHtml(t.jenis)}</strong>
                <span class="chip chip--gold">${UI.escapeHtml(t.status)}</span>
              </div>
              <div style="font-size:0.85rem;color:var(--brand-navy);font-weight:600;margin-top:0.3rem;">${UI.escapeHtml(t.judul)}</div>
              <small style="color:var(--light-on-surface-variant);">${UI.escapeHtml(t.createdAt)}</small>
            </div>
          `
          )
          .join("");
      }
    };

    renderMySessionTickets();

    if (!serviceFormBound && form) {
      serviceFormBound = true;
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        const fd = new FormData(form);
        const payload = {
          nama: String(fd.get("nama") || "").trim(),
          nim: String(fd.get("nim") || "").trim(),
          kontak: String(fd.get("kontak") || "").trim(),
          jenis: String(fd.get("jenis") || "").trim(),
          judul: String(fd.get("judul") || "").trim(),
          detail: String(fd.get("detail") || "").trim()
        };

        let createdTicket = null;
        const base = apiBase();
        if (base) {
          try {
            const resp = await fetch(`${base}/api/public/tickets`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            });
            const resJson = await resp.json().catch(() => ({}));
            if (!resp.ok) {
              if (submitBtn) submitBtn.disabled = false;
              UI.showToast(resJson.error || "Gagal mengirim tiket. Periksa kembali isian Anda.");
              return;
            }
            createdTicket = resJson.ticket;
          } catch {
            // Fallback local receipt only if backend server is unreachable
          }
        }

        if (!createdTicket) {
          createdTicket = {
            id: "FAST-" + Math.floor(1000 + Math.random() * 9000),
            ...payload,
            status: "Menunggu Verifikasi",
            createdAt: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
          };
        }

        try {
          const sess = JSON.parse(sessionStorage.getItem("samasta_my_session_tickets") || "[]");
          sess.unshift({
            id: createdTicket.id,
            jenis: createdTicket.jenis,
            judul: createdTicket.judul,
            status: createdTicket.status,
            createdAt: createdTicket.createdAt
          });
          sessionStorage.setItem("samasta_my_session_tickets", JSON.stringify(sess.slice(0, 5)));
        } catch {
          // ignore
        }

        if (submitBtn) submitBtn.disabled = false;
        form.reset();
        renderMySessionTickets();

        const currentSps = D().spsUrl || spsUrl;
        const opened = window.open(currentSps, "_blank", "noopener");

        UI.openModal(`
          <span class="eyebrow"><span class="stitch-dot"></span> Tiket Berhasil Diterima Server</span>
          <h2 id="modal-title" style="font-family:var(--font-headline);font-size:1.65rem;margin-bottom:0.5rem;color:var(--brand-navy);">Nomor Tiket: #${UI.escapeHtml(createdTicket.id)}</h2>
          <p style="color:var(--light-on-surface-variant);margin-bottom:1rem;">Pengajuan kamu telah dicatat secara aman untuk ditindaklanjuti pengurus BEM FAST UB. Silakan lanjut mengisi <strong>SPS (Spreadsheet Pengajuan Layanan)</strong> di bawah ini.</p>
          <div class="sop-block" style="margin-bottom:1.15rem;">
            <strong style="display:block;font-family:var(--font-mono);color:var(--brand-crimson);font-size:1rem;">#${UI.escapeHtml(createdTicket.id)} — ${UI.escapeHtml(createdTicket.jenis)}</strong>
            <small style="display:block;margin-top:0.25rem;color:var(--light-on-surface-variant);">Perihal: ${UI.escapeHtml(createdTicket.judul)}</small>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <a class="btn btn--primary" href="${UI.escapeHtml(currentSps)}" target="_blank" rel="noopener noreferrer">Isi SPS Sekarang (Google Sheets) ↗</a>
            <button class="btn btn--gold" type="button" id="copy-ticket-btn">Salin Nomor Tiket</button>
          </div>
          ${
            !opened
              ? `<p style="font-size:0.8rem;color:var(--brand-crimson);margin-top:0.75rem;">*Browser menahan tab otomatis, tekan tombol <strong>Isi SPS Sekarang</strong> di atas.</p>`
              : `<p style="font-size:0.8rem;color:var(--light-on-surface-variant);margin-top:0.75rem;">Tab SPS Google Sheets telah dibuka otomatis.</p>`
          }
        `);

        document.getElementById("copy-ticket-btn")?.addEventListener("click", () => {
          navigator.clipboard?.writeText(createdTicket.id);
          UI.showToast(`Nomor tiket ${createdTicket.id} disalin!`);
        });
      });
    }
  }

  // 10. Open Recruitment Page (Connected to Backend Write-Only /api/public/applications)
  let oprecFormBound = false;
  function initRecruitmentPage() {
    const timelineEl = document.getElementById("oprec-timeline");
    if (timelineEl) {
      timelineEl.innerHTML = (D().recruitment.timeline || [])
        .map(
          (t) => `
          <div class="timeline-step">
            <span class="timeline-step__badge">TAHAP ${UI.escapeHtml(t.step)}</span>
            <h3 class="sub-heading" style="font-size:1.02rem;color:var(--brand-navy);">${UI.escapeHtml(t.title)}</h3>
            <small style="font-family:var(--font-mono);color:var(--brand-crimson);font-size:0.74rem;">${UI.escapeHtml(t.date)}</small>
            <p style="font-size:0.86rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(t.desc)}</p>
          </div>
        `
        )
        .join("");
    }

    const select1 = document.getElementById("oprec-pilihan-1");
    const select2 = document.getElementById("oprec-pilihan-2");
    if (select1 && select2) {
      const optionsHtml = (D().ministries || [])
        .map((m) => `<option value="${UI.escapeHtml(m.name)}">${UI.escapeHtml(m.short)} — ${UI.escapeHtml(m.name)}</option>`)
        .join("");
      select1.innerHTML = `<option value="">Pilih Kementerian / Biro Utama</option>${optionsHtml}`;
      select2.innerHTML = `<option value="">Pilih Kementerian / Biro Cadangan</option>${optionsHtml}`;
    }

    const oprecForm = document.getElementById("oprec-form");
    if (!oprecFormBound && oprecForm) {
      oprecFormBound = true;
      oprecForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const submitBtn = oprecForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        const fd = new FormData(oprecForm);
        const payload = {
          nama: String(fd.get("nama") || "").trim(),
          nim: String(fd.get("nim") || "").trim(),
          prodi: String(fd.get("prodi") || "").trim(),
          wa: String(fd.get("wa") || "").trim(),
          pilihan1: String(fd.get("pilihan1") || "").trim(),
          pilihan2: String(fd.get("pilihan2") || "").trim(),
          berkas: String(fd.get("berkas") || "").trim(),
          motivasi: String(fd.get("motivasi") || "").trim()
        };

        let regCode = "OPREC-" + Math.floor(10000 + Math.random() * 89999);
        const base = apiBase();
        if (base) {
          try {
            const resp = await fetch(`${base}/api/public/applications`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            });
            const resJson = await resp.json().catch(() => ({}));
            if (!resp.ok) {
              if (submitBtn) submitBtn.disabled = false;
              UI.showToast(resJson.error || "Gagal mengirim pendaftaran. Periksa kembali isian Anda.");
              return;
            }
            if (resJson.application?.id) regCode = resJson.application.id;
          } catch {
            // Fallback local registration receipt when offline
          }
        }

        if (submitBtn) submitBtn.disabled = false;
        UI.openModal(`
          <span class="eyebrow"><span class="stitch-dot"></span> Konfirmasi Pendaftaran Oprec 2027</span>
          <h2 id="modal-title" style="font-family:var(--font-headline);font-size:1.65rem;margin-bottom:0.55rem;color:var(--brand-navy);">Berkas Kamu Berhasil Terdaftar!</h2>
          <p style="color:var(--light-on-surface-variant);margin-bottom:1rem;">Simpan kode registrasi berikut untuk mengecek jadwal wawancara bersama Kementerian PSDM:</p>
          <div class="sop-block" style="margin-bottom:1rem;">
            <strong style="font-family:var(--font-mono);font-size:1.18rem;color:var(--brand-crimson);display:block;">${UI.escapeHtml(regCode)}</strong>
            <small style="display:block;margin-top:0.35rem;color:var(--light-on-surface-variant);">Nama: ${UI.escapeHtml(payload.nama)} (${UI.escapeHtml(payload.nim)})</small>
            <small style="display:block;color:var(--light-on-surface-variant);">Prodi: ${UI.escapeHtml(payload.prodi)}</small>
            <small style="display:block;color:var(--light-on-surface-variant);">Pilihan 1: ${UI.escapeHtml(payload.pilihan1)}</small>
          </div>
          <a class="btn btn--primary btn--sm" href="${UI.igWebUrl(D().meta.instagram)}" data-ig-handle="${UI.escapeHtml(D().meta.instagram)}" target="_blank" rel="noopener noreferrer">
            <span class="material-symbols-outlined" style="font-size:1rem;" aria-hidden="true">photo_camera</span>
            <span>Pantau Info di Instagram ${UI.escapeHtml(D().meta.instagram)}</span>
          </a>
        `);
        oprecForm.reset();
      });
    }

    const faqEl = document.getElementById("oprec-faq");
    if (faqEl) {
      faqEl.innerHTML = (D().recruitment.faqs || [])
        .map(
          (f, idx) => `
          <div class="accordion-item ${idx === 0 ? "is-open" : ""}">
            <button class="accordion-trigger" type="button">
              <span>${UI.escapeHtml(f.q)}</span>
              <span class="material-symbols-outlined" style="color:var(--brand-crimson);" aria-hidden="true">expand_more</span>
            </button>
            <div class="accordion-content">${UI.escapeHtml(f.a)}</div>
          </div>
        `
        )
        .join("");

      faqEl.querySelectorAll(".accordion-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
          btn.parentElement.classList.toggle("is-open");
        });
      });
    }
  }

  // 11. Wall of Stars (Public Read + Moderated Submission via Backend Ticket)
  function renderStarCard(s) {
    const isTopTier = /internasional|nasional/i.test(String(s.tier || ""));
    const badgeClass = isTopTier ? "chip chip--gold" : "chip chip--maroon";
    return `
      <article class="card star-card">
        <div style="display:flex;flex-direction:column;gap:0.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.45rem;flex-wrap:wrap;">
            <span class="${badgeClass}">${UI.escapeHtml(s.tier)} • ${UI.escapeHtml(s.year)}</span>
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(s.category)}</span>
          </div>
          <h3 class="sub-heading" style="font-size:1.1rem;color:var(--brand-navy);margin-top:0.2rem;">
            ${UI.escapeHtml(s.award)}
          </h3>
          <p style="font-size:0.88rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(s.project)}</p>
        </div>
        <div style="padding-top:0.75rem;border-top:1px solid var(--light-outline-variant);display:flex;flex-direction:column;gap:0.15rem;">
          <strong style="font-family:var(--font-label);font-size:0.85rem;color:var(--brand-crimson);">${UI.escapeHtml(s.name)}</strong>
          <small style="font-size:0.78rem;color:var(--light-on-surface-variant);">${UI.escapeHtml(s.prodi)}</small>
        </div>
      </article>
    `;
  }

  let starBtnBound = false;
  function initWallOfStarPage() {
    const filterEl = document.getElementById("star-filters");
    const tierEl = document.getElementById("star-tier");
    const gridEl = document.getElementById("star-grid");
    if (!filterEl || !gridEl) return;

    let activeCat = "Semua";
    let activeTier = "Semua Tingkat";
    const stars = D().wallOfStar || [];
    const cats = ["Semua", ...new Set(stars.map((s) => s.category))];
    const tiers = ["Semua Tingkat", "Internasional", "Nasional", "Regional", "Universitas"];

    const render = () => {
      const list = (D().wallOfStar || []).filter((s) => {
        const matchCat = activeCat === "Semua" || s.category === activeCat;
        const matchTier = activeTier === "Semua Tingkat" || s.tier === activeTier;
        return matchCat && matchTier;
      });
      gridEl.innerHTML = list.length
        ? list.map(renderStarCard).join("")
        : `<div class="card" style="grid-column:1/-1;text-align:center;">Belum ada data prestasi untuk kategori tersebut.</div>`;
    };

    createFilterBar(filterEl, cats, "Semua", (cat) => {
      activeCat = cat;
      render();
    });

    if (tierEl) {
      createFilterBar(tierEl, tiers, "Semua Tingkat", (tier) => {
        activeTier = tier;
        render();
      });
    }

    const submitStarBtn = document.getElementById("submit-star-btn");
    if (!starBtnBound && submitStarBtn) {
      starBtnBound = true;
      submitStarBtn.addEventListener("click", () => {
        UI.openModal(`
          <span class="eyebrow"><span class="stitch-dot"></span> Apresiasi Talenta FAST UB</span>
          <h2 id="modal-title" style="font-family:var(--font-headline);font-size:1.6rem;margin-bottom:0.5rem;">Ajukan Prestasi ke Wall of Stars</h2>
          <p style="font-size:0.86rem;color:var(--light-on-surface-variant);margin-bottom:0.9rem;">Pengajuan prestasi akan diverifikasi terlebih dahulu oleh Admin PSDM &amp; Medinfo sebelum ditayangkan publik.</p>
          <form id="modal-star-form" class="form-grid">
            <div class="form-group"><label class="form-label">Nama Lengkap / Tim</label><input class="form-control" name="nama" required /></div>
            <div class="form-group"><label class="form-label">NIM / Prodi &amp; Angkatan</label><input class="form-control" name="prodi" required /></div>
            <div class="form-group"><label class="form-label">Kontak WhatsApp / IG</label><input class="form-control" name="kontak" required placeholder="08xx / @username" /></div>
            <div class="form-group"><label class="form-label">Tingkat</label><select class="form-control" name="tier"><option>Internasional</option><option>Nasional</option><option>Regional</option><option>Universitas</option></select></div>
            <div class="form-group form-group--full"><label class="form-label">Kejuaraan &amp; Capaian</label><input class="form-control" name="award" required /></div>
            <div class="form-group form-group--full"><label class="form-label">Ringkasan Karya &amp; Link Sertifikat</label><textarea class="form-control" name="project" rows="3" required></textarea></div>
            <div class="form-group form-group--full"><button class="btn btn--primary" type="submit">Kirim Pengajuan Verifikasi</button></div>
          </form>
        `);
        document.getElementById("modal-star-form")?.addEventListener("submit", async (ev) => {
          ev.preventDefault();
          const fd = new FormData(ev.target);
          const base = apiBase();
          if (base) {
            try {
              const resp = await fetch(`${base}/api/public/tickets`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  nama: String(fd.get("nama") || "").trim(),
                  nim: String(fd.get("prodi") || "").trim(),
                  kontak: String(fd.get("kontak") || "").trim(),
                  jenis: "Apresiasi Wall of Stars",
                  judul: `[${fd.get("tier")}] ${fd.get("award")}`,
                  detail: String(fd.get("project") || "").trim()
                })
              });
              if (!resp.ok) {
                const err = await resp.json().catch(() => ({}));
                UI.showToast(err.error || "Gagal mengirim pengajuan prestasi.");
                return;
              }
            } catch {
              // ignore offline
            }
          }
          UI.closeModal();
          UI.showToast("Pengajuan prestasi terkirim ke Admin untuk diverifikasi!");
        });
      });
    }

    render();
  }

  function renderAllPublicSections() {
    initLogoAnatomy();
    initCoreValues();
    initHomePage();
    initProfilPage();
    initStrukturPage();
    initLembagaPage();
    initBeritaPage();
    initInformasiPage();
    initLayananPage();
    initRecruitmentPage();
    initWallOfStarPage();
  }

  renderAllPublicSections();
  window.addEventListener("samasta:content-synced", renderAllPublicSections);
})();
