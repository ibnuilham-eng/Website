/* ==========================================================================
   BEM FAST UB 2027 — Kabinet Samasta Aksa
   Page Renderers, Media Partner SOP & SPS Flow, Ticket Recap, & Content Editor
   ========================================================================== */

(function () {
  const UI = window.SamastaUI;
  if (!window.SAMASTA_DATA || !UI) return;

  const TICKET_KEY = "samasta_service_tickets_v1";

  function D() {
    return window.SAMASTA_DATA;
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

  function loadTickets() {
    try {
      return JSON.parse(localStorage.getItem(TICKET_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveTickets(list) {
    try {
      localStorage.setItem(TICKET_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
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
            <div style="margin-top:1.1rem;text-align:center;background:#fffdf6;border:2px solid var(--ink-900);border-radius:16px;padding:0.9rem 1.05rem;width:100%;">
              <small style="color:var(--maroon-700);font-weight:800;text-transform:uppercase;letter-spacing:0.05em;">Elemen ${current.num} • ${UI.escapeHtml(current.subtitle)}</small>
              <strong style="display:block;font-size:1.02rem;color:var(--cobalt-900);margin-top:0.2rem;">${UI.escapeHtml(current.title)}</strong>
              <p style="font-size:0.85rem;color:var(--ink-700);margin-top:0.35rem;">${UI.escapeHtml(current.desc)}</p>
            </div>
          </div>

          <div class="anatomy-list">
            ${items
              .map(
                (item) => `
              <button type="button" class="anatomy-item ${item.id === activeId ? "is-active" : ""}" data-anatomy="${UI.escapeHtml(item.id)}">
                <span class="anatomy-item__num">${item.num}</span>
                <div>
                  <strong style="display:block;color:var(--cobalt-900);font-size:0.98rem;">${UI.escapeHtml(item.title)}</strong>
                  <small style="display:block;color:var(--maroon-700);font-weight:700;margin-bottom:0.25rem;">${UI.escapeHtml(item.subtitle)}</small>
                  <span style="font-size:0.86rem;color:var(--ink-700);">${UI.escapeHtml(item.desc)}</span>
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

    root.innerHTML = (D().visionMission.coreValues || [])
      .map(
        (v) => `
        <article class="card card--regal">
          <div class="card-icon">${UI.escapeHtml(v.code)}</div>
          <h3 class="sub-heading" style="font-size:1.1rem;color:var(--cobalt-700);margin-bottom:0.45rem;">${UI.escapeHtml(v.name)}</h3>
          <p style="font-size:0.87rem;color:var(--ink-700);">${UI.escapeHtml(v.desc)}</p>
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
            <span class="eyebrow">${UI.folderSvg(18)} Halo Warga FAST UB!</span>
            <h2 class="section-title" style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:0.8rem;">${UI.escapeHtml(greetingTitle)}</h2>
            <p style="color:var(--ink-700);margin-bottom:1rem;">${UI.escapeHtml(greetingBody)}</p>
            <blockquote style="margin:0 0 1.25rem;padding:1rem 1.2rem;border-left:4px solid var(--maroon-700);background:var(--gold-50);border-radius:0 14px 14px 0;">
              <div class="quote-mark">“</div>
              <p style="font-style:italic;color:var(--ink-800);">${UI.escapeHtml(quote)}</p>
            </blockquote>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a class="btn btn--cobalt btn--sm" href="profil.html">Kenali Profile & Filosofi</a>
              <a class="btn btn--outline btn--sm" href="struktur.html">Lihat Organigram & 13 Unit</a>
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
          title: "BPI & Biro Medinfo",
          desc: "Presiden, Wakil Presiden, Sekretaris, Bendahara, PJMO, serta Biro Medinfo (Desain & Branding, Konten & Media Sosial).",
          count: "BPI • Biro Medinfo / Kominfo"
        },
        {
          badge: "Pelayanan & Jaringan",
          title: "Advokasi, Internal & Ekraf",
          desc: "Mengawal hak UKT, harmonisasi LSO & angkatan, jejaring luar kampus/industri, serta inkubasi bisnis mahasiswa.",
          count: "Advokesma • Dagri • Lugri • Ekraf"
        },
        {
          badge: "Pengembangan & Iman",
          title: "Kaderisasi, Riset, Seni & Agama",
          desc: "Membentuk kader unggul, riset peternakan cerdas, ruang seni olahraga, serta toleransi spiritual.",
          count: "PSDM • Rispen • Senora • Agama"
        },
        {
          badge: "Gerakan & Sosial",
          title: "Kajian, Sosial & Ruang Aman",
          desc: "Kajian kritis ketahanan pangan, pengabdian desa binaan & kampus hijau, serta kampus aman setara gender.",
          count: "Kastrat • Sosling • Kementerian P3"
        }
      ];

      homeStruct.innerHTML = groups
        .map(
          (g) => `
          <article class="card">
            <span class="chip chip--gold" style="align-self:flex-start;margin-bottom:0.85rem;">${g.badge}</span>
            <h3 class="sub-heading" style="font-size:1.1rem;color:var(--cobalt-700);margin-bottom:0.5rem;">${g.title}</h3>
            <p style="font-size:0.89rem;color:var(--ink-700);margin-bottom:1rem;flex:1;">${g.desc}</p>
            <small style="font-weight:700;color:var(--maroon-700);border-top:2px dashed var(--cobalt-200);padding-top:0.75rem;">${g.count}</small>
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
        <a class="social-pill" href="${igUrl}" data-ig-handle="${UI.escapeHtml(data.meta.instagram)}" target="_blank" rel="noopener">📸 Instagram ${UI.escapeHtml(data.meta.instagram)}</a>
        <a class="social-pill" href="${UI.escapeHtml(data.meta.tiktokUrl)}" target="_blank" rel="noopener">🎵 TikTok ${UI.escapeHtml(data.meta.tiktok)}</a>
        <a class="social-pill" href="${UI.escapeHtml(waUrl)}" target="_blank" rel="noopener">💬 WhatsApp Humas</a>
        <a class="social-pill" href="${UI.escapeHtml(data.meta.youtubeUrl)}" target="_blank" rel="noopener">▶️ YouTube BEM FAST UB</a>
        <a class="social-pill" href="mailto:${UI.escapeHtml(data.meta.email)}">✉️ ${UI.escapeHtml(data.meta.email)}</a>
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
      <div class="grid grid-2" style="align-items:start;">
        <div class="org-box org-box--highlight">
          <span class="chip chip--gold" style="margin-bottom:1rem;">Visi Kabinet Samasta Aksa 2027</span>
          <h2 style="font-family:var(--font-display);font-size:1.65rem;line-height:1.38;color:#fff;margin-bottom:1rem;">
            “${UI.escapeHtml(data.visionMission.vision)}”
          </h2>
          <p style="color:rgba(255,253,246,0.9);font-size:0.92rem;">
            Dirumuskan agar BEM FAST UB hadir hangat, terbuka, adaptif, dan siap melayani seluruh mahasiswa Fakultas Sains dan Teknologi Peternakan Universitas Brawijaya.
          </p>
        </div>
        <div class="card" style="gap:0.85rem;">
          <span class="chip chip--maroon" style="align-self:flex-start;">5 Misi Samasta Aksa</span>
          ${(data.visionMission.missions || [])
            .map(
              (m, i) => `
            <div style="display:flex;gap:0.85rem;align-items:flex-start;padding-bottom:0.75rem;border-bottom:1.5px dashed rgba(47,60,132,0.18);">
              <span style="width:30px;height:30px;border-radius:10px;background:var(--gold-200);border:2px solid var(--ink-900);color:var(--ink-900);font-weight:800;display:grid;place-items:center;flex-shrink:0;">0${i + 1}</span>
              <div>
                <strong style="display:block;color:var(--cobalt-900);font-size:0.95rem;">${UI.escapeHtml(m.title)}</strong>
                <span style="font-size:0.86rem;color:var(--ink-700);">${UI.escapeHtml(m.desc)}</span>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  // 5. Struktur Page (Organigram + 13 Kementerian & Biro + Link Instagram)
  function openMinistryModal(item) {
    const igUrl = UI.igWebUrl(item.instagram || D().meta.instagram);
    UI.openModal(`
      <span class="eyebrow">${UI.escapeHtml(item.group)} • ${UI.escapeHtml(item.short)}</span>
      <h2 id="modal-title" style="font-family:var(--font-display);font-size:1.75rem;margin-bottom:0.35rem;color:var(--cobalt-900);">${UI.escapeHtml(item.name)}</h2>
      <p style="color:var(--maroon-700);font-weight:700;margin-bottom:0.9rem;">${UI.escapeHtml(item.lead)}</p>
      <p style="color:var(--ink-800);margin-bottom:1.2rem;">${UI.escapeHtml(item.tagline)}</p>
      <div class="grid grid-2">
        <div style="background:#fff;border:2px solid var(--cobalt-700);border-radius:14px;padding:1rem;">
          <strong style="display:block;color:var(--cobalt-700);margin-bottom:0.5rem;">Divisi / Unsur</strong>
          <ul style="display:grid;gap:0.4rem;font-size:0.9rem;color:var(--ink-700);">
            ${(item.units || []).map((u) => `<li>• ${UI.escapeHtml(u)}</li>`).join("")}
          </ul>
        </div>
        <div style="background:#fff;border:2px solid var(--maroon-700);border-radius:14px;padding:1rem;">
          <strong style="display:block;color:var(--maroon-700);margin-bottom:0.5rem;">Program Kerja</strong>
          <ul style="display:grid;gap:0.4rem;font-size:0.9rem;color:var(--ink-700);">
            ${(item.programs || []).map((p) => `<li>✓ ${UI.escapeHtml(p)}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:1.25rem;">
        <a class="btn btn--ig btn--sm" href="${igUrl}" data-ig-handle="${UI.escapeHtml(item.instagram || D().meta.instagram)}" target="_blank" rel="noopener">📸 Buka Instagram (${UI.escapeHtml(item.instagram || D().meta.instagram)}) ↗</a>
        ${window.SamastaAdmin?.isLoggedIn() ? `<a class="btn btn--outline btn--sm" href="kelola.html#tab-struktur">✏️ Edit Proker / IG</a>` : ``}
      </div>
    `);
  }

  function initStrukturPage() {
    const orgRoot = document.getElementById("organigram-root");
    const filterEl = document.getElementById("structure-filters");
    const gridEl = document.getElementById("structure-grid");
    const list = D().ministries || [];

    if (orgRoot) {
      const ministriesMiddle = list.filter((m) => m.id !== "bpi" && m.id !== "kominfo");
      orgRoot.innerHTML = `
        <div class="org-tree">
          <button type="button" class="org-node org-node--top" data-org-id="bpi">PRESIDEN & WAKIL PRESIDEN</button>
          <div class="org-bpi-row">
            <button type="button" class="org-node" data-org-id="bpi">SEKRETARIS</button>
            <button type="button" class="org-node" data-org-id="bpi">PJMO</button>
            <button type="button" class="org-node" data-org-id="bpi">BENDAHARA</button>
          </div>
          <div style="width:2px;height:14px;background:var(--cobalt-700);"></div>
          <div class="org-row">
            ${ministriesMiddle
              .map(
                (m) => `
              <div class="org-ministry-col">
                <button type="button" class="org-node org-node--maroon" style="width:100%;font-size:0.72rem;padding:0.45rem 0.35rem;" data-org-id="${UI.escapeHtml(m.id)}">${UI.escapeHtml(m.short)}</button>
                ${(m.units || []).map((u) => `<div class="org-sub-node">${UI.escapeHtml(u)}</div>`).join("")}
              </div>
            `
              )
              .join("")}
          </div>
          <div style="width:2px;height:14px;background:var(--cobalt-700);"></div>
          <button type="button" class="org-node org-node--top" data-org-id="kominfo">BIRO MEDINFO (KOMINFO) • Wakil Ketua Biro & Divisi</button>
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
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.8rem;">
              <span class="chip chip--gold">${UI.escapeHtml(m.group)}</span>
              <span class="chip">${UI.escapeHtml(m.short)}</span>
            </div>
            <h3 class="sub-heading" style="font-size:1.1rem;color:var(--cobalt-900);margin-bottom:0.4rem;">${UI.escapeHtml(m.name)}</h3>
            <small style="color:var(--maroon-700);font-weight:700;margin-bottom:0.6rem;">Divisi: ${UI.escapeHtml((m.units || []).join(", "))}</small>
            <p style="font-size:0.88rem;color:var(--ink-700);margin-bottom:1rem;flex:1;">${UI.escapeHtml(m.tagline)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <button class="btn btn--outline btn--sm" type="button" data-open-ministry="${UI.escapeHtml(m.id)}">Proker & Divisi →</button>
              <a class="btn btn--ig btn--sm" href="${igUrl}" data-ig-handle="${UI.escapeHtml(m.instagram || D().meta.instagram)}" target="_blank" rel="noopener">📸 Instagram</a>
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

  // 6. Lembaga Page (UKM, Komunitas, Legislatif + Direct IG App Link)
  function initLembagaPage() {
    const filterEl = document.getElementById("lembaga-filters");
    const gridEl = document.getElementById("lembaga-grid");
    if (!filterEl || !gridEl) return;

    const list = D().lembaga || [];
    const cats = ["Semua", ...new Set(list.map((l) => l.category))];
    const render = (cat) => {
      const filtered = cat === "Semua" ? list : list.filter((l) => l.category === cat);
      gridEl.innerHTML = filtered
        .map((l) => {
          const igUrl = UI.igWebUrl(l.contact);
          return `
          <article class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;">
              <div class="card-icon" style="margin:0;">${UI.escapeHtml(l.code)}</div>
              <span class="chip chip--gold">${UI.escapeHtml(l.category)}</span>
            </div>
            <h3 class="sub-heading" style="font-size:1.1rem;color:var(--cobalt-900);margin-bottom:0.35rem;">${UI.escapeHtml(l.name)}</h3>
            <small style="color:var(--maroon-700);font-weight:700;margin-bottom:0.55rem;">${UI.escapeHtml(l.focus)}</small>
            <p style="font-size:0.88rem;color:var(--ink-700);margin-bottom:1rem;flex:1;">${UI.escapeHtml(l.desc)}</p>
            <div style="border-top:2px dashed var(--cobalt-200);padding-top:0.8rem;display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <small style="color:var(--ink-500);">🕒 ${UI.escapeHtml(l.schedule)}</small>
              <a class="btn btn--ig btn--sm" href="${igUrl}" data-ig-handle="${UI.escapeHtml(l.contact)}" target="_blank" rel="noopener">📸 ${UI.escapeHtml(l.contact)}</a>
            </div>
          </article>
        `;
        })
        .join("");
    };

    createFilterBar(filterEl, cats, "Semua", render);
    render("Semua");
  }

  // 7. Berita Acara Page (With Quick Add/Edit Modal)
  function initBeritaPage() {
    const filterEl = document.getElementById("berita-filters");
    const searchEl = document.getElementById("berita-search");
    const gridEl = document.getElementById("berita-grid");
    const quickAddBtn = document.getElementById("quick-add-news-btn");
    if (!filterEl || !gridEl) return;

    let activeCat = "Semua";
    let term = "";

    const render = () => {
      const newsList = D().news || [];
      const cats = ["Semua", ...new Set(newsList.map((n) => n.category))];
      createFilterBar(filterEl, cats, activeCat, (cat) => {
        activeCat = cat;
        render();
      });

      const q = term.trim().toLowerCase();
      const list = newsList.filter((n) => {
        const matchCat = activeCat === "Semua" || n.category === activeCat;
        const matchQ = !q || `${n.title} ${n.excerpt} ${n.ministry} ${(n.tags || []).join(" ")}`.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (!list.length) {
        gridEl.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;"><strong>Belum ada berita acara yang cocok dengan pencarian kamu.</strong></div>`;
        return;
      }

      gridEl.innerHTML = list.map(UI.renderNewsCard).join("");
      UI.bindNewsModalTriggers(gridEl);
    };

    searchEl?.addEventListener("input", (e) => {
      term = e.target.value;
      render();
    });

    quickAddBtn?.addEventListener("click", () => {
      UI.openModal(`
        <span class="eyebrow">Update Pemberitaan Cepat</span>
        <h2 id="modal-title" style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:0.85rem;">Tambah Berita Acara Baru</h2>
        <form id="quick-news-form" class="form-grid">
          <div class="form-group form-group--full">
            <label class="form-label">Judul Berita Acara</label>
            <input class="form-control" name="title" required placeholder="Contoh: Rapat Kerja Kabinet Samasta Aksa 2027" />
          </div>
          <div class="form-group">
            <label class="form-label">Kategori</label>
            <input class="form-control" name="category" required placeholder="Advokasi / Pengabdian / Kelembagaan" />
          </div>
          <div class="form-group">
            <label class="form-label">Kementerian / Biro Pelaksana</label>
            <input class="form-control" name="ministry" required placeholder="Contoh: Biro Medinfo" />
          </div>
          <div class="form-group">
            <label class="form-label">Tanggal</label>
            <input class="form-control" name="date" required value="${new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}" />
          </div>
          <div class="form-group">
            <label class="form-label">Warna Cover</label>
            <select class="form-control" name="coverTheme">
              <option value="maroon">Maroon (#933735)</option>
              <option value="cobalt">Cobalt Blue (#2f3c84)</option>
              <option value="gold">Mustard Gold (#d3be51)</option>
            </select>
          </div>
          <div class="form-group form-group--full">
            <label class="form-label">Ringkasan Singkat</label>
            <textarea class="form-control" name="excerpt" rows="2" required></textarea>
          </div>
          <div class="form-group form-group--full">
            <label class="form-label">Isi Berita Lengkap (pisahkan paragraf dengan Enter)</label>
            <textarea class="form-control" name="content" rows="4" required></textarea>
          </div>
          <div class="form-group form-group--full" style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <button class="btn btn--primary" type="submit">Simpan Berita Acara</button>
            <a class="btn btn--outline" href="kelola.html#tab-berita">Buka Editor Lengkap</a>
          </div>
        </form>
      `);

      document.getElementById("quick-news-form")?.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        const item = {
          id: "news-" + Date.now(),
          category: fd.get("category"),
          ministry: fd.get("ministry"),
          date: fd.get("date"),
          readTime: "3 menit baca",
          coverTheme: fd.get("coverTheme"),
          title: fd.get("title"),
          excerpt: fd.get("excerpt"),
          content: String(fd.get("content") || "").split(/\n+/).map((x) => x.trim()).filter(Boolean),
          tags: [fd.get("category"), "FAST UB"]
        };
        const updated = [item, ...(D().news || [])];
        window.SAMASTA_SAVE_OVERRIDES({ news: updated });
        UI.closeModal();
        activeCat = "Semua";
        render();
        UI.showToast("Berita acara baru berhasil dipublikasikan!");
      });
    });

    render();
  }

  // 8. Informasi & Kalender Page (With Quick Update Modal)
  function initInformasiPage() {
    const annFilters = document.getElementById("ann-filters");
    const annGrid = document.getElementById("ann-grid");
    const calFilters = document.getElementById("calendar-month-filters");
    const calList = document.getElementById("calendar-list");
    const quickInfoBtn = document.getElementById("quick-add-info-btn");

    const renderAnnouncements = () => {
      if (!annFilters || !annGrid) return;
      const anns = D().announcements || [];
      const tags = ["Semua", ...new Set(anns.map((a) => a.tag))];
      const renderAnn = (tag) => {
        const list = tag === "Semua" ? anns : anns.filter((a) => a.tag === tag);
        annGrid.innerHTML = list
          .map(
            (a) => `
            <article class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
                <span class="chip chip--maroon">${UI.escapeHtml(a.tag)}</span>
                <small style="font-weight:700;color:var(--cobalt-700);">${UI.escapeHtml(a.date)}</small>
              </div>
              <h3 class="sub-heading" style="font-size:1.08rem;color:var(--cobalt-900);margin-bottom:0.5rem;">${UI.escapeHtml(a.title)}</h3>
              <p style="font-size:0.89rem;color:var(--ink-700);margin-bottom:1.1rem;flex:1;">${UI.escapeHtml(a.desc)}</p>
              <a class="btn btn--outline btn--sm" href="${UI.escapeHtml(a.href || "layanan.html")}" style="align-self:flex-start;">${UI.escapeHtml(a.cta || "Selengkapnya")} →</a>
            </article>
          `
          )
          .join("");
      };
      createFilterBar(annFilters, tags, "Semua", renderAnn);
      renderAnn("Semua");
    };

    const renderCalendar = () => {
      if (!calFilters || !calList) return;
      const cals = D().calendar || [];
      const months = ["Semua Bulan", ...new Set(cals.map((c) => c.month))];
      const renderCal = (month) => {
        const list = month === "Semua Bulan" ? cals : cals.filter((c) => c.month === month);
        calList.innerHTML = list
          .map(
            (c) => `
            <div class="calendar-row">
              <div class="calendar-date">
                <strong>${UI.escapeHtml(c.day)}</strong>
                <span>${UI.escapeHtml(c.mon)}</span>
              </div>
              <div>
                <strong style="display:block;font-size:1rem;color:var(--cobalt-900);">${UI.escapeHtml(c.title)}</strong>
                <small style="color:var(--ink-500);">📍 ${UI.escapeHtml(c.place)} • ${UI.escapeHtml(c.month)}</small>
              </div>
              <span class="chip chip--gold">${UI.escapeHtml(c.tag)}</span>
            </div>
          `
          )
          .join("");
      };
      createFilterBar(calFilters, months, "Semua Bulan", renderCal);
      renderCal("Semua Bulan");
    };

    quickInfoBtn?.addEventListener("click", () => {
      UI.openModal(`
        <span class="eyebrow">Update Informasi Cepat</span>
        <h2 id="modal-title" style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:0.85rem;">Tambah Informasi Mahasiswa Baru</h2>
        <form id="quick-info-form" class="form-grid">
          <div class="form-group form-group--full">
            <label class="form-label">Judul Informasi</label>
            <input class="form-control" name="title" required placeholder="Contoh: Info Beasiswa Unggulan 2027" />
          </div>
          <div class="form-group">
            <label class="form-label">Tag Kategori</label>
            <input class="form-control" name="tag" required placeholder="Beasiswa / Akademik / Pelayanan" />
          </div>
          <div class="form-group">
            <label class="form-label">Tanggal / Deadline</label>
            <input class="form-control" name="date" required placeholder="Contoh: Deadline 30 Maret 2027" />
          </div>
          <div class="form-group form-group--full">
            <label class="form-label">Deskripsi Informasi</label>
            <textarea class="form-control" name="desc" rows="3" required></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Teks Tombol</label>
            <input class="form-control" name="cta" value="Info Selengkapnya" />
          </div>
          <div class="form-group">
            <label class="form-label">Link Tujuan</label>
            <input class="form-control" name="href" value="layanan.html" />
          </div>
          <div class="form-group form-group--full" style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <button class="btn btn--primary" type="submit">Simpan Informasi</button>
            <a class="btn btn--outline" href="kelola.html#tab-informasi">Buka Editor Lengkap</a>
          </div>
        </form>
      `);

      document.getElementById("quick-info-form")?.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        const item = {
          id: "ann-" + Date.now(),
          tag: fd.get("tag"),
          title: fd.get("title"),
          date: fd.get("date"),
          desc: fd.get("desc"),
          cta: fd.get("cta") || "Selengkapnya",
          href: fd.get("href") || "layanan.html"
        };
        const updated = [item, ...(D().announcements || [])];
        window.SAMASTA_SAVE_OVERRIDES({ announcements: updated });
        UI.closeModal();
        renderAnnouncements();
        UI.showToast("Informasi mahasiswa berhasil ditambahkan!");
      });
    });

    renderAnnouncements();
    renderCalendar();
  }

  // 9. Layanan Page (Media Partner SOP Reveal, Direct SPS Redirect, Full Ticket Recap)
  function initLayananPage() {
    const data = D();
    const gridEl = document.getElementById("services-grid");
    const sopDrawer = document.getElementById("sop-medpart");
    const serviceSelect = document.getElementById("svc-jenis");
    const spsUrl = data.spsUrl || "https://docs.google.com/spreadsheets/d/1MZ6HX5jzflGkqWycmQdNLDgXiJmYWdWB/edit?usp=sharing&ouid=113997454653720067565&rtpof=true&sd=true";

    function renderMedpartSopPanel(scrollIntoView = false) {
      if (!sopDrawer) return;
      const med = (D().services || []).find((s) => s.id === "medpart");
      if (!med) return;

      sopDrawer.style.display = "block";
      sopDrawer.innerHTML = `
        <div class="sop-panel">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.25rem;">
            <div>
              <span class="eyebrow">SOP & Ketentuan Media Partner</span>
              <h2 class="section-title" style="font-size:clamp(1.45rem,2.8vw,2.1rem);">Panduan Lengkap Media Partner Biro KOMINFO</h2>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.55rem;">
              <button class="btn btn--primary btn--sm" type="button" id="jump-to-medpart-form">Buat Tiket Media Partner ↓</button>
              <a class="btn btn--gold btn--sm" href="${UI.escapeHtml(med.spsUrl || spsUrl)}" target="_blank" rel="noopener">Buka Link SPS (Sheets) ↗</a>
              <button class="btn btn--outline btn--sm" type="button" id="close-sop-drawer">Tutup SOP</button>
            </div>
          </div>

          <div class="grid grid-2" style="margin-bottom:1.25rem;">
            <div class="sop-block">
              <h3 class="sub-heading" style="color:var(--maroon-700);margin-bottom:0.75rem;">📋 SOP Alur Kerja Sama (5 Tahap)</h3>
              <div style="display:grid;gap:0.75rem;">
                ${(med.sopSteps || [])
                  .map(
                    (st) => `
                  <div style="background:#fff;border:1.5px solid var(--cobalt-200);border-radius:12px;padding:0.75rem;">
                    <strong style="display:block;color:var(--cobalt-900);font-size:0.92rem;margin-bottom:0.3rem;">${UI.escapeHtml(st.step)}</strong>
                    <ul style="display:grid;gap:0.25rem;font-size:0.84rem;color:var(--ink-700);">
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
                <h3 class="sub-heading" style="color:var(--cobalt-700);margin-bottom:0.6rem;">📌 Ketentuan Umum</h3>
                <ol style="display:grid;gap:0.35rem;font-size:0.85rem;color:var(--ink-700);padding-left:1.1rem;list-style:decimal;">
                  ${(med.ketentuanUmum || []).map((k) => `<li>${UI.escapeHtml(k)}</li>`).join("")}
                </ol>
              </div>

              <div class="sop-block" style="background:var(--gold-50);">
                <h3 class="sub-heading" style="color:var(--maroon-700);margin-bottom:0.6rem;">⏰ Jam Operasional KOMINFO</h3>
                <ul style="display:grid;gap:0.35rem;font-size:0.85rem;color:var(--ink-700);">
                  ${(med.jamOperasional || []).map((j) => `<li>• ${UI.escapeHtml(j)}</li>`).join("")}
                </ul>
              </div>

              <div class="sop-block">
                <h3 class="sub-heading" style="color:var(--cobalt-700);margin-bottom:0.6rem;">✏️ Ketentuan Revisi (Maks. 1–2x)</h3>
                <ol style="display:grid;gap:0.35rem;font-size:0.85rem;color:var(--ink-700);padding-left:1.1rem;list-style:decimal;">
                  ${(med.ketentuanRevisi || []).map((r) => `<li>${UI.escapeHtml(r)}</li>`).join("")}
                </ol>
              </div>
            </div>
          </div>

          <div class="pinned-banner" style="width:100%;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.85rem;">
            <div>
              <strong>Langkah Wajib Setelah Buat Nomor Tiket:</strong> Isi data publikasi kamu langsung di formulir SPS Google Sheets yang sudah disediakan!
            </div>
            <a class="btn btn--cobalt btn--sm" href="${UI.escapeHtml(med.spsUrl || spsUrl)}" target="_blank" rel="noopener">Isi Link SPS Sekarang ↗</a>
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
      gridEl.innerHTML = (data.services || [])
        .map(
          (s) => `
          <article class="card ${s.id === "medpart" ? "card--clickable-medpart" : ""}" data-service-card="${UI.escapeHtml(s.id)}" style="cursor:${s.hasSop ? "pointer" : "default"};">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
              <div class="card-icon">${UI.escapeHtml(s.icon)}</div>
              ${s.hasSop ? `<span class="chip chip--maroon">Klik untuk SOP & SPS!</span>` : `<span class="chip chip--gold">Form Tiket Aktif</span>`}
            </div>
            <h3 class="sub-heading" style="font-size:1.1rem;color:var(--cobalt-900);margin-bottom:0.45rem;">${UI.escapeHtml(s.title)}</h3>
            <p style="font-size:0.88rem;color:var(--ink-700);margin-bottom:0.85rem;flex:1;">${UI.escapeHtml(s.desc)}</p>
            ${s.note ? `<small style="display:block;background:var(--gold-100);border:1.5px solid var(--cobalt-700);border-radius:10px;padding:0.45rem 0.65rem;font-size:0.78rem;color:var(--ink-800);margin-bottom:0.75rem;">ℹ️ ${UI.escapeHtml(s.note)}</small>` : ""}
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;justify-content:space-between;border-top:2px dashed var(--cobalt-200);padding-top:0.75rem;">
              <small style="font-weight:700;color:var(--maroon-700);">⏱️ ${UI.escapeHtml(s.sla)}</small>
              ${
                s.hasSop
                  ? `<button class="btn btn--primary btn--sm" type="button" data-open-sop="medpart">Baca SOP & Ketentuan →</button>`
                  : `<button class="btn btn--outline btn--sm" type="button" data-select-svc="${UI.escapeHtml(s.title)}">Ajukan Tiket →</button>`
              }
            </div>
          </article>
        `
        )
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

    // Social Contacts Strip on Layanan Page
    const socialRoot = document.getElementById("layanan-social-contacts");
    if (socialRoot) {
      const igUrl = UI.igWebUrl(data.meta.instagramUrl || data.meta.instagram);
      const waUrl = data.meta.whatsappUrl || `https://wa.me/${String(data.meta.whatsapp || "").replace(/\D/g, "")}`;
      socialRoot.innerHTML = `
        <a class="social-pill" href="${igUrl}" data-ig-handle="${UI.escapeHtml(data.meta.instagram)}" target="_blank" rel="noopener">📸 Instagram ${UI.escapeHtml(data.meta.instagram)}</a>
        <a class="social-pill" href="${UI.escapeHtml(waUrl)}" target="_blank" rel="noopener">💬 WhatsApp Humas</a>
        <a class="social-pill" href="${UI.escapeHtml(data.meta.tiktokUrl)}" target="_blank" rel="noopener">🎵 TikTok ${UI.escapeHtml(data.meta.tiktok)}</a>
        <a class="social-pill" href="${UI.escapeHtml(data.meta.youtubeUrl)}" target="_blank" rel="noopener">▶️ YouTube</a>
        <a class="social-pill" href="mailto:${UI.escapeHtml(data.meta.email)}">✉️ Email Resmi</a>
      `;
    }

    // Ticket Form + Recap Manager
    const form = document.getElementById("service-form");
    const historyEl = document.getElementById("ticket-history");
    const recapRoot = document.getElementById("recap-table-root");
    const recapSearch = document.getElementById("recap-search");
    const recapFilter = document.getElementById("recap-filter-jenis");
    const exportCsvBtn = document.getElementById("export-tickets-csv");

    const renderRecap = () => {
      const isAdmin = Boolean(window.SamastaAdmin?.isLoggedIn());
      const allTickets = loadTickets();

      // Sidebar: public users only see their own latest ticket created in this session; admin sees recent 5
      if (historyEl) {
        let sessionTickets = [];
        try {
          sessionTickets = JSON.parse(sessionStorage.getItem("samasta_my_session_tickets") || "[]");
        } catch {
          sessionTickets = [];
        }
        const visibleList = isAdmin ? allTickets.slice(0, 5) : sessionTickets.slice(0, 3);
        if (!visibleList.length) {
          historyEl.innerHTML = `<p style="color:var(--ink-500);font-size:0.89rem;">Setelah mengirim formulir di samping, nomor tiket Anda akan muncul di sini dan Anda langsung diarahkan ke SPS Google Sheets.</p>`;
        } else {
          historyEl.innerHTML = visibleList
            .map(
              (t) => `
              <div style="padding:0.85rem 1rem;border-radius:12px;border:1px solid var(--border-subtle);background:#fff;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                  <strong style="color:var(--maroon-700);font-size:0.9rem;">#${UI.escapeHtml(t.id)} • ${UI.escapeHtml(t.jenis)}</strong>
                  <span class="chip chip--gold">${UI.escapeHtml(t.status)}</span>
                </div>
                <div style="font-size:0.84rem;color:var(--ink-800);margin-top:0.3rem;">${UI.escapeHtml(t.judul)}</div>
                <small style="color:var(--ink-500);">${UI.escapeHtml(t.nama)} (${UI.escapeHtml(t.nim)}) • ${UI.escapeHtml(t.createdAt)}</small>
              </div>
            `
            )
            .join("");
        }
      }

      // Full Recap Riwayat Pengajuan Nomor Tiket — ADMIN ONLY
      const recapSection = document.getElementById("recap-tiket");
      if (recapSection && !isAdmin) {
        recapSection.innerHTML = `
          <div class="container">
            <div class="form-panel" style="text-align:center;max-width:720px;margin-inline:auto;">
              <span class="eyebrow">🔒 Akses Terbatas Pengurus</span>
              <h2 class="section-title" style="font-size:clamp(1.45rem,2.6vw,2rem);margin-bottom:0.55rem;">Recap Riwayat Pengajuan Nomor Tiket</h2>
              <p style="color:var(--ink-700);font-size:0.92rem;margin-bottom:1.25rem;">
                Demi privasi data pemohon, seluruh daftar recap pengajuan nomor tiket dan pengelolaan status hanya dapat diakses oleh <strong>Admin BEM FAST UB</strong>.
              </p>
              <a class="btn btn--cobalt btn--sm" href="kelola.html#tab-tiket">🔒 Login Admin untuk Akses Recap →</a>
            </div>
          </div>
        `;
        return;
      }

      if (recapRoot && isAdmin) {
        const statsEl = document.getElementById("recap-stats");
        if (statsEl) {
          const total = allTickets.length;
          const wait = allTickets.filter((x) => x.status === "Menunggu Verifikasi").length;
          const proc = allTickets.filter((x) => x.status === "Sedang Diproses").length;
          const done = allTickets.filter((x) => x.status === "Selesai").length;
          statsEl.innerHTML = `
            <div class="hero-stat"><div class="hero-stat__num">${total}</div><div class="hero-stat__label">Total Pengajuan Tiket</div></div>
            <div class="hero-stat"><div class="hero-stat__num">${wait}</div><div class="hero-stat__label">Menunggu Verifikasi</div></div>
            <div class="hero-stat"><div class="hero-stat__num">${proc}</div><div class="hero-stat__label">Sedang Diproses</div></div>
            <div class="hero-stat"><div class="hero-stat__num">${done}</div><div class="hero-stat__label">Selesai</div></div>
          `;
        }

        const q = (recapSearch?.value || "").trim().toLowerCase();
        const fJenis = recapFilter?.value || "Semua";
        const filtered = allTickets.filter((t) => {
          const matchJenis = fJenis === "Semua" || t.jenis === fJenis;
          const matchQ = !q || `${t.id} ${t.nama} ${t.nim} ${t.judul} ${t.jenis} ${t.status}`.toLowerCase().includes(q);
          return matchJenis && matchQ;
        });

        if (!filtered.length) {
          recapRoot.innerHTML = `<div style="padding:1.5rem;text-align:center;color:var(--ink-500);">Belum ada data recap tiket yang sesuai. Silakan kirim pengajuan melalui formulir di atas.</div>`;
          return;
        }

        recapRoot.innerHTML = `
          <div class="table-wrap">
            <table class="recap-table">
              <thead>
                <tr>
                  <th>No. Tiket & Tanggal</th>
                  <th>Pemohon</th>
                  <th>Layanan & Perihal</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${filtered
                  .map(
                    (t) => `
                  <tr>
                    <td>
                      <strong style="color:var(--maroon-700);display:block;">#${UI.escapeHtml(t.id)}</strong>
                      <small style="color:var(--ink-500);">${UI.escapeHtml(t.createdAt)}</small>
                    </td>
                    <td>
                      <strong>${UI.escapeHtml(t.nama)}</strong><br />
                      <small style="color:var(--ink-500);">NIM: ${UI.escapeHtml(t.nim)}<br />${UI.escapeHtml(t.kontak || "-")}</small>
                    </td>
                    <td>
                      <span class="chip chip--gold" style="margin-bottom:0.3rem;">${UI.escapeHtml(t.jenis)}</span>
                      <div style="font-weight:600;color:var(--cobalt-900);">${UI.escapeHtml(t.judul)}</div>
                      <small style="color:var(--ink-700);">${UI.escapeHtml(t.detail || "")}</small>
                    </td>
                    <td>
                      <select class="form-control" style="padding:0.4rem 0.6rem;font-size:0.8rem;min-width:165px;" data-ticket-status="${UI.escapeHtml(t.id)}">
                        <option ${t.status === "Menunggu Verifikasi" ? "selected" : ""}>Menunggu Verifikasi</option>
                        <option ${t.status === "Sedang Diproses" ? "selected" : ""}>Sedang Diproses</option>
                        <option ${t.status === "Selesai" ? "selected" : ""}>Selesai</option>
                      </select>
                    </td>
                    <td>
                      <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
                        <a class="btn btn--outline btn--sm" style="padding:0.35rem 0.65rem;font-size:0.75rem;" href="${UI.escapeHtml(spsUrl)}" target="_blank" rel="noopener">SPS ↗</a>
                        <button class="btn btn--primary btn--sm" style="padding:0.35rem 0.65rem;font-size:0.75rem;" type="button" data-delete-ticket="${UI.escapeHtml(t.id)}">Hapus</button>
                      </div>
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `;

        recapRoot.querySelectorAll("[data-ticket-status]").forEach((sel) => {
          sel.addEventListener("change", () => {
            const id = sel.getAttribute("data-ticket-status");
            const next = loadTickets().map((item) => (item.id === id ? { ...item, status: sel.value } : item));
            saveTickets(next);
            renderRecap();
            UI.showToast(`Status tiket #${id} diperbarui ke "${sel.value}".`);
          });
        });

        recapRoot.querySelectorAll("[data-delete-ticket]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-delete-ticket");
            const next = loadTickets().filter((item) => item.id !== id);
            saveTickets(next);
            renderRecap();
            UI.showToast(`Tiket #${id} dihapus dari recap.`);
          });
        });
      }
    };

    recapSearch?.addEventListener("input", renderRecap);
    recapFilter?.addEventListener("change", renderRecap);

    exportCsvBtn?.addEventListener("click", () => {
      const tickets = loadTickets();
      if (!tickets.length) {
        UI.showToast("Belum ada data tiket untuk diunduh.");
        return;
      }
      const headers = ["No Tiket", "Tanggal", "Nama", "NIM", "Kontak", "Jenis Layanan", "Perihal", "Detail", "Status"];
      const rows = tickets.map((t) =>
        [t.id, t.createdAt, t.nama, t.nim, t.kontak, t.jenis, t.judul, t.detail, t.status]
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(",")
      );
      const csv = [headers.join(","), ...rows].join("\n");
      const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `recap-tiket-bem-fast-ub-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      UI.showToast("File CSV Recap Tiket berhasil diunduh!");
    });

    renderRecap();

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const ticket = {
        id: "FAST-" + Math.floor(1000 + Math.random() * 9000),
        nama: fd.get("nama"),
        nim: fd.get("nim"),
        kontak: fd.get("kontak"),
        jenis: fd.get("jenis"),
        judul: fd.get("judul"),
        detail: fd.get("detail"),
        status: "Menunggu Verifikasi",
        createdAt: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
      };

      const existing = loadTickets();
      existing.unshift(ticket);
      saveTickets(existing);
      try {
        const sess = JSON.parse(sessionStorage.getItem("samasta_my_session_tickets") || "[]");
        sess.unshift(ticket);
        sessionStorage.setItem("samasta_my_session_tickets", JSON.stringify(sess.slice(0, 5)));
      } catch {
        // ignore
      }
      form.reset();
      renderRecap();

      // Open SPS link directly in a new tab inside the submit gesture + show modal confirmation
      const opened = window.open(spsUrl, "_blank", "noopener");

      UI.openModal(`
        <span class="eyebrow">Tiket Berhasil Dibuat!</span>
        <h2 id="modal-title" style="font-family:var(--font-display);font-size:1.7rem;margin-bottom:0.5rem;color:var(--cobalt-900);">Nomor Tiket: #${UI.escapeHtml(ticket.id)}</h2>
        <p style="color:var(--ink-700);margin-bottom:1rem;">Pengajuan kamu sudah masuk ke Recap Riwayat Tiket. Sekarang silakan lanjut mengisi <strong>SPS (Spreadsheet Pengajuan Layanan)</strong> yang telah disediakan!</p>
        <div style="background:var(--gold-100);border:2px solid var(--cobalt-700);border-radius:14px;padding:1rem;margin-bottom:1.15rem;">
          <strong style="display:block;color:var(--maroon-700);font-size:1.05rem;">#${UI.escapeHtml(ticket.id)} — ${UI.escapeHtml(ticket.jenis)}</strong>
          <small style="display:block;margin-top:0.25rem;">Pemohon: ${UI.escapeHtml(ticket.nama)} (${UI.escapeHtml(ticket.nim)})</small>
          <small style="display:block;">Perihal: ${UI.escapeHtml(ticket.judul)}</small>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
          <a class="btn btn--primary" href="${UI.escapeHtml(spsUrl)}" target="_blank" rel="noopener">📝 Isi SPS Sekarang (Google Sheets) ↗</a>
          <button class="btn btn--gold" type="button" id="copy-ticket-btn">Salin Nomor Tiket</button>
        </div>
        ${!opened ? `<p style="font-size:0.8rem;color:var(--maroon-700);margin-top:0.75rem;">*Browser menahan tab otomatis, tekan tombol <strong>Isi SPS Sekarang</strong> di atas ya!</p>` : `<p style="font-size:0.8rem;color:var(--ink-500);margin-top:0.75rem;">Tab SPS Google Sheets telah dibuka otomatis.</p>`}
      `);

      document.getElementById("copy-ticket-btn")?.addEventListener("click", () => {
        navigator.clipboard?.writeText(ticket.id);
        UI.showToast(`Nomor tiket ${ticket.id} disalin!`);
      });
    });
  }

  // 10. Open Recruitment Page
  function initRecruitmentPage() {
    const timelineEl = document.getElementById("oprec-timeline");
    if (timelineEl) {
      timelineEl.innerHTML = (D().recruitment.timeline || [])
        .map(
          (t) => `
          <div class="timeline-step">
            <div class="timeline-step__badge">${UI.escapeHtml(t.step)}</div>
            <div>
              <small style="color:var(--maroon-700);font-weight:800;">${UI.escapeHtml(t.date)}</small>
              <h3 class="sub-heading" style="font-size:1.05rem;color:var(--cobalt-900);margin:0.15rem 0 0.35rem;">${UI.escapeHtml(t.title)}</h3>
              <p style="font-size:0.88rem;color:var(--ink-700);">${UI.escapeHtml(t.desc)}</p>
            </div>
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
    oprecForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(oprecForm);
      const regCode = "OPREC-" + Math.floor(10000 + Math.random() * 89999);
      UI.openModal(`
        <span class="eyebrow">Konfirmasi Pendaftaran Oprec 2027</span>
        <h2 id="modal-title" style="font-family:var(--font-display);font-size:1.7rem;margin-bottom:0.6rem;">Yeay, Berkas Kamu Terdaftar!</h2>
        <p style="color:var(--ink-700);margin-bottom:1rem;">Simpan kode registrasi berikut buat cek jadwal wawancara bareng Kementerian PSDM:</p>
        <div style="background:var(--gold-100);border:2px solid var(--cobalt-700);border-radius:14px;padding:1rem;margin-bottom:1rem;">
          <strong style="font-size:1.2rem;color:var(--maroon-700);display:block;">${regCode}</strong>
          <small style="display:block;margin-top:0.35rem;">Nama: ${UI.escapeHtml(fd.get("nama"))} (${UI.escapeHtml(fd.get("nim"))})</small>
          <small style="display:block;">Prodi: ${UI.escapeHtml(fd.get("prodi"))}</small>
          <small style="display:block;">Pilihan 1: ${UI.escapeHtml(fd.get("pilihan1"))}</small>
        </div>
        <a class="btn btn--ig btn--sm" href="${UI.igWebUrl(D().meta.instagram)}" data-ig-handle="${UI.escapeHtml(D().meta.instagram)}" target="_blank" rel="noopener">📸 Pantau Info di Instagram ${UI.escapeHtml(D().meta.instagram)}</a>
      `);
      oprecForm.reset();
    });

    const faqEl = document.getElementById("oprec-faq");
    if (faqEl) {
      faqEl.innerHTML = (D().recruitment.faqs || [])
        .map(
          (f, idx) => `
          <div class="accordion-item ${idx === 0 ? "is-open" : ""}">
            <button class="accordion-trigger" type="button">
              <span>${UI.escapeHtml(f.q)}</span>
              <span style="color:var(--maroon-700);font-weight:800;">+</span>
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

  // 11. Wall of Star
  function renderStarCard(s) {
    const initials = String(s.name || "")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
    return `
      <article class="card star-card">
        <span class="star-card__ribbon">${UI.escapeHtml(s.tier)} • ${UI.escapeHtml(s.year)}</span>
        <div class="star-card__avatar">${UI.escapeHtml(initials)}</div>
        <span class="chip" style="align-self:flex-start;margin-bottom:0.55rem;">${UI.escapeHtml(s.category)}</span>
        <h3 class="sub-heading" style="font-size:1.05rem;color:var(--cobalt-900);">${UI.escapeHtml(s.name)}</h3>
        <small style="color:var(--maroon-700);font-weight:700;margin-bottom:0.65rem;">${UI.escapeHtml(s.prodi)}</small>
        <strong style="font-size:0.91rem;color:var(--ink-900);margin-bottom:0.4rem;">🏆 ${UI.escapeHtml(s.award)}</strong>
        <p style="font-size:0.86rem;color:var(--ink-700);">${UI.escapeHtml(s.project)}</p>
      </article>
    `;
  }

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
      const list = D().wallOfStar.filter((s) => {
        const matchCat = activeCat === "Semua" || s.category === activeCat;
        const matchTier = activeTier === "Semua Tingkat" || s.tier === activeTier;
        return matchCat && matchTier;
      });
      gridEl.innerHTML = list.length
        ? list.map(renderStarCard).join("")
        : `<div class="card" style="grid-column:1/-1;text-align:center;">Belum ada data prestasi untuk filter ini.</div>`;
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

    document.getElementById("submit-star-btn")?.addEventListener("click", () => {
      UI.openModal(`
        <span class="eyebrow">Apresiasi Talenta FAST UB</span>
        <h2 id="modal-title" style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:0.85rem;">Ajukan Prestasi ke Wall of Star</h2>
        <form id="modal-star-form" class="form-grid">
          <div class="form-group"><label class="form-label">Nama Lengkap / Tim</label><input class="form-control" name="nama" required /></div>
          <div class="form-group"><label class="form-label">Program Studi & Angkatan</label><input class="form-control" name="prodi" required /></div>
          <div class="form-group"><label class="form-label">Kategori</label><input class="form-control" name="category" value="Research Competition" required /></div>
          <div class="form-group"><label class="form-label">Tingkat</label><select class="form-control" name="tier"><option>Internasional</option><option>Nasional</option><option>Regional</option><option>Universitas</option></select></div>
          <div class="form-group form-group--full"><label class="form-label">Kejuaraan & Capaian</label><input class="form-control" name="award" required /></div>
          <div class="form-group form-group--full"><label class="form-label">Ringkasan Karya</label><textarea class="form-control" name="project" rows="3" required></textarea></div>
          <div class="form-group form-group--full"><button class="btn btn--primary" type="submit">Kirim Pengajuan</button></div>
        </form>
      `);
      document.getElementById("modal-star-form")?.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        const nextStars = [
          {
            name: fd.get("nama"),
            prodi: fd.get("prodi"),
            category: fd.get("category"),
            tier: fd.get("tier"),
            award: fd.get("award"),
            project: fd.get("project"),
            year: "2027"
          },
          ...(D().wallOfStar || [])
        ];
        window.SAMASTA_SAVE_OVERRIDES({ wallOfStar: nextStars });
        UI.closeModal();
        render();
        UI.showToast("Prestasi berhasil ditambahkan ke Wall of Star!");
      });
    });

    render();
  }

  // 12. Kelola Isi / Live CMS Editor Page (kelola.html) — ADMIN ONLY
  function initKelolaPage() {
    const root = document.getElementById("cms-editor-root");
    if (!root) return;

    function renderLoginGate(errorMsg = "") {
      root.innerHTML = `
        <div class="form-panel" style="max-width:480px;margin-inline:auto;">
          <span class="eyebrow">🔒 Akses Khusus Admin</span>
          <h2 class="section-title" style="font-size:1.7rem;margin-bottom:0.4rem;">Login Admin BEM FAST UB</h2>
          <p style="font-size:0.89rem;color:var(--ink-700);margin-bottom:1.25rem;">
            Halaman <strong>Kelola Isi</strong> dan <strong>Recap Riwayat Pengajuan Nomor Tiket</strong> hanya dapat diakses oleh Admin/Pengurus berwenang.
          </p>
          ${errorMsg ? `<div style="background:var(--maroon-50);border:1px solid var(--maroon-700);color:var(--maroon-900);border-radius:10px;padding:0.7rem 0.9rem;font-size:0.84rem;margin-bottom:1rem;">${UI.escapeHtml(errorMsg)}</div>` : ""}
          <form id="admin-login-form" class="form-grid" style="grid-template-columns:1fr;">
            <div class="form-group">
              <label class="form-label" for="adm-user">Username Admin</label>
              <input class="form-control" id="adm-user" name="username" required autocomplete="username" placeholder="Masukkan username admin" />
            </div>
            <div class="form-group">
              <label class="form-label" for="adm-pass">Password Admin</label>
              <input class="form-control" id="adm-pass" name="password" type="password" required autocomplete="current-password" placeholder="Masukkan password admin" />
            </div>
            <div class="form-group">
              <button class="btn btn--cobalt" type="submit">Masuk ke Panel Admin →</button>
            </div>
          </form>
        </div>
      `;

      document.getElementById("admin-login-form")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const submitBtn = e.target.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        const result = window.SamastaAdmin?.loginAsync
          ? await window.SamastaAdmin.loginAsync(fd.get("username"), fd.get("password"))
          : { ok: Boolean(window.SamastaAdmin?.login(fd.get("username"), fd.get("password"))) };
        if (submitBtn) submitBtn.disabled = false;
        if (result.ok) {
          UI.showToast("Berhasil login sebagai Admin!");
          renderCms();
        } else {
          renderLoginGate(result.error || "Username atau password salah. Silakan coba lagi.");
        }
      });
    }

    if (!window.SamastaAdmin?.isLoggedIn()) {
      renderLoginGate();
      return;
    }

    const tabs = [
      { id: "berita", label: "📰 Berita Acara" },
      { id: "informasi", label: "📢 Informasi & Kalender" },
      { id: "elemen", label: "🎨 Edit Elemen & Kontak" },
      { id: "struktur", label: "🏛️ Struktur & Lembaga" },
      { id: "tiket", label: "🎫 Recap Pengajuan Tiket" },
      { id: "ekspor", label: "💾 Simpan Permanen & Akun" }
    ];

    let activeTab = "berita";
    const hash = window.location.hash.replace("#tab-", "");
    if (tabs.some((t) => t.id === hash)) activeTab = hash;

    function renderCms() {
      if (!window.SamastaAdmin?.isLoggedIn()) {
        renderLoginGate();
        return;
      }
      const data = D();
      root.innerHTML = `
        <div class="pinned-banner" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:1.5rem;">
          <div>
            <strong>Mode Admin Aktif (${UI.escapeHtml(window.SamastaAdmin.getUsername())})</strong> — Semua edit langsung diterapkan di portal dan Recap Tiket terbuka penuh.
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <a class="btn btn--outline btn--sm" href="layanan.html#recap-tiket">Lihat Recap di Layanan</a>
            <button class="btn btn--primary btn--sm" type="button" id="admin-logout-btn">Logout Admin</button>
          </div>
        </div>
        <div class="tabs" id="cms-tabs">
          ${tabs
            .map(
              (t) =>
                `<button type="button" class="tab-btn ${t.id === activeTab ? "is-active" : ""}" data-cms-tab="${t.id}">${t.label}</button>`
            )
            .join("")}
        </div>
        <div id="cms-tab-content"></div>
      `;

      document.getElementById("admin-logout-btn")?.addEventListener("click", () => {
        window.SamastaAdmin.logout();
        UI.showToast("Anda telah logout dari Mode Admin.");
        renderLoginGate();
      });

      root.querySelectorAll("[data-cms-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.getAttribute("data-cms-tab");
          renderCms();
        });
      });

      const contentEl = document.getElementById("cms-tab-content");

      if (activeTab === "berita") {
        contentEl.innerHTML = `
          <div class="grid grid-2" style="align-items:start;">
            <div class="form-panel">
              <h3 class="sub-heading" style="color:var(--cobalt-700);margin-bottom:1rem;">Tambah / Edit Berita Acara</h3>
              <form id="cms-news-form" class="form-grid">
                <input type="hidden" name="editIndex" value="" />
                <div class="form-group form-group--full">
                  <label class="form-label">Judul Berita Acara</label>
                  <input class="form-control" name="title" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Kategori</label>
                  <input class="form-control" name="category" required placeholder="Advokasi / Pengabdian / Kelembagaan" />
                </div>
                <div class="form-group">
                  <label class="form-label">Kementerian / Biro</label>
                  <input class="form-control" name="ministry" required placeholder="Biro Medinfo" />
                </div>
                <div class="form-group">
                  <label class="form-label">Tanggal</label>
                  <input class="form-control" name="date" required value="${new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Tema Warna Cover</label>
                  <select class="form-control" name="coverTheme">
                    <option value="maroon">Maroon (#933735)</option>
                    <option value="cobalt">Cobalt Blue (#2f3c84)</option>
                    <option value="gold">Mustard Gold (#d3be51)</option>
                  </select>
                </div>
                <div class="form-group form-group--full">
                  <label class="form-label">Ringkasan (Excerpt)</label>
                  <textarea class="form-control" name="excerpt" rows="2" required></textarea>
                </div>
                <div class="form-group form-group--full">
                  <label class="form-label">Isi Berita (pisah paragraf dengan Enter)</label>
                  <textarea class="form-control" name="content" rows="4" required></textarea>
                </div>
                <div class="form-group form-group--full" style="display:flex;gap:0.65rem;">
                  <button class="btn btn--primary" type="submit" id="cms-news-submit-btn">Simpan Berita Acara</button>
                  <button class="btn btn--outline" type="button" id="cms-news-cancel-btn" style="display:none;">Batal Edit</button>
                </div>
              </form>
            </div>

            <div class="form-panel">
              <h3 class="sub-heading" style="color:var(--maroon-700);margin-bottom:1rem;">Daftar Berita Acara (${(data.news || []).length})</h3>
              <div style="display:grid;gap:0.75rem;max-height:560px;overflow-y:auto;">
                ${(data.news || [])
                  .map(
                    (n, i) => `
                  <div style="border:2px solid var(--cobalt-700);border-radius:14px;padding:0.9rem;background:#fff;">
                    <div style="display:flex;justify-content:space-between;gap:0.5rem;align-items:center;">
                      <span class="chip chip--gold">${UI.escapeHtml(n.category)}</span>
                      <small style="color:var(--ink-500);">${UI.escapeHtml(n.date)}</small>
                    </div>
                    <strong style="display:block;color:var(--cobalt-900);margin:0.4rem 0 0.25rem;">${UI.escapeHtml(n.title)}</strong>
                    <p style="font-size:0.83rem;color:var(--ink-700);margin-bottom:0.65rem;">${UI.escapeHtml(n.excerpt)}</p>
                    <div style="display:flex;gap:0.5rem;">
                      <button class="btn btn--outline btn--sm" type="button" data-edit-news="${i}">✏️ Edit</button>
                      <button class="btn btn--primary btn--sm" type="button" data-del-news="${i}">🗑️ Hapus</button>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        `;

        const newsForm = document.getElementById("cms-news-form");
        const cancelBtn = document.getElementById("cms-news-cancel-btn");
        const submitBtn = document.getElementById("cms-news-submit-btn");

        newsForm?.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(newsForm);
          const editIdx = fd.get("editIndex");
          const entry = {
            id: editIdx !== "" ? data.news[Number(editIdx)].id : "news-" + Date.now(),
            category: fd.get("category"),
            ministry: fd.get("ministry"),
            date: fd.get("date"),
            readTime: "3 menit baca",
            coverTheme: fd.get("coverTheme"),
            title: fd.get("title"),
            excerpt: fd.get("excerpt"),
            content: String(fd.get("content") || "").split(/\n+/).map((x) => x.trim()).filter(Boolean),
            tags: [fd.get("category"), "FAST UB"]
          };
          const list = [...(data.news || [])];
          if (editIdx !== "") {
            list[Number(editIdx)] = entry;
          } else {
            list.unshift(entry);
          }
          window.SAMASTA_SAVE_OVERRIDES({ news: list });
          UI.showToast("Berita acara berhasil disimpan! Cek halaman Berita Acara.");
          renderCms();
        });

        contentEl.querySelectorAll("[data-edit-news]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-edit-news"));
            const n = data.news[i];
            if (!n) return;
            newsForm.editIndex.value = String(i);
            newsForm.title.value = n.title;
            newsForm.category.value = n.category;
            newsForm.ministry.value = n.ministry;
            newsForm.date.value = n.date;
            newsForm.coverTheme.value = n.coverTheme || "maroon";
            newsForm.excerpt.value = n.excerpt;
            newsForm.content.value = (n.content || []).join("\n\n");
            submitBtn.textContent = "Update Berita Ini";
            cancelBtn.style.display = "inline-flex";
            newsForm.scrollIntoView({ behavior: "smooth" });
          });
        });

        cancelBtn?.addEventListener("click", () => renderCms());

        contentEl.querySelectorAll("[data-del-news]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-del-news"));
            const list = (data.news || []).filter((_, idx) => idx !== i);
            window.SAMASTA_SAVE_OVERRIDES({ news: list });
            UI.showToast("Berita acara dihapus.");
            renderCms();
          });
        });
      }

      if (activeTab === "informasi") {
        contentEl.innerHTML = `
          <div class="grid grid-2" style="align-items:start;">
            <div class="form-panel">
              <h3 class="sub-heading" style="color:var(--cobalt-700);margin-bottom:0.9rem;">Tambah / Edit Informasi Mahasiswa</h3>
              <form id="cms-ann-form" class="form-grid">
                <input type="hidden" name="editIndex" value="" />
                <div class="form-group form-group--full"><label class="form-label">Judul Informasi</label><input class="form-control" name="title" required /></div>
                <div class="form-group"><label class="form-label">Tag</label><input class="form-control" name="tag" required placeholder="Beasiswa / Pelayanan" /></div>
                <div class="form-group"><label class="form-label">Tanggal / Deadline</label><input class="form-control" name="date" required /></div>
                <div class="form-group form-group--full"><label class="form-label">Deskripsi</label><textarea class="form-control" name="desc" rows="3" required></textarea></div>
                <div class="form-group"><label class="form-label">Label Tombol</label><input class="form-control" name="cta" value="Cek Selengkapnya" /></div>
                <div class="form-group"><label class="form-label">Link Tujuan</label><input class="form-control" name="href" value="layanan.html" /></div>
                <div class="form-group form-group--full"><button class="btn btn--primary" type="submit">Simpan Informasi</button></div>
              </form>

              <hr style="border:0;border-top:2px dashed var(--cobalt-200);margin-block:1.5rem;" />
              <h3 class="sub-heading" style="color:var(--maroon-700);margin-bottom:0.9rem;">Edit Running Ticker (Pita Atas)</h3>
              <form id="cms-ticker-form" class="form-grid">
                <div class="form-group form-group--full">
                  <label class="form-label">Teks Ticker (1 baris per pengumuman)</label>
                  <textarea class="form-control" name="items" rows="4">${UI.escapeHtml((data.ticker?.items || []).join("\n"))}</textarea>
                </div>
                <div class="form-group form-group--full"><button class="btn btn--cobalt btn--sm" type="submit">Simpan Ticker</button></div>
              </form>
            </div>

            <div class="form-panel">
              <h3 class="sub-heading" style="color:var(--maroon-700);margin-bottom:0.9rem;">Daftar Informasi Aktif (${(data.announcements || []).length})</h3>
              <div style="display:grid;gap:0.75rem;margin-bottom:1.5rem;">
                ${(data.announcements || [])
                  .map(
                    (a, i) => `
                  <div style="border:2px solid var(--cobalt-700);border-radius:14px;padding:0.85rem;background:#fff;">
                    <div style="display:flex;justify-content:space-between;">
                      <span class="chip chip--maroon">${UI.escapeHtml(a.tag)}</span>
                      <small>${UI.escapeHtml(a.date)}</small>
                    </div>
                    <strong style="display:block;margin:0.35rem 0;">${UI.escapeHtml(a.title)}</strong>
                    <div style="display:flex;gap:0.5rem;">
                      <button class="btn btn--outline btn--sm" type="button" data-edit-ann="${i}">✏️ Edit</button>
                      <button class="btn btn--primary btn--sm" type="button" data-del-ann="${i}">🗑️ Hapus</button>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <h3 class="sub-heading" style="color:var(--cobalt-700);margin-bottom:0.75rem;">Tambah Agenda Kalender</h3>
              <form id="cms-cal-form" class="form-grid" style="margin-bottom:1rem;">
                <div class="form-group"><label class="form-label">Bulan Tahun</label><input class="form-control" name="month" placeholder="Maret 2027" required /></div>
                <div class="form-group"><label class="form-label">Tanggal (Angka)</label><input class="form-control" name="day" placeholder="25" required /></div>
                <div class="form-group"><label class="form-label">Singkatan Bulan</label><input class="form-control" name="mon" placeholder="MAR" required /></div>
                <div class="form-group"><label class="form-label">Tag Kementerian</label><input class="form-control" name="tag" placeholder="Medinfo" required /></div>
                <div class="form-group form-group--full"><label class="form-label">Nama Kegiatan</label><input class="form-control" name="title" required /></div>
                <div class="form-group form-group--full"><label class="form-label">Lokasi</label><input class="form-control" name="place" required /></div>
                <div class="form-group form-group--full"><button class="btn btn--gold btn--sm" type="submit">+ Tambah ke Kalender</button></div>
              </form>
              <div style="display:grid;gap:0.5rem;">
                ${(data.calendar || [])
                  .map(
                    (c, i) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;border:1.5px solid var(--cobalt-200);border-radius:10px;padding:0.55rem 0.8rem;">
                    <span><strong>${UI.escapeHtml(c.day)} ${UI.escapeHtml(c.mon)}</strong> — ${UI.escapeHtml(c.title)}</span>
                    <button class="btn btn--primary btn--sm" style="padding:0.25rem 0.6rem;font-size:0.75rem;" type="button" data-del-cal="${i}">Hapus</button>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        `;

        const annForm = document.getElementById("cms-ann-form");
        annForm?.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(annForm);
          const editIdx = fd.get("editIndex");
          const entry = {
            id: editIdx !== "" ? data.announcements[Number(editIdx)].id : "ann-" + Date.now(),
            tag: fd.get("tag"),
            title: fd.get("title"),
            date: fd.get("date"),
            desc: fd.get("desc"),
            cta: fd.get("cta"),
            href: fd.get("href")
          };
          const list = [...(data.announcements || [])];
          if (editIdx !== "") list[Number(editIdx)] = entry;
          else list.unshift(entry);
          window.SAMASTA_SAVE_OVERRIDES({ announcements: list });
          UI.showToast("Informasi berhasil disimpan!");
          renderCms();
        });

        contentEl.querySelectorAll("[data-edit-ann]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-edit-ann"));
            const a = data.announcements[i];
            annForm.editIndex.value = String(i);
            annForm.title.value = a.title;
            annForm.tag.value = a.tag;
            annForm.date.value = a.date;
            annForm.desc.value = a.desc;
            annForm.cta.value = a.cta;
            annForm.href.value = a.href;
          });
        });

        contentEl.querySelectorAll("[data-del-ann]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-del-ann"));
            window.SAMASTA_SAVE_OVERRIDES({ announcements: data.announcements.filter((_, idx) => idx !== i) });
            renderCms();
          });
        });

        document.getElementById("cms-ticker-form")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const items = String(fd.get("items") || "").split(/\n+/).map((s) => s.trim()).filter(Boolean);
          window.SAMASTA_SAVE_OVERRIDES({ ticker: { ...data.ticker, items } });
          UI.showToast("Ticker pengumuman diperbarui! Muat ulang halaman untuk melihat di bar atas.");
        });

        document.getElementById("cms-cal-form")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const item = {
            month: fd.get("month"),
            day: fd.get("day"),
            mon: fd.get("mon"),
            tag: fd.get("tag"),
            title: fd.get("title"),
            place: fd.get("place")
          };
          window.SAMASTA_SAVE_OVERRIDES({ calendar: [...(data.calendar || []), item] });
          UI.showToast("Agenda kalender ditambahkan!");
          renderCms();
        });

        contentEl.querySelectorAll("[data-del-cal]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-del-cal"));
            window.SAMASTA_SAVE_OVERRIDES({ calendar: data.calendar.filter((_, idx) => idx !== i) });
            renderCms();
          });
        });
      }

      if (activeTab === "elemen") {
        contentEl.innerHTML = `
          <form id="cms-elements-form" class="form-panel form-grid">
            <div class="form-group form-group--full">
              <h3 class="sub-heading" style="color:var(--cobalt-700);">Edit Elemen Utama Beranda, Profil & Kontak Sosial Media</h3>
              <p style="font-size:0.86rem;color:var(--ink-500);">Ubah teks judul beranda, nama kabinet, sambutan, visi misi, link SPS, atau akun Instagram/TikTok/WhatsApp BEM di bawah ini.</p>
            </div>
            <div class="form-group"><label class="form-label">Nama Kabinet</label><input class="form-control" name="cabinetName" value="${UI.escapeHtml(data.meta.cabinetName)}" /></div>
            <div class="form-group"><label class="form-label">Tahun Kepengurusan</label><input class="form-control" name="year" value="${UI.escapeHtml(data.meta.year)}" /></div>
            <div class="form-group form-group--full"><label class="form-label">Judul Hero Beranda</label><input class="form-control" name="heroTitle" value="${UI.escapeHtml(data.meta.heroTitle)}" /></div>
            <div class="form-group form-group--full"><label class="form-label">Deskripsi Hero Beranda</label><textarea class="form-control" name="heroDesc" rows="2">${UI.escapeHtml(data.meta.heroDesc)}</textarea></div>
            <div class="form-group form-group--full"><label class="form-label">Judul Sambutan Beranda</label><input class="form-control" name="greetingTitle" value="${UI.escapeHtml(data.leadership.greetingTitle)}" /></div>
            <div class="form-group form-group--full"><label class="form-label">Teks Sambutan Beranda</label><textarea class="form-control" name="greetingBody" rows="3">${UI.escapeHtml(data.leadership.greetingBody)}</textarea></div>
            <div class="form-group form-group--full"><label class="form-label">Visi Kabinet</label><textarea class="form-control" name="vision" rows="2">${UI.escapeHtml(data.visionMission.vision)}</textarea></div>
            <div class="form-group"><label class="form-label">Instagram Handle BEM</label><input class="form-control" name="instagram" value="${UI.escapeHtml(data.meta.instagram)}" /></div>
            <div class="form-group"><label class="form-label">Link Instagram BEM</label><input class="form-control" name="instagramUrl" value="${UI.escapeHtml(data.meta.instagramUrl)}" /></div>
            <div class="form-group"><label class="form-label">Link TikTok BEM</label><input class="form-control" name="tiktokUrl" value="${UI.escapeHtml(data.meta.tiktokUrl)}" /></div>
            <div class="form-group"><label class="form-label">Link WhatsApp Humas</label><input class="form-control" name="whatsappUrl" value="${UI.escapeHtml(data.meta.whatsappUrl)}" /></div>
            <div class="form-group"><label class="form-label">Email BEM</label><input class="form-control" name="email" value="${UI.escapeHtml(data.meta.email)}" /></div>
            <div class="form-group"><label class="form-label">Link SPS Google Sheets</label><input class="form-control" name="spsUrl" value="${UI.escapeHtml(data.spsUrl)}" /></div>
            <div class="form-group form-group--full"><button class="btn btn--primary" type="submit">Simpan Perubahan Elemen Website</button></div>
          </form>
        `;

        document.getElementById("cms-elements-form")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          window.SAMASTA_SAVE_OVERRIDES({
            meta: {
              ...data.meta,
              cabinetName: fd.get("cabinetName"),
              year: fd.get("year"),
              heroTitle: fd.get("heroTitle"),
              heroDesc: fd.get("heroDesc"),
              instagram: fd.get("instagram"),
              instagramUrl: fd.get("instagramUrl"),
              tiktokUrl: fd.get("tiktokUrl"),
              whatsappUrl: fd.get("whatsappUrl"),
              email: fd.get("email")
            },
            leadership: {
              ...data.leadership,
              greetingTitle: fd.get("greetingTitle"),
              greetingBody: fd.get("greetingBody")
            },
            visionMission: {
              ...data.visionMission,
              vision: fd.get("vision")
            },
            spsUrl: fd.get("spsUrl")
          });
          UI.showToast("Elemen website & kontak sosial media berhasil diperbarui!");
        });
      }

      if (activeTab === "struktur") {
        contentEl.innerHTML = `
          <div class="form-panel">
            <h3 class="sub-heading" style="color:var(--cobalt-700);margin-bottom:0.5rem;">Edit Program Kerja & Link Instagram Tiap Kementerian / Biro</h3>
            <p style="font-size:0.86rem;color:var(--ink-500);margin-bottom:1.25rem;">Ubah daftar program kerja (1 baris = 1 proker) dan username/URL Instagram masing-masing kementerian atau biro.</p>
            <div style="display:grid;gap:1rem;">
              ${(data.ministries || [])
                .map(
                  (m, idx) => `
                <form class="cms-ministry-form" data-min-idx="${idx}" style="border:2px solid var(--cobalt-700);border-radius:16px;padding:1rem;background:var(--bg-paper);">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem;">
                    <strong style="color:var(--cobalt-900);">${UI.escapeHtml(m.name)}</strong>
                    <span class="chip chip--gold">${UI.escapeHtml(m.group)}</span>
                  </div>
                  <div class="form-grid">
                    <div class="form-group">
                      <label class="form-label">Handle / Link Instagram</label>
                      <input class="form-control" name="instagram" value="${UI.escapeHtml(m.instagram || "@bemfastub")}" />
                    </div>
                    <div class="form-group">
                      <label class="form-label">Divisi (pisahkan koma)</label>
                      <input class="form-control" name="units" value="${UI.escapeHtml((m.units || []).join(", "))}" />
                    </div>
                    <div class="form-group form-group--full">
                      <label class="form-label">Program Kerja (1 baris per proker)</label>
                      <textarea class="form-control" name="programs" rows="2">${UI.escapeHtml((m.programs || []).join("\n"))}</textarea>
                    </div>
                    <div class="form-group form-group--full">
                      <button class="btn btn--cobalt btn--sm" type="submit">Simpan ${UI.escapeHtml(m.short)}</button>
                    </div>
                  </div>
                </form>
              `
                )
                .join("")}
            </div>
          </div>
        `;

        contentEl.querySelectorAll(".cms-ministry-form").forEach((mForm) => {
          mForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const idx = Number(mForm.getAttribute("data-min-idx"));
            const fd = new FormData(mForm);
            const list = [...(D().ministries || [])];
            list[idx] = {
              ...list[idx],
              instagram: fd.get("instagram"),
              units: String(fd.get("units") || "").split(",").map((x) => x.trim()).filter(Boolean),
              programs: String(fd.get("programs") || "").split(/\n+/).map((x) => x.trim()).filter(Boolean)
            };
            window.SAMASTA_SAVE_OVERRIDES({ ministries: list });
            UI.showToast(`Data ${list[idx].short} berhasil diperbarui!`);
          });
        });
      }

      if (activeTab === "tiket") {
        const tickets = loadTickets();
        contentEl.innerHTML = `
          <div class="form-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
              <div>
                <h3 class="sub-heading" style="color:var(--cobalt-700);">Recap Seluruh Pengajuan Nomor Tiket (${tickets.length})</h3>
                <p style="font-size:0.86rem;color:var(--ink-500);">Kelola status tiket atau unduh sebagai file Excel/CSV.</p>
              </div>
              <div style="display:flex;gap:0.6rem;">
                <a class="btn btn--outline btn--sm" href="layanan.html#recap-tiket">Buka Halaman Layanan →</a>
                <button class="btn btn--gold btn--sm" type="button" id="cms-export-csv">Unduh CSV Recap</button>
              </div>
            </div>
            ${
              !tickets.length
                ? `<p style="color:var(--ink-500);">Belum ada tiket pengajuan yang tersimpan.</p>`
                : `
              <div class="table-wrap">
                <table class="recap-table">
                  <thead><tr><th>Tiket</th><th>Pemohon</th><th>Jenis & Perihal</th><th>Status</th></tr></thead>
                  <tbody>
                    ${tickets
                      .map(
                        (t) => `
                      <tr>
                        <td><strong>#${UI.escapeHtml(t.id)}</strong><br><small>${UI.escapeHtml(t.createdAt)}</small></td>
                        <td>${UI.escapeHtml(t.nama)}<br><small>${UI.escapeHtml(t.nim)}</small></td>
                        <td><span class="chip chip--gold">${UI.escapeHtml(t.jenis)}</span><br>${UI.escapeHtml(t.judul)}</td>
                        <td>
                          <select class="form-control" style="padding:0.35rem;font-size:0.8rem;" data-cms-tstatus="${UI.escapeHtml(t.id)}">
                            <option ${t.status === "Menunggu Verifikasi" ? "selected" : ""}>Menunggu Verifikasi</option>
                            <option ${t.status === "Sedang Diproses" ? "selected" : ""}>Sedang Diproses</option>
                            <option ${t.status === "Selesai" ? "selected" : ""}>Selesai</option>
                          </select>
                        </td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
            }
          </div>
        `;

        contentEl.querySelectorAll("[data-cms-tstatus]").forEach((sel) => {
          sel.addEventListener("change", () => {
            const id = sel.getAttribute("data-cms-tstatus");
            const next = loadTickets().map((t) => (t.id === id ? { ...t, status: sel.value } : t));
            saveTickets(next);
            UI.showToast(`Status tiket #${id} diperbarui.`);
          });
        });

        document.getElementById("cms-export-csv")?.addEventListener("click", () => {
          const all = loadTickets();
          const headers = ["No Tiket", "Tanggal", "Nama", "NIM", "Kontak", "Jenis", "Perihal", "Status"];
          const rows = all.map((t) => [t.id, t.createdAt, t.nama, t.nim, t.kontak, t.jenis, t.judul, t.status].map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(","));
          const blob = new Blob(["\ufeff" + [headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "recap-tiket-bem-fast-ub.csv";
          a.click();
          URL.revokeObjectURL(url);
        });
      }

      if (activeTab === "ekspor") {
        contentEl.innerHTML = `
          <div class="grid grid-2" style="align-items:start;">
            <div class="form-panel">
              <span class="eyebrow">Publikasikan Perubahan Secara Permanen</span>
              <h3 class="sub-heading" style="color:var(--cobalt-900);font-size:1.25rem;margin-bottom:0.5rem;">Simpan Permanen untuk Semua Pengunjung</h3>
              <p style="font-size:0.88rem;color:var(--ink-700);margin-bottom:1.15rem;">
                Unduh file <code>data.js</code> terbaru dan timpa <code>assets/js/data.js</code> di folder proyek agar seluruh perubahan berita, informasi, dan elemen tampil permanen untuk semua pengunjung.
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
                <button class="btn btn--primary btn--sm" type="button" id="download-datajs-btn">⬇️ Unduh data.js Terbaru</button>
                <button class="btn btn--gold btn--sm" type="button" id="download-json-btn">📦 Ekspor Backup JSON</button>
                <button class="btn btn--outline btn--sm" type="button" id="reset-cms-btn">↺ Reset Data Awal</button>
              </div>
            </div>

            <div class="form-panel">
              <span class="eyebrow">Keamanan Akun Admin</span>
              <h3 class="sub-heading" style="color:var(--cobalt-900);font-size:1.25rem;margin-bottom:0.5rem;">Ganti Username / Password Admin</h3>
              <form id="cms-cred-form" class="form-grid" style="grid-template-columns:1fr;">
                <div class="form-group">
                  <label class="form-label">Username Admin Baru</label>
                  <input class="form-control" name="newUser" required value="${UI.escapeHtml(window.SamastaAdmin.getUsername())}" />
                </div>
                <div class="form-group">
                  <label class="form-label">Password Baru</label>
                  <input class="form-control" name="newPass" type="password" required minlength="6" placeholder="Minimal 6 karakter" />
                </div>
                <div class="form-group">
                  <button class="btn btn--cobalt btn--sm" type="submit">Simpan Kredensial Admin</button>
                </div>
              </form>
            </div>
          </div>
        `;

        document.getElementById("cms-cred-form")?.addEventListener("submit", (ev) => {
          ev.preventDefault();
          const fd = new FormData(ev.target);
          window.SamastaAdmin.updateCredentials(fd.get("newUser"), fd.get("newPass"));
          UI.showToast("Username & password admin berhasil diperbarui!");
        });

        document.getElementById("download-datajs-btn")?.addEventListener("click", () => {
          const payload = `/* Generated from Kelola Isi BEM FAST UB 2027 */\nwindow.SAMASTA_DEFAULT_DATA = ${JSON.stringify(D(), null, 2)};\n\n(function bootstrapSamastaData(){const CMS_KEY="SAMASTA_CMS_OVERRIDES_V1";function deepClone(o){return JSON.parse(JSON.stringify(o));}function mergeObjects(b,o){if(!o||typeof o!=="object")return b;if(Array.isArray(o))return deepClone(o);const r=deepClone(b);Object.keys(o).forEach(k=>{if(o[k]===undefined)return;if(o[k]&&typeof o[k]==="object"&&!Array.isArray(o[k])&&b[k]&&typeof b[k]==="object"&&!Array.isArray(b[k])){r[k]=mergeObjects(b[k],o[k]);}else{r[k]=deepClone(o[k]);}});return r;}let ov=null;try{const raw=localStorage.getItem(CMS_KEY);if(raw)ov=JSON.parse(raw);}catch{ov=null;}window.SAMASTA_CMS_KEY=CMS_KEY;window.SAMASTA_DATA=mergeObjects(window.SAMASTA_DEFAULT_DATA,ov);window.SAMASTA_SAVE_OVERRIDES=function(p){const n=mergeObjects(window.SAMASTA_DATA||deepClone(window.SAMASTA_DEFAULT_DATA),p);window.SAMASTA_DATA=n;try{localStorage.setItem(CMS_KEY,JSON.stringify(n));return true;}catch{return false;}};window.SAMASTA_RESET_OVERRIDES=function(){try{localStorage.removeItem(CMS_KEY);}catch{}window.SAMASTA_DATA=deepClone(window.SAMASTA_DEFAULT_DATA);};})();`;
          const blob = new Blob([payload], { type: "application/javascript;charset=utf-8;" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "data.js";
          a.click();
          URL.revokeObjectURL(url);
          UI.showToast("File data.js terbaru berhasil diunduh!");
        });

        document.getElementById("download-json-btn")?.addEventListener("click", () => {
          const blob = new Blob([JSON.stringify(D(), null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "samasta-aksa-backup.json";
          a.click();
          URL.revokeObjectURL(url);
        });

        document.getElementById("reset-cms-btn")?.addEventListener("click", () => {
          window.SAMASTA_RESET_OVERRIDES();
          UI.showToast("Semua isi dikembalikan ke data awal!");
          renderCms();
        });
      }
    }

    renderCms();
  }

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
  initKelolaPage();
})();
