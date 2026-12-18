/* ==========================================================================
   BEM FAST UB 2027 — Kabinet Samasta Aksa
   Shared Layout Renderer, Instagram App Deep-Link, Social Contacts, Modal & Search
   ========================================================================== */

(function () {
  const D = window.SAMASTA_DATA;
  if (!D) return;

  // Admin Session & Credential Gate (Kelola Isi & Recap Tiket only for Admin)
  // Kredensial produksi diverifikasi lewat Vercel Serverless API (/api/admin-login) + .env
  const ADMIN_SESSION_KEY = "samasta_admin_auth_v1";
  const ADMIN_USER_SESSION_KEY = "samasta_admin_user_v1";
  const ADMIN_CRED_KEY = "samasta_admin_cred_v1";

  function hashCred(str) {
    let h = 5381;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h = ((h << 5) + h) ^ s.charCodeAt(i);
    }
    return "h_" + (h >>> 0).toString(16);
  }

  function getLocalAdminCred() {
    try {
      const saved = JSON.parse(localStorage.getItem(ADMIN_CRED_KEY) || "null");
      if (saved && saved.user && saved.hash) return saved;
    } catch {
      // ignore
    }
    return null;
  }

  function saveAdminSession(username) {
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      if (username) sessionStorage.setItem(ADMIN_USER_SESSION_KEY, String(username));
    } catch {
      // ignore
    }
  }

  window.SamastaAdmin = {
    isLoggedIn() {
      try {
        return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
      } catch {
        return false;
      }
    },
    login(username, password) {
      const cred = getLocalAdminCred();
      if (cred && String(username || "").trim() === cred.user && hashCred(password) === cred.hash) {
        saveAdminSession(cred.user);
        return true;
      }
      return false;
    },
    async loginAsync(username, password) {
      const cleanUser = String(username || "").trim();
      const rawPass = String(password || "");
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        try {
          const resp = await fetch("/api/admin-login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: cleanUser, password: rawPass })
          });
          if (resp.ok) {
            const data = await resp.json().catch(() => ({}));
            saveAdminSession(data.username || cleanUser);
            return { ok: true };
          }
          if (resp.status !== 404) {
            const data = await resp.json().catch(() => ({}));
            return { ok: false, error: data.error || "Username atau password salah." };
          }
        } catch {
          // Fallback ke kredensial lokal apabila API serverless tidak aktif
        }
      }
      if (this.login(cleanUser, rawPass)) {
        return { ok: true };
      }
      return {
        ok: false,
        error: "Username atau password salah, atau jalankan via Vercel agar /api/admin-login (.env) aktif."
      };
    },
    logout() {
      try {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        sessionStorage.removeItem(ADMIN_USER_SESSION_KEY);
      } catch {
        // ignore
      }
    },
    updateCredentials(newUser, newPass) {
      const cred = getLocalAdminCred() || { user: this.getUsername(), hash: "" };
      const next = {
        user: String(newUser || cred.user).trim() || cred.user,
        hash: newPass ? hashCred(newPass) : cred.hash
      };
      try {
        localStorage.setItem(ADMIN_CRED_KEY, JSON.stringify(next));
        saveAdminSession(next.user);
        return true;
      } catch {
        return false;
      }
    },
    getUsername() {
      try {
        const activeUser = sessionStorage.getItem(ADMIN_USER_SESSION_KEY);
        if (activeUser) return activeUser;
      } catch {
        // ignore
      }
      return getLocalAdminCred()?.user || "admin";
    }
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function extractIgUsername(input) {
    if (!input) return "bemfastub";
    const s = String(input).trim();
    if (s.includes("instagram.com/")) {
      const m = s.match(/instagram\.com\/([^/?#]+)/i);
      return m ? m[1].replace(/^@/, "") : "bemfastub";
    }
    return s.replace(/^@/, "").replace(/\s+/g, "");
  }

  function igWebUrl(handleOrUrl) {
    const user = extractIgUsername(handleOrUrl);
    return `https://www.instagram.com/${encodeURIComponent(user)}/`;
  }

  function openInstagramAppOrWeb(handleOrUrl, e) {
    const user = extractIgUsername(handleOrUrl);
    const webUrl = igWebUrl(user);
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
    if (isMobile) {
      if (e) e.preventDefault();
      const appUrl = `instagram://user?username=${encodeURIComponent(user)}`;
      const started = Date.now();
      window.location.href = appUrl;
      setTimeout(() => {
        if (Date.now() - started < 1400) {
          window.open(webUrl, "_blank", "noopener");
        }
      }, 650);
    }
  }

  function folderSvg(size = 34) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M4 13C4 10.2386 6.23858 8 9 8H18.5L22.5 13H39C41.7614 13 44 15.2386 44 18V36C44 38.7614 41.7614 40 39 40H9C6.23858 40 4 37.7614 4 35V13Z" fill="#FDE68A" stroke="#1A2142" stroke-width="2.5"/>
        <path d="M4 18C4 16.3431 5.34315 15 7 15H41C42.6569 15 44 16.3431 44 18V35C44 37.7614 41.7614 40 39 40H9C6.23858 40 4 37.7614 4 35V18Z" fill="#FEF08A" stroke="#1A2142" stroke-width="2.5"/>
      </svg>
    `;
  }

  function getActivePageId() {
    const rawFile = window.location.pathname.split("/").pop() || "index.html";
    const normalized = rawFile.replace(/\.html$/i, "") || "index";
    const match = D.nav.find((item) => {
      const hrefNorm = String(item.href || "").replace(/\.html$/i, "");
      return hrefNorm === normalized;
    });
    return match ? match.id : "beranda";
  }

  function renderAnnouncementBar() {
    const bar = document.getElementById("announcement-bar");
    if (!bar) return;

    const items = (D.ticker && D.ticker.items && D.ticker.items.length) ? D.ticker.items : ["Selamat datang di Portal Resmi BEM FAST UB 2027!"];
    let idx = 0;
    bar.className = "announcement-bar";
    bar.innerHTML = `
      <div class="container announcement-bar__inner">
        <span class="announcement-bar__badge">${escapeHtml(D.ticker?.badge || "INFO SERU")}</span>
        <div class="announcement-bar__ticker" id="ticker-text">${escapeHtml(items[0])}</div>
        <a class="announcement-bar__link" href="${escapeHtml(D.ticker?.ctaHref || "layanan.html")}">${escapeHtml(D.ticker?.ctaLabel || "Cek Info →")}</a>
      </div>
    `;

    const tickerEl = document.getElementById("ticker-text");
    setInterval(() => {
      idx = (idx + 1) % items.length;
      if (tickerEl) tickerEl.textContent = items[idx];
    }, 4800);
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const activeId = getActivePageId();

    const navHtml = D.nav
      .map((item) => {
        const isActive = item.id === activeId ? "is-active" : "";
        if (item.children) {
          return `
            <div class="nav-dropdown">
              <a class="nav-link ${isActive}" href="${item.href}">${escapeHtml(item.label)} ▾</a>
              <div class="nav-dropdown__menu" role="menu">
                ${item.children
                  .map(
                    (c) => `
                  <a class="nav-dropdown__item" href="${c.href}">
                    <strong>${escapeHtml(c.label)}</strong>
                    <span>${escapeHtml(c.desc)}</span>
                  </a>
                `
                  )
                  .join("")}
              </div>
            </div>
          `;
        }
        return `<a class="nav-link ${isActive}" href="${item.href}">${escapeHtml(item.label)}</a>`;
      })
      .join("");

    header.className = "site-header";
    header.innerHTML = `
      <div class="container navbar">
        <a class="brand" href="index.html" aria-label="Beranda BEM FAST UB 2027">
          <div class="brand__logo-wrap">
            <img class="brand__logo" src="${escapeHtml(D.meta.logoPath)}" alt="Logo Kabinet Samasta Aksa" />
          </div>
          <div class="brand__text">
            <span class="brand__title">${escapeHtml(D.meta.orgName)} ${escapeHtml(D.meta.year)}</span>
            <span class="brand__sub">${escapeHtml(D.meta.cabinetName)}</span>
          </div>
        </a>

        <nav class="nav-links" aria-label="Navigasi Utama">
          ${navHtml}
        </nav>

        <div class="nav-actions">
          <button class="icon-btn" type="button" id="open-search-btn" title="Cari informasi (Ctrl+K)" aria-label="Cari di portal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </button>
          <a class="btn btn--primary btn--sm" href="layanan.html">Layanan & Tiket</a>
          <button class="icon-btn mobile-toggle" type="button" id="open-drawer-btn" aria-label="Buka menu navigasi">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
              <path d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    let drawer = document.getElementById("mobile-drawer");
    if (!drawer) {
      drawer = document.createElement("div");
      drawer.id = "mobile-drawer";
      drawer.className = "mobile-drawer";
      document.body.appendChild(drawer);
    }

    drawer.innerHTML = `
      <div class="mobile-drawer__panel" role="dialog" aria-label="Menu Mobile">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
          <div style="display:flex;align-items:center;gap:0.65rem;">
            <img src="${escapeHtml(D.meta.logoPath)}" alt="Logo" style="width:36px;height:36px;object-fit:contain;" />
            <div>
              <strong style="display:block;font-size:0.95rem;color:var(--cobalt-700);">${escapeHtml(D.meta.orgName)} 2027</strong>
              <small style="color:var(--maroon-700);font-weight:700;">${escapeHtml(D.meta.cabinetName)}</small>
            </div>
          </div>
          <button class="icon-btn" type="button" id="close-drawer-btn" aria-label="Tutup menu">✕</button>
        </div>
        ${D.nav
          .map(
            (item) =>
              `<a class="mobile-drawer__link ${item.id === activeId ? "is-active" : ""}" href="${item.href}">${escapeHtml(item.label)}</a>`
          )
          .join("")}
        <hr style="border:0;border-top:1px solid var(--border-subtle);margin-block:0.5rem;" />
        <a class="btn btn--primary" href="layanan.html">Layanan & Buat Tiket</a>
        ${window.SamastaAdmin.isLoggedIn() ? `<a class="btn btn--cobalt" href="kelola.html">⚙️ Panel Admin</a>` : ``}
      </div>
    `;

    const closeDrawer = () => drawer.classList.remove("is-open");
    document.getElementById("open-drawer-btn")?.addEventListener("click", () => drawer.classList.add("is-open"));
    document.getElementById("close-drawer-btn")?.addEventListener("click", closeDrawer);
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) closeDrawer();
    });

    window.addEventListener("scroll", () => {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    });
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const igLink = igWebUrl(D.meta.instagramUrl || D.meta.instagram);
    const waLink = D.meta.whatsappUrl || `https://wa.me/${String(D.meta.whatsapp || "").replace(/\D/g, "")}`;

    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display:flex;align-items:center;gap:0.85rem;margin-bottom:1rem;">
              <div style="width:56px;height:56px;border-radius:16px;background:#fffdf6;padding:5px;display:grid;place-items:center;border:2px solid var(--gold-500);">
                <img src="${escapeHtml(D.meta.logoPath)}" alt="Logo Samasta Aksa" style="width:100%;height:100%;object-fit:contain;" />
              </div>
              <div>
                <h3 style="color:#ffffff;font-family:var(--font-display);font-size:1.3rem;">${escapeHtml(D.meta.orgName)} ${escapeHtml(D.meta.year)}</h3>
                <span style="color:var(--gold-400);font-size:0.85rem;font-weight:700;">${escapeHtml(D.meta.cabinetName)} • ${escapeHtml(D.meta.hashtag)}</span>
              </div>
            </div>
            <p style="font-size:0.88rem;line-height:1.65;max-width:38ch;margin-bottom:1rem;">
              ${escapeHtml(D.meta.orgFullName)}. Ruang gerak mahasiswa yang seru, inklusif, dan penuh karya!
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <a class="social-pill" href="${igLink}" data-ig-handle="${escapeHtml(D.meta.instagram)}" target="_blank" rel="noopener">📸 Instagram: ${escapeHtml(D.meta.instagram)}</a>
              <a class="social-pill" href="${escapeHtml(D.meta.tiktokUrl)}" target="_blank" rel="noopener">🎵 TikTok: ${escapeHtml(D.meta.tiktok)}</a>
              <a class="social-pill" href="${escapeHtml(D.meta.youtubeUrl)}" target="_blank" rel="noopener">▶️ YouTube</a>
              <a class="social-pill" href="${escapeHtml(D.meta.linkedinUrl)}" target="_blank" rel="noopener">💼 LinkedIn</a>
            </div>
          </div>

          <div>
            <h4 class="footer-title">Menu Portal</h4>
            <ul class="footer-links">
              <li><a href="index.html">Beranda Kabinet</a></li>
              <li><a href="profil.html">Profile & Filosofi</a></li>
              <li><a href="struktur.html">Struktur & Organigram</a></li>
              <li><a href="lembaga.html">Lembaga, UKM & DPM</a></li>
              <li><a href="berita.html">Berita Acara</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-title">Layanan & Kontak</h4>
            <ul class="footer-links">
              <li><a href="informasi.html">Informasi & Kalender</a></li>
              <li><a href="layanan.html">Layanan & SOP Medpart</a></li>
              <li><a href="layanan.html#form-layanan">Formulir Pengajuan Tiket</a></li>
              <li><a href="recruitment.html">Open Recruitment</a></li>
              <li><a href="kelola.html">🔒 Login Admin (Kelola & Recap)</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-title">Kontak Langsung BEM</h4>
            <ul class="footer-links" style="gap:0.65rem;">
              <li>📍 ${escapeHtml(D.meta.address)}</li>
              <li>💬 <a href="${escapeHtml(waLink)}" target="_blank" rel="noopener">WhatsApp Humas (${escapeHtml(D.meta.whatsapp)}) ↗</a></li>
              <li>📸 <a href="${igLink}" data-ig-handle="${escapeHtml(D.meta.instagram)}" target="_blank" rel="noopener">DM Instagram ${escapeHtml(D.meta.instagram)} ↗</a></li>
              <li>🎵 <a href="${escapeHtml(D.meta.tiktokUrl)}" target="_blank" rel="noopener">TikTok ${escapeHtml(D.meta.tiktok)} ↗</a></li>
              <li>✉️ <a href="mailto:${escapeHtml(D.meta.email)}">Email: ${escapeHtml(D.meta.email)}</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2027 BEM FAST Universitas Brawijaya — Kabinet Samasta Aksa.</span>
          <span>Dikelola penuh semangat oleh Biro Medinfo / Kominfo</span>
        </div>
      </div>
    `;
  }

  function ensureGlobalOverlays() {
    if (!document.getElementById("global-modal")) {
      const modal = document.createElement("div");
      modal.id = "global-modal";
      modal.className = "modal-backdrop";
      modal.innerHTML = `
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button class="modal-close" type="button" id="modal-close-btn" aria-label="Tutup dialog">✕</button>
          <div id="modal-body"></div>
        </div>
      `;
      document.body.appendChild(modal);

      const closeModal = () => modal.classList.remove("is-open");
      document.getElementById("modal-close-btn")?.addEventListener("click", closeModal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          openGlobalSearch();
        }
      });
    }

    if (!document.getElementById("global-toast")) {
      const toast = document.createElement("div");
      toast.id = "global-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
  }

  function openModal(htmlContent) {
    ensureGlobalOverlays();
    const modal = document.getElementById("global-modal");
    const body = document.getElementById("modal-body");
    if (body) body.innerHTML = htmlContent;
    modal?.classList.add("is-open");
  }

  function closeModal() {
    document.getElementById("global-modal")?.classList.remove("is-open");
  }

  function showToast(message) {
    ensureGlobalOverlays();
    const toast = document.getElementById("global-toast");
    if (!toast) return;
    toast.innerHTML = `<span style="color:var(--gold-400);font-weight:800;">✓</span><span>${escapeHtml(message)}</span>`;
    toast.classList.add("is-visible");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 4200);
  }

  function openGlobalSearch() {
    openModal(`
      <span class="eyebrow">Pencarian Cepat Portal</span>
      <h2 id="modal-title" style="font-family:var(--font-display);font-size:1.7rem;margin-bottom:0.85rem;">Cari Info BEM FAST UB 2027</h2>
      <div class="search-input-wrap" style="margin-bottom:1rem;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input type="search" id="global-search-input" class="form-control" placeholder="Ketik kementerian, UKM, berita, SOP media partner..." autofocus />
      </div>
      <div id="global-search-results" style="display:grid;gap:0.6rem;max-height:52vh;overflow-y:auto;"></div>
    `);

    const index = [
      ...D.ministries.map((m) => ({ type: "Struktur", title: m.name, sub: m.tagline, href: "struktur.html" })),
      ...D.lembaga.map((l) => ({ type: "Lembaga", title: l.name, sub: l.focus, href: "lembaga.html" })),
      ...D.news.map((n) => ({ type: "Berita Acara", title: n.title, sub: `${n.ministry} • ${n.date}`, href: "berita.html" })),
      ...D.announcements.map((a) => ({ type: "Informasi", title: a.title, sub: a.date, href: "informasi.html" })),
      ...D.services.map((s) => ({ type: "Layanan", title: s.title, sub: s.desc, href: "layanan.html" }))
    ];

    const input = document.getElementById("global-search-input");
    const resultsEl = document.getElementById("global-search-results");

    const renderResults = (q = "") => {
      const term = q.trim().toLowerCase();
      const filtered = term
        ? index.filter((item) => `${item.title} ${item.sub} ${item.type}`.toLowerCase().includes(term))
        : index.slice(0, 7);

      if (!filtered.length) {
        resultsEl.innerHTML = `<p style="color:var(--ink-500);padding:1rem 0;">Yah, tidak ketemu hasil untuk "${escapeHtml(q)}". Coba kata kunci lain ya!</p>`;
        return;
      }

      resultsEl.innerHTML = filtered
        .slice(0, 10)
        .map(
          (item) => `
          <a href="${item.href}" style="display:block;padding:0.8rem 1rem;border-radius:12px;border:2px solid var(--cobalt-700);background:#fff;">
            <span class="chip chip--gold" style="font-size:0.68rem;margin-bottom:0.3rem;">${escapeHtml(item.type)}</span>
            <strong style="display:block;color:var(--cobalt-900);font-size:0.95rem;">${escapeHtml(item.title)}</strong>
            <small style="color:var(--ink-500);">${escapeHtml(item.sub)}</small>
          </a>
        `
        )
        .join("");
    };

    renderResults("");
    input?.addEventListener("input", (e) => renderResults(e.target.value));
    setTimeout(() => input?.focus(), 60);
  }

  // Global Instagram click handler so clicking any IG link tries Instagram app on mobile
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-ig-handle]");
    if (!link) return;
    const handle = link.getAttribute("data-ig-handle");
    openInstagramAppOrWeb(handle, e);
  });

  window.SamastaUI = {
    escapeHtml,
    folderSvg,
    igWebUrl,
    extractIgUsername,
    openModal,
    closeModal,
    showToast,
    openGlobalSearch,
    renderNewsCard(item) {
      const coverClass =
        item.coverTheme === "gold"
          ? "news-card__cover news-card__cover--gold"
          : item.coverTheme === "cobalt" || item.coverTheme === "garnet"
          ? "news-card__cover news-card__cover--cobalt"
          : "news-card__cover";

      const isGold = item.coverTheme === "gold";

      return `
        <article class="card news-card">
          <div class="${coverClass}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
              <span class="chip" style="background:${isGold ? "#fff" : "rgba(255,255,255,0.18)"};color:${isGold ? "var(--ink-900)" : "#fff"};border-color:${isGold ? "var(--ink-900)" : "rgba(255,255,255,0.4)"};">${escapeHtml(item.category)}</span>
              <small style="font-weight:700;opacity:0.9;">${escapeHtml(item.readTime || "3 menit baca")}</small>
            </div>
            <div>
              <small style="font-weight:800;display:block;">${escapeHtml(item.ministry)}</small>
            </div>
            <img class="news-card__pattern" src="${escapeHtml(D.meta.logoPath)}" alt="" />
          </div>
          <div class="news-card__body">
            <div class="news-card__meta">
              <span>📅 ${escapeHtml(item.date)}</span>
            </div>
            <h3 class="news-card__title">${escapeHtml(item.title)}</h3>
            <p class="news-card__excerpt">${escapeHtml(item.excerpt)}</p>
            <button class="btn btn--outline btn--sm" type="button" data-open-news="${escapeHtml(item.id)}" style="align-self:flex-start;">Baca Selengkapnya →</button>
          </div>
        </article>
      `;
    },
    bindNewsModalTriggers(container = document) {
      container.querySelectorAll("[data-open-news]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-open-news");
          const item = (window.SAMASTA_DATA.news || []).find((n) => n.id === id);
          if (!item) return;
          openModal(`
            <span class="eyebrow">${escapeHtml(item.category)} • ${escapeHtml(item.ministry)}</span>
            <h2 id="modal-title" style="font-family:var(--font-display);font-size:1.75rem;margin-bottom:0.5rem;">${escapeHtml(item.title)}</h2>
            <p style="font-size:0.85rem;color:var(--ink-500);margin-bottom:1.15rem;">📅 ${escapeHtml(item.date)} • ⏱️ ${escapeHtml(item.readTime || "3 menit baca")}</p>
            <div style="display:grid;gap:0.85rem;color:var(--ink-800);line-height:1.75;margin-bottom:1.25rem;">
              ${(item.content || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:1.1rem;">
              ${(item.tags || []).map((t) => `<span class="chip chip--gold">#${escapeHtml(t)}</span>`).join("")}
            </div>
            ${window.SamastaAdmin.isLoggedIn() ? `<a class="btn btn--outline btn--sm" href="kelola.html#tab-berita">✏️ Edit Berita Ini (Admin)</a>` : ``}
          `);
        });
      });
    }
  };

  renderAnnouncementBar();
  renderHeader();
  renderFooter();
  ensureGlobalOverlays();
  document.getElementById("open-search-btn")?.addEventListener("click", openGlobalSearch);
})();
