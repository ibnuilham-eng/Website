/* ==========================================================================
   BEM FAST UB 2027 — Kabinet Samasta Aksa
   Stitch Shell Renderer (Floating Gold Pill Navbar, Navy Footer, Search, Modal,
   Instagram App Deep-Link, & Serverless Admin Auth Gate)
   ========================================================================== */

(function () {
  const D = window.SAMASTA_DATA;
  if (!D) return;

  // Admin Session & Credential Gate (Kelola Isi & Recap Tiket only for Admin)
  // Production credentials verified via Vercel Serverless API (/api/admin-login) + .env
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
          // Fallback to local credentials when serverless API is offline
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
    const folderImg = D.meta?.folderIconPath || "assets/img/icon-folder-samasta.png";
    return `<img src="${escapeHtml(folderImg)}" alt="" width="${size}" height="${size}" style="width:${size}px;height:${size}px;object-fit:contain;display:inline-block;vertical-align:middle;" />`;
  }

  function getActivePageId() {
    const rawFile = window.location.pathname.split("/").pop() || "index.html";
    const normalized = rawFile.replace(/\.html$/i, "") || "index";
    if (normalized === "kelola") return "kelola";
    const match = (D.nav || []).find((item) => {
      const hrefNorm = String(item.href || "").replace(/\.html$/i, "");
      return hrefNorm === normalized;
    });
    return match ? match.id : "beranda";
  }

  function renderAnnouncementBar() {
    const bar = document.getElementById("announcement-bar");
    if (!bar) return;

    const items =
      D.ticker && Array.isArray(D.ticker.items) && D.ticker.items.length
        ? D.ticker.items
        : ["Selamat datang di Portal Resmi BEM FAST UB 2027!"];
    let idx = 0;
    bar.className = "announcement-bar";
    bar.innerHTML = `
      <div class="shell-container announcement-bar__inner">
        <span class="announcement-bar__badge">${escapeHtml(D.ticker?.badge || "INFO SERU 2027")}</span>
        <div class="announcement-bar__ticker" id="ticker-text">${escapeHtml(items[0])}</div>
        <a class="announcement-bar__link" href="${escapeHtml(D.ticker?.ctaHref || "layanan.html")}">${escapeHtml(D.ticker?.ctaLabel || "Cek Layanan →")}</a>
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

    const navItems = D.nav || [];
    const desktopNavHtml = navItems
      .map((item) => {
        const isActive = item.id === activeId;
        const activeClass = isActive ? "is-active" : "";
        const ariaCurrent = isActive ? 'aria-current="page"' : "";
        if (item.children && item.children.length) {
          return `
            <div class="nav-dropdown">
              <a class="nav-link ${activeClass}" ${ariaCurrent} href="${escapeHtml(item.href)}">
                <span>${escapeHtml(item.label)}</span>
              </a>
              <div class="nav-dropdown__menu" role="menu">
                ${item.children
                  .map(
                    (c) => `
                  <a class="nav-dropdown__item" href="${escapeHtml(c.href)}">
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
        return `<a class="nav-link ${activeClass}" ${ariaCurrent} href="${escapeHtml(item.href)}"><span>${escapeHtml(item.label)}</span></a>`;
      })
      .join("");

    const mobileNavHtml = navItems
      .map((item) => {
        const isActive = item.id === activeId ? "is-active" : "";
        return `<a class="mobile-nav-link ${isActive}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`;
      })
      .join("");

    header.className = "site-header";
    header.innerHTML = `
      <div class="stitch-header-inner">
        <a class="brand" href="index.html" aria-label="Beranda BEM FAST UB 2027">
          <img class="brand__logo" src="${escapeHtml(D.meta.logoPath)}" alt="Logo BEM FAST UB Kabinet Samasta Aksa" />
          <div class="brand__text">
            <span class="brand__title">${escapeHtml(D.meta.orgName)} ${escapeHtml(D.meta.year)}</span>
            <span class="brand__sub">${escapeHtml(D.meta.cabinetName)}</span>
          </div>
        </a>

        <nav class="nav-pill-shell" aria-label="Navigasi Utama">
          ${desktopNavHtml}
        </nav>

        <div class="nav-actions">
          <button class="icon-btn" type="button" id="open-search-btn" title="Cari informasi (Ctrl+K)" aria-label="Cari di portal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </button>
          ${
            window.SamastaAdmin.isLoggedIn()
              ? `<a class="btn btn--cobalt btn--sm" href="kelola.html" title="Panel Admin Aktif">Admin</a>`
              : ``
          }
          <button class="icon-btn mobile-toggle" type="button" id="mobile-menu-btn" aria-label="Buka menu navigasi" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden class="mobile-nav-wrap">
        <nav aria-label="Navigasi Seluler" class="mobile-nav-grid">
          ${mobileNavHtml}
          ${
            window.SamastaAdmin.isLoggedIn()
              ? `<a class="mobile-nav-link ${activeId === "kelola" ? "is-active" : ""}" href="kelola.html">PANEL ADMIN</a>`
              : ``
          }
        </nav>
      </div>
    `;

    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    menuBtn?.addEventListener("click", () => {
      if (!mobileNav) return;
      const isHidden = mobileNav.hasAttribute("hidden");
      if (isHidden) {
        mobileNav.removeAttribute("hidden");
        menuBtn.setAttribute("aria-expanded", "true");
      } else {
        mobileNav.setAttribute("hidden", "");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });

    window.addEventListener("scroll", () => {
      header.classList.toggle("is-scrolled", window.scrollY > 14);
    });
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const igLink = igWebUrl(D.meta.instagramUrl || D.meta.instagram);
    const waLink = D.meta.whatsappUrl || `https://wa.me/${String(D.meta.whatsapp || "").replace(/\D/g, "")}`;

    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="footer-shell">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">
              <div class="footer-brand__logo">
                <img src="${escapeHtml(D.meta.logoPath)}" alt="Logo BEM FAST UB Kabinet Samasta Aksa" style="width:100%;height:100%;object-fit:contain;" />
              </div>
              <div style="display:flex;flex-direction:column;">
                <span style="font-family:var(--font-title);font-weight:800;font-size:1.05rem;color:#ffffff;line-height:1.2;">
                  ${escapeHtml(D.meta.orgName)} ${escapeHtml(D.meta.year)}
                </span>
                <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--brand-gold);line-height:1.3;">
                  ${escapeHtml(D.meta.cabinetName)} • ${escapeHtml(D.meta.hashtag)}
                </span>
              </div>
            </div>
            <p style="font-size:0.88rem;line-height:1.62;color:rgba(255,255,255,0.9);margin-bottom:1rem;max-width:40ch;">
              ${escapeHtml(D.meta.orgFullName)}. Ruang gerak mahasiswa yang seru, inklusif, dan penuh karya!
            </p>
            <div class="social-strip">
              <a class="social-pill" href="${igLink}" data-ig-handle="${escapeHtml(D.meta.instagram)}" target="_blank" rel="noopener noreferrer">
                <span class="material-symbols-outlined" style="color:var(--brand-crimson);font-size:1rem;" aria-hidden="true">photo_camera</span>
                <span>Instagram: ${escapeHtml(D.meta.instagram)}</span>
              </a>
              <a class="social-pill" href="${escapeHtml(D.meta.tiktokUrl)}" target="_blank" rel="noopener noreferrer">
                <span class="material-symbols-outlined" style="color:var(--brand-navy);font-size:1rem;" aria-hidden="true">music_note</span>
                <span>TikTok: ${escapeHtml(D.meta.tiktok)}</span>
              </a>
              <a class="social-pill" href="${escapeHtml(D.meta.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
                <span class="material-symbols-outlined" style="color:var(--brand-crimson);font-size:1rem;" aria-hidden="true">play_circle</span>
                <span>YouTube</span>
              </a>
              <a class="social-pill" href="${escapeHtml(D.meta.linkedinUrl)}" target="_blank" rel="noopener noreferrer">
                <span class="material-symbols-outlined" style="color:var(--brand-navy);font-size:1rem;" aria-hidden="true">work</span>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div>
            <h3 class="footer-title">MENU PORTAL</h3>
            <ul class="footer-links">
              <li><a href="index.html">Beranda Kabinet</a></li>
              <li><a href="profil.html">Profile &amp; Filosofi</a></li>
              <li><a href="struktur.html">Struktur &amp; Organigram</a></li>
              <li><a href="lembaga.html">Lembaga, UKM &amp; DPM</a></li>
              <li><a href="berita.html">Berita Acara</a></li>
              <li><a href="wall-of-star.html">Wall of Stars</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-title">LAYANAN &amp; KONTAK</h3>
            <ul class="footer-links">
              <li><a href="informasi.html">Informasi &amp; Kalender</a></li>
              <li><a href="layanan.html">Layanan &amp; SOP Medpart</a></li>
              <li><a href="layanan.html#form-layanan">Formulir Pengajuan Tiket</a></li>
              <li><a href="recruitment.html">Open Recruitment</a></li>
              <li>
                <a href="kelola.html" style="display:inline-flex;align-items:center;gap:0.35rem;">
                  <span class="material-symbols-outlined" style="color:var(--brand-gold);font-size:1.05rem;" aria-hidden="true">lock</span>
                  <span>Login Admin (Kelola &amp; Recap)</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="footer-title">KONTAK LANGSUNG BEM</h3>
            <ul class="footer-links" style="gap:0.75rem;">
              <li class="footer-contact-item">
                <span class="material-symbols-outlined" aria-hidden="true">location_on</span>
                <span>${escapeHtml(D.meta.address)}</span>
              </li>
              <li class="footer-contact-item">
                <span class="material-symbols-outlined" aria-hidden="true">chat</span>
                <a href="${escapeHtml(waLink)}" target="_blank" rel="noopener noreferrer">WhatsApp Humas (${escapeHtml(D.meta.whatsapp)}) ↗</a>
              </li>
              <li class="footer-contact-item">
                <span class="material-symbols-outlined" aria-hidden="true">photo_camera</span>
                <a href="${igLink}" data-ig-handle="${escapeHtml(D.meta.instagram)}" target="_blank" rel="noopener noreferrer">DM Instagram ${escapeHtml(D.meta.instagram)} ↗</a>
              </li>
              <li class="footer-contact-item">
                <span class="material-symbols-outlined" aria-hidden="true">music_note</span>
                <a href="${escapeHtml(D.meta.tiktokUrl)}" target="_blank" rel="noopener noreferrer">TikTok ${escapeHtml(D.meta.tiktok)} ↗</a>
              </li>
              <li class="footer-contact-item">
                <span class="material-symbols-outlined" aria-hidden="true">mail</span>
                <a href="mailto:${escapeHtml(D.meta.email)}">Email: ${escapeHtml(D.meta.email)}</a>
              </li>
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

      const closeModalFn = () => modal.classList.remove("is-open");
      document.getElementById("modal-close-btn")?.addEventListener("click", closeModalFn);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModalFn();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModalFn();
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
    toast.innerHTML = `<span style="color:var(--brand-gold);font-weight:800;">✓</span><span>${escapeHtml(message)}</span>`;
    toast.classList.add("is-visible");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 4200);
  }

  function openGlobalSearch() {
    openModal(`
      <span class="eyebrow"><span class="stitch-dot"></span> Pencarian Cepat Portal</span>
      <h2 id="modal-title" style="font-family:var(--font-headline);font-size:1.6rem;margin-bottom:0.85rem;color:var(--brand-navy);">Cari Info BEM FAST UB 2027</h2>
      <div class="search-input-wrap" style="margin-bottom:1rem;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input type="search" id="global-search-input" class="form-control" placeholder="Ketik kementerian, UKM, berita, prestasi, SOP media partner..." autofocus />
      </div>
      <div id="global-search-results" style="display:grid;gap:0.6rem;max-height:52vh;overflow-y:auto;"></div>
    `);

    const liveData = window.SAMASTA_DATA || D;
    const index = [
      ...(liveData.ministries || []).map((m) => ({ type: "Struktur", title: m.name, sub: m.tagline, href: "struktur.html" })),
      ...(liveData.lembaga || []).map((l) => ({ type: "Lembaga", title: l.name, sub: l.focus, href: "lembaga.html" })),
      ...(liveData.news || []).map((n) => ({ type: "Berita Acara", title: n.title, sub: `${n.ministry} • ${n.date}`, href: "berita.html" })),
      ...(liveData.announcements || []).map((a) => ({ type: "Informasi", title: a.title, sub: a.date, href: "informasi.html" })),
      ...(liveData.services || []).map((s) => ({ type: "Layanan", title: s.title, sub: s.desc, href: "layanan.html" })),
      ...(liveData.wallOfStar || []).map((w) => ({ type: "Wall of Stars", title: `${w.name} — ${w.award}`, sub: `${w.category} • ${w.tier}`, href: "wall-of-star.html" }))
    ];

    const input = document.getElementById("global-search-input");
    const resultsEl = document.getElementById("global-search-results");

    const renderResults = (q = "") => {
      const term = q.trim().toLowerCase();
      const filtered = term
        ? index.filter((item) => `${item.title} ${item.sub} ${item.type}`.toLowerCase().includes(term))
        : index.slice(0, 7);

      if (!filtered.length) {
        resultsEl.innerHTML = `<p style="color:var(--light-on-surface-variant);padding:1rem 0;">Tidak ditemukan hasil untuk "${escapeHtml(q)}". Coba kata kunci seperti Advokesma, Dialog Kandang, atau BOS.</p>`;
        return;
      }

      resultsEl.innerHTML = filtered
        .slice(0, 10)
        .map(
          (item) => `
          <a href="${escapeHtml(item.href)}" style="display:block;padding:0.85rem 1rem;border-radius:var(--radius-md);border:1px solid var(--light-outline-variant);background:var(--cream-canvas);">
            <span class="chip chip--gold" style="font-size:0.68rem;margin-bottom:0.3rem;">${escapeHtml(item.type)}</span>
            <strong style="display:block;color:var(--brand-navy);font-size:0.95rem;">${escapeHtml(item.title)}</strong>
            <small style="color:var(--light-on-surface-variant);">${escapeHtml(item.sub)}</small>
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
      const chipStyle =
        item.coverTheme === "gold"
          ? "chip chip--gold"
          : item.coverTheme === "cobalt"
          ? "chip chip--cobalt"
          : "chip chip--maroon";
      const btnStyle = item.coverTheme === "cobalt" ? "btn btn--cobalt btn--sm" : "btn btn--primary btn--sm";

      return `
        <article class="card news-card">
          <div class="news-card__meta-top">
            <span class="news-card__date">${escapeHtml(item.date)}</span>
            <span class="${chipStyle}">${escapeHtml(item.category)}</span>
          </div>
          <h3 class="news-card__title">${escapeHtml(item.title)}</h3>
          <p class="news-card__excerpt">${escapeHtml(item.excerpt)}</p>
          <div class="news-card__footer">
            <span style="font-family:var(--font-label);font-size:0.78rem;font-weight:700;color:var(--brand-crimson);">
              ${escapeHtml(item.ministry)}
            </span>
            <button class="${btnStyle}" type="button" data-open-news="${escapeHtml(item.id)}">
              <span class="material-symbols-outlined" style="font-size:1rem;" aria-hidden="true">description</span>
              <span>Baca Notulensi</span>
            </button>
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
            <span class="eyebrow"><span class="stitch-dot"></span> ${escapeHtml(item.category)} • ${escapeHtml(item.ministry)}</span>
            <h2 id="modal-title" style="font-family:var(--font-headline);font-size:1.65rem;margin-bottom:0.45rem;color:var(--brand-navy);">${escapeHtml(item.title)}</h2>
            <p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--light-on-surface-variant);margin-bottom:1.15rem;">${escapeHtml(item.date)} • ${escapeHtml(item.readTime || "3 menit baca")}</p>
            <div style="display:grid;gap:0.85rem;color:var(--light-on-surface);line-height:1.72;margin-bottom:1.25rem;">
              ${(item.content || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:1.1rem;">
              ${(item.tags || []).map((t) => `<span class="chip chip--gold">#${escapeHtml(t)}</span>`).join("")}
            </div>
            ${
              window.SamastaAdmin.isLoggedIn()
                ? `<a class="btn btn--outline btn--sm" href="kelola.html#tab-berita">Edit Berita Ini (Admin)</a>`
                : ``
            }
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
