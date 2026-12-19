"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type {
  AnnouncementItem,
  CalendarEvent,
  LembagaItem,
  NewsItem,
  OprecApplication,
  PortalContent,
  ServiceTicket,
  TicketStatus
} from "@/lib/types";

type TabId = "tiket" | "oprec" | "berita" | "informasi" | "struktur" | "lembaga" | "elemen";

interface Props {
  adminUsername: string;
  initialContent: PortalContent;
  initialTickets: ServiceTicket[];
  initialApplications: OprecApplication[];
}

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function csvCell(value: unknown): string {
  const str = String(value ?? "").replace(/"/g, '""');
  return `"${str}"`;
}

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  } catch {
    return iso;
  }
}

export default function AdminDashboardClient({
  adminUsername,
  initialContent,
  initialTickets,
  initialApplications
}: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("tiket");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [content, setContent] = useState<PortalContent>(initialContent);
  const [tickets, setTickets] = useState<ServiceTicket[]>(initialTickets);
  const [applications, setApplications] = useState<OprecApplication[]>(initialApplications);
  const [toast, setToast] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Ticket filters
  const [ticketQuery, setTicketQuery] = useState("");
  const [ticketFilter, setTicketFilter] = useState("Semua");

  // Oprec filter
  const [oprecQuery, setOprecQuery] = useState("");

  // News form
  const [editingNewsIdx, setEditingNewsIdx] = useState<number | null>(null);
  const [newsDraft, setNewsDraft] = useState({
    title: "",
    category: "Advokasi",
    ministry: "Biro Medinfo",
    date: "",
    readTime: "3 menit baca",
    coverTheme: "maroon",
    excerpt: "",
    bodyText: "",
    tagsText: ""
  });

  // Announcements & Calendar drafts
  const [tickerDraft, setTickerDraft] = useState("");
  const [annDraft, setAnnDraft] = useState({
    tag: "Pelayanan",
    title: "",
    date: "",
    desc: "",
    cta: "Lihat Detail",
    href: "layanan.html"
  });
  const [calDraft, setCalDraft] = useState({
    month: "Maret 2027",
    day: "01",
    mon: "MAR",
    title: "",
    place: "",
    tag: "BEM FAST"
  });

  // Ministry editing
  const [selectedMinistryIdx, setSelectedMinistryIdx] = useState(0);

  // Lembaga form & filter
  const [editingLembagaIdx, setEditingLembagaIdx] = useState<number | null>(null);
  const [lembagaQuery, setLembagaQuery] = useState("");
  const [lembagaFilter, setLembagaFilter] = useState("Semua");
  const [lembagaDraft, setLembagaDraft] = useState<LembagaItem>({
    code: "",
    category: "UKM",
    name: "",
    focus: "",
    desc: "",
    schedule: "",
    contact: "@",
    icon: "groups"
  });

  function showToast(message: string) {
    setToast(message);
    setTimeout(() => setToast((prev) => (prev === message ? null : prev)), 3200);
  }

  async function saveContentPatch(patch: Partial<PortalContent>, successMsg: string) {
    setBusy(true);
    try {
      const resp = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch)
      });
      if (resp.status === 401) {
        router.replace("/login");
        return;
      }
      const payload = (await resp.json()) as { ok?: boolean; data?: PortalContent; message?: string };
      if (!resp.ok || !payload.ok || !payload.data) {
        showToast(payload.message ?? "Gagal menyimpan perubahan.");
        return;
      }
      setContent(payload.data);
      showToast(successMsg);
    } catch {
      showToast("Koneksi ke server gagal.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  // ---------- Tickets ----------
  const filteredTickets = useMemo(() => {
    const q = ticketQuery.trim().toLowerCase();
    return tickets.filter((t) => {
      if (ticketFilter !== "Semua" && t.jenis !== ticketFilter) return false;
      if (!q) return true;
      return [t.ticketId, t.nama, t.nim, t.subjek, t.jenis, t.kontak].some((v) =>
        String(v ?? "")
          .toLowerCase()
          .includes(q)
      );
    });
  }, [tickets, ticketQuery, ticketFilter]);

  const ticketStats = useMemo(() => {
    return {
      total: tickets.length,
      diterima: tickets.filter((t) => t.status === "Diterima").length,
      diproses: tickets.filter((t) => t.status === "Diproses").length,
      selesai: tickets.filter((t) => t.status === "Selesai").length
    };
  }, [tickets]);

  async function handleTicketStatus(ticketId: string, status: TicketStatus) {
    const resp = await fetch("/api/admin/tickets", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticketId, status })
    });
    if (resp.status === 401) {
      router.replace("/login");
      return;
    }
    const payload = (await resp.json()) as { ok?: boolean; data?: ServiceTicket };
    if (resp.ok && payload.ok && payload.data) {
      setTickets((prev) => prev.map((t) => (t.ticketId === ticketId ? payload.data! : t)));
      showToast(`Status ${ticketId} diubah ke ${status}.`);
    } else {
      showToast("Gagal memperbarui status tiket.");
    }
  }

  async function handleDeleteTicket(ticketId: string) {
    if (!window.confirm(`Hapus tiket ${ticketId}?`)) return;
    const resp = await fetch(`/api/admin/tickets?id=${encodeURIComponent(ticketId)}`, {
      method: "DELETE"
    });
    if (resp.ok) {
      setTickets((prev) => prev.filter((t) => t.ticketId !== ticketId));
      showToast(`Tiket ${ticketId} dihapus.`);
    }
  }

  function exportTicketsCsv() {
    const header = [
      "TicketID",
      "Jenis",
      "Nama",
      "NIM/Instansi",
      "Kontak",
      "TanggalAcara",
      "Subjek",
      "Pesan",
      "Status",
      "Dibuat"
    ];
    const rows = filteredTickets.map((t) =>
      [
        t.ticketId,
        t.jenis,
        t.nama,
        t.nim,
        t.kontak,
        t.tanggalAcara,
        t.subjek,
        t.pesan,
        t.status,
        t.createdAt
      ]
        .map(csvCell)
        .join(",")
    );
    downloadFile("recap-tiket-bem-fast-ub.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
  }

  // ---------- Oprec ----------
  const filteredApps = useMemo(() => {
    const q = oprecQuery.trim().toLowerCase();
    if (!q) return applications;
    return applications.filter((a) =>
      [a.regId, a.nama, a.nim, a.prodi, a.pilihan1, a.pilihan2, a.kontak].some((v) =>
        String(v ?? "")
          .toLowerCase()
          .includes(q)
      )
    );
  }, [applications, oprecQuery]);

  async function handleDeleteApp(regId: string) {
    if (!window.confirm(`Hapus pendaftar ${regId}?`)) return;
    const resp = await fetch(`/api/admin/applications?id=${encodeURIComponent(regId)}`, {
      method: "DELETE"
    });
    if (resp.ok) {
      setApplications((prev) => prev.filter((a) => a.regId !== regId));
      showToast(`Pendaftar ${regId} dihapus.`);
    }
  }

  function exportOprecCsv() {
    const header = [
      "RegID",
      "Nama",
      "NIM",
      "Prodi",
      "Angkatan",
      "Pilihan1",
      "Pilihan2",
      "Kontak",
      "DriveURL",
      "Motivasi",
      "Dibuat"
    ];
    const rows = filteredApps.map((a) =>
      [
        a.regId,
        a.nama,
        a.nim,
        a.prodi,
        a.angkatan,
        a.pilihan1,
        a.pilihan2,
        a.kontak,
        a.driveUrl,
        a.motivasi,
        a.createdAt
      ]
        .map(csvCell)
        .join(",")
    );
    downloadFile("recap-oprec-samasta-aksa.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
  }

  // ---------- News ----------
  function startEditNews(idx: number) {
    const item = content.news[idx];
    if (!item) return;
    setEditingNewsIdx(idx);
    setNewsDraft({
      title: item.title,
      category: item.category,
      ministry: item.ministry,
      date: item.date,
      readTime: item.readTime,
      coverTheme: item.coverTheme,
      excerpt: item.excerpt,
      bodyText: (item.content ?? []).join("\n\n"),
      tagsText: (item.tags ?? []).join(", ")
    });
  }

  async function handleSaveNews(e: FormEvent) {
    e.preventDefault();
    const record: NewsItem = {
      id:
        editingNewsIdx !== null
          ? content.news[editingNewsIdx].id
          : `news-${Date.now().toString(36)}`,
      title: newsDraft.title.trim(),
      category: newsDraft.category.trim(),
      ministry: newsDraft.ministry.trim(),
      date: newsDraft.date.trim() || new Date().toLocaleDateString("id-ID", { dateStyle: "long" }),
      readTime: newsDraft.readTime.trim() || "3 menit baca",
      coverTheme: newsDraft.coverTheme,
      excerpt: newsDraft.excerpt.trim(),
      content: newsDraft.bodyText
        .split(/\n{2,}/)
        .map((s) => s.trim())
        .filter(Boolean),
      tags: newsDraft.tagsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    };
    const next = [...content.news];
    if (editingNewsIdx !== null) next[editingNewsIdx] = record;
    else next.unshift(record);
    await saveContentPatch({ news: next }, editingNewsIdx !== null ? "Berita diperbarui." : "Berita ditambahkan.");
    setEditingNewsIdx(null);
    setNewsDraft({
      title: "",
      category: "Advokasi",
      ministry: "Biro Medinfo",
      date: "",
      readTime: "3 menit baca",
      coverTheme: "maroon",
      excerpt: "",
      bodyText: "",
      tagsText: ""
    });
  }

  async function handleDeleteNews(idx: number) {
    if (!window.confirm("Hapus berita ini?")) return;
    const next = content.news.filter((_, i) => i !== idx);
    await saveContentPatch({ news: next }, "Berita dihapus.");
  }

  // ---------- Announcements / Ticker / Calendar ----------
  async function handleAddTicker(e: FormEvent) {
    e.preventDefault();
    if (!tickerDraft.trim()) return;
    const nextTicker = { ...content.ticker, items: [...content.ticker.items, tickerDraft.trim()] };
    await saveContentPatch({ ticker: nextTicker }, "Item ticker ditambahkan.");
    setTickerDraft("");
  }

  async function handleDeleteTicker(idx: number) {
    const nextTicker = {
      ...content.ticker,
      items: content.ticker.items.filter((_, i) => i !== idx)
    };
    await saveContentPatch({ ticker: nextTicker }, "Item ticker dihapus.");
  }

  async function handleAddAnnouncement(e: FormEvent) {
    e.preventDefault();
    if (!annDraft.title.trim()) return;
    const record: AnnouncementItem = {
      id: `ann-${Date.now().toString(36)}`,
      ...annDraft
    };
    await saveContentPatch(
      { announcements: [record, ...content.announcements] },
      "Pengumuman ditambahkan."
    );
    setAnnDraft({
      tag: "Pelayanan",
      title: "",
      date: "",
      desc: "",
      cta: "Lihat Detail",
      href: "layanan.html"
    });
  }

  async function handleDeleteAnnouncement(idx: number) {
    await saveContentPatch(
      { announcements: content.announcements.filter((_, i) => i !== idx) },
      "Pengumuman dihapus."
    );
  }

  async function handleAddCalendar(e: FormEvent) {
    e.preventDefault();
    if (!calDraft.title.trim()) return;
    const record: CalendarEvent = { ...calDraft };
    await saveContentPatch({ calendar: [...content.calendar, record] }, "Agenda kalender ditambahkan.");
    setCalDraft({
      month: "Maret 2027",
      day: "01",
      mon: "MAR",
      title: "",
      place: "",
      tag: "BEM FAST"
    });
  }

  async function handleDeleteCalendar(idx: number) {
    await saveContentPatch(
      { calendar: content.calendar.filter((_, i) => i !== idx) },
      "Agenda kalender dihapus."
    );
  }

  // ---------- Ministries ----------
  const currentMinistry = content.ministries[selectedMinistryIdx];

  function updateMinistryField(field: string, value: string | string[]) {
    setContent((prev) => {
      const next = [...prev.ministries];
      next[selectedMinistryIdx] = { ...next[selectedMinistryIdx], [field]: value };
      return { ...prev, ministries: next };
    });
  }

  // ---------- Lembaga ----------
  const lembagaCategories = useMemo(() => {
    return ["Semua", ...Array.from(new Set(content.lembaga.map((l) => l.category)))];
  }, [content.lembaga]);

  const filteredLembaga = useMemo(() => {
    const q = lembagaQuery.trim().toLowerCase();
    return content.lembaga
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (lembagaFilter !== "Semua" && item.category !== lembagaFilter) return false;
        if (!q) return true;
        return [item.code, item.name, item.category, item.focus, item.desc, item.contact].some(
          (v) =>
            String(v ?? "")
              .toLowerCase()
              .includes(q)
        );
      });
  }, [content.lembaga, lembagaFilter, lembagaQuery]);

  function resetLembagaForm() {
    setEditingLembagaIdx(null);
    setLembagaDraft({
      code: "",
      category: "UKM",
      name: "",
      focus: "",
      desc: "",
      schedule: "",
      contact: "@",
      icon: "groups"
    });
  }

  function startEditLembaga(idx: number) {
    const item = content.lembaga[idx];
    if (!item) return;
    setEditingLembagaIdx(idx);
    setLembagaDraft({
      code: item.code ?? "",
      category: item.category ?? "UKM",
      name: item.name ?? "",
      focus: item.focus ?? "",
      desc: item.desc ?? "",
      schedule: item.schedule ?? "",
      contact: item.contact ?? "",
      icon: item.icon ?? "groups"
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSaveLembaga(e: FormEvent) {
    e.preventDefault();
    const record: LembagaItem = {
      code: lembagaDraft.code.trim().toUpperCase(),
      category: lembagaDraft.category.trim() || "UKM",
      name: lembagaDraft.name.trim(),
      focus: lembagaDraft.focus.trim(),
      desc: lembagaDraft.desc.trim(),
      schedule: lembagaDraft.schedule.trim(),
      contact: lembagaDraft.contact.trim(),
      icon: lembagaDraft.icon || "groups"
    };
    const next = [...content.lembaga];
    if (editingLembagaIdx !== null) {
      next[editingLembagaIdx] = record;
    } else {
      next.push(record);
    }
    await saveContentPatch(
      { lembaga: next },
      editingLembagaIdx !== null
        ? `Lembaga ${record.name} berhasil diperbarui.`
        : `Lembaga ${record.name} berhasil ditambahkan.`
    );
    resetLembagaForm();
  }

  async function handleDeleteLembaga(idx: number) {
    const target = content.lembaga[idx];
    if (!target) return;
    if (!window.confirm(`Hapus lembaga "${target.name}" dari tampilan website?`)) return;
    const next = content.lembaga.filter((_, i) => i !== idx);
    await saveContentPatch({ lembaga: next }, `Lembaga ${target.name} dihapus.`);
    if (editingLembagaIdx === idx) resetLembagaForm();
  }

  async function handleMoveLembaga(idx: number, direction: -1 | 1) {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= content.lembaga.length) return;
    const next = [...content.lembaga];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    await saveContentPatch({ lembaga: next }, "Urutan lembaga diperbarui.");
  }

  async function handleResetDefault() {
    if (!window.confirm("Kembalikan seluruh konten portal ke data default Samasta Aksa 2027?")) return;
    setBusy(true);
    try {
      const resp = await fetch("/api/admin/content", { method: "POST" });
      const payload = (await resp.json()) as { ok?: boolean; data?: PortalContent };
      if (resp.ok && payload.ok && payload.data) {
        setContent(payload.data);
        showToast("Konten dikembalikan ke default.");
      }
    } finally {
      setBusy(false);
    }
  }

  const tabs: { id: TabId; label: string; icon: string; count?: number }[] = [
    { id: "tiket", label: "Tiket Layanan", icon: "confirmation_number", count: tickets.length },
    { id: "oprec", label: "Pendaftar Oprec", icon: "group_add", count: applications.length },
    { id: "berita", label: "Berita Acara", icon: "newspaper", count: content.news.length },
    { id: "informasi", label: "Informasi & Kalender", icon: "calendar_month" },
    { id: "struktur", label: "Struktur 13 Unit", icon: "account_tree", count: content.ministries.length },
    { id: "lembaga", label: "Lembaga & UKM", icon: "groups", count: content.lembaga.length },
    { id: "elemen", label: "Elemen & Backup", icon: "settings" }
  ];

  const activeTabMeta = tabs.find((t) => t.id === activeTab) ?? tabs[0];
  const avatarInitials = adminUsername.slice(0, 2).toUpperCase();

  return (
    <div className="saas-shell">
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        id="admin-sidebar"
        aria-label="Navigasi Admin"
        className={`saas-sidebar ${sidebarOpen ? "is-open" : ""}`}
      >
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <div className="brand-group">
              <div className="brand-logo-box">
                <img src="/logo-samasta-aksa.png" alt="Logo BEM FAST UB 2027" />
              </div>
              <div>
                <div className="brand-title">BEM Admin Portal</div>
                <div className="brand-sub">Samasta Aksa 2027</div>
              </div>
            </div>
            <button
              type="button"
              className="mobile-menu-btn mobile-close-btn"
              aria-label="Tutup menu"
              onClick={() => setSidebarOpen(false)}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <nav className="sidebar-nav" aria-label="Menu panel admin">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`sidebar-nav-btn ${activeTab === tab.id ? "is-active" : ""}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
              >
                <span className="sidebar-nav-btn-left">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </span>
                {typeof tab.count === "number" && (
                  <span className="sidebar-count">{tab.count}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar" aria-hidden="true">
              {avatarInitials}
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontFamily: "var(--font-mulish), sans-serif",
                  fontWeight: 800,
                  fontSize: "0.84rem",
                  color: "var(--light-on-surface)"
                }}
              >
                {adminUsername}
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--light-on-surface-variant)" }}>
                Administrator
              </div>
            </div>
          </div>
          <button
            className="btn btn-outline btn-sm"
            type="button"
            onClick={handleLogout}
            style={{ width: "100%" }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "17px" }}
              aria-hidden="true"
            >
              logout
            </span>
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      <div className="saas-main-wrap">
        <header className="saas-header">
          <div className="saas-header-inner">
            <div className="header-left">
              <button
                type="button"
                className="mobile-menu-btn"
                aria-label="Buka menu navigasi"
                onClick={() => setSidebarOpen(true)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  menu
                </span>
              </button>
              <div>
                <div className="header-breadcrumb">Dashboard Overview / {activeTabMeta.label}</div>
                <div className="header-title">{activeTabMeta.label}</div>
              </div>
            </div>

            <div className="topbar-actions">
              <a
                className="btn btn-outline btn-sm"
                href={content.spsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "16px" }}
                  aria-hidden="true"
                >
                  open_in_new
                </span>
                <span>SPS Sheets</span>
              </a>
            </div>
          </div>
        </header>

        <main className="admin-container">
          {/* TAB 1: TIKET LAYANAN */}
          {activeTab === "tiket" && (
            <section>
              <div className="stats-grid">
                <div className="stat-card">
                  <div>
                    <div className="stat-value">{ticketStats.total}</div>
                    <div className="stat-label">Total Tiket Masuk</div>
                  </div>
                  <div className="stat-icon stat-icon-navy" aria-hidden="true">
                    <span className="material-symbols-outlined">confirmation_number</span>
                  </div>
                </div>
                <div className="stat-card">
                  <div>
                    <div className="stat-value">{ticketStats.diterima}</div>
                    <div className="stat-label">Menunggu Review</div>
                  </div>
                  <div className="stat-icon stat-icon-crimson" aria-hidden="true">
                    <span className="material-symbols-outlined">mark_email_unread</span>
                  </div>
                </div>
                <div className="stat-card">
                  <div>
                    <div className="stat-value">{ticketStats.diproses}</div>
                    <div className="stat-label">Sedang Diproses</div>
                  </div>
                  <div className="stat-icon stat-icon-gold" aria-hidden="true">
                    <span className="material-symbols-outlined">pending_actions</span>
                  </div>
                </div>
                <div className="stat-card">
                  <div>
                    <div className="stat-value">{ticketStats.selesai}</div>
                    <div className="stat-label">Selesai</div>
                  </div>
                  <div className="stat-icon stat-icon-emerald" aria-hidden="true">
                    <span className="material-symbols-outlined">task_alt</span>
                  </div>
                </div>
              </div>

            <div className="panel-card">
              <div className="panel-head">
                <div>
                  <h1 className="panel-title">Recap Tiket Layanan Mahasiswa</h1>
                  <p className="panel-subtitle">
                    Data sensitif mahasiswa hanya dapat diakses di backend terautentikasi ini.
                  </p>
                </div>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <a
                    className="btn btn-outline btn-sm"
                    href={content.spsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buka SPS Google Sheets
                  </a>
                  <button className="btn btn-gold btn-sm" type="button" onClick={exportTicketsCsv}>
                    Unduh CSV
                  </button>
                </div>
              </div>

              <div className="toolbar">
                <input
                  className="input"
                  type="search"
                  placeholder="Cari nomor tiket, nama, NIM, perihal..."
                  value={ticketQuery}
                  onChange={(e) => setTicketQuery(e.target.value)}
                />
                <select
                  className="select"
                  value={ticketFilter}
                  onChange={(e) => setTicketFilter(e.target.value)}
                >
                  <option value="Semua">Semua Jenis Layanan</option>
                  <option value="Media Partner">Media Partner</option>
                  <option value="Layanan Ruang Aman dan Konselor Sebaya">
                    Ruang Aman &amp; Konselor Sebaya
                  </option>
                  <option value="Kanal Lapor FAST dan Advokasi UKT">
                    Kanal Lapor FAST &amp; Advokasi UKT
                  </option>
                  <option value="Verifikasi Prestasi (Wall of Stars)">
                    Verifikasi Wall of Stars
                  </option>
                </select>
              </div>

              {filteredTickets.length === 0 ? (
                <div className="empty-state">Belum ada tiket yang sesuai filter.</div>
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Tiket</th>
                        <th>Pemohon</th>
                        <th>Layanan &amp; Perihal</th>
                        <th>Status</th>
                        <th>Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTickets.map((t) => (
                        <tr key={t.ticketId}>
                          <td>
                            <div className="font-mono" style={{ fontWeight: 700 }}>
                              {t.ticketId}
                            </div>
                            <div className="item-row-meta">{formatDateTime(t.createdAt)}</div>
                          </td>
                          <td>
                            <strong>{t.nama}</strong>
                            <div className="item-row-meta">{t.nim}</div>
                            <div className="item-row-meta">{t.kontak}</div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 700, color: "var(--brand-navy)" }}>
                              {t.jenis}
                            </div>
                            <div style={{ fontWeight: 600 }}>{t.subjek}</div>
                            <div className="item-row-meta" style={{ maxWidth: 340 }}>
                              {t.pesan}
                            </div>
                          </td>
                          <td>
                            <span className={`status-pill status-${t.status}`}>{t.status}</span>
                            <div style={{ marginTop: "0.45rem" }}>
                              <select
                                aria-label={`Ubah status ${t.ticketId}`}
                                className="select"
                                style={{ padding: "0.3rem 0.5rem", fontSize: "0.78rem" }}
                                value={t.status}
                                onChange={(e) =>
                                  handleTicketStatus(t.ticketId, e.target.value as TicketStatus)
                                }
                              >
                                <option value="Diterima">Diterima</option>
                                <option value="Diproses">Diproses</option>
                                <option value="Selesai">Selesai</option>
                                <option value="Ditolak">Ditolak</option>
                              </select>
                            </div>
                          </td>
                          <td>
                            <button
                              className="btn btn-danger btn-sm"
                              type="button"
                              onClick={() => handleDeleteTicket(t.ticketId)}
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}

        {/* TAB 2: PENDAFTAR OPREC */}
        {activeTab === "oprec" && (
          <section className="panel-card">
            <div className="panel-head">
              <div>
                <h1 className="panel-title">Recap Pendaftar Open Recruitment</h1>
                <p className="panel-subtitle">
                  Seluruh berkas pendaftar staf muda &amp; magang Kabinet Samasta Aksa 2027.
                </p>
              </div>
              <button className="btn btn-gold btn-sm" type="button" onClick={exportOprecCsv}>
                Unduh CSV
              </button>
            </div>

            <div className="toolbar">
              <input
                className="input"
                type="search"
                placeholder="Cari nomor daftar, nama, NIM, prodi, pilihan kementerian..."
                value={oprecQuery}
                onChange={(e) => setOprecQuery(e.target.value)}
              />
            </div>

            {filteredApps.length === 0 ? (
              <div className="empty-state">Belum ada pendaftaran Open Recruitment.</div>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>No. Daftar</th>
                      <th>Identitas</th>
                      <th>Pilihan Unit</th>
                      <th>Berkas &amp; Motivasi</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredApps.map((a) => (
                      <tr key={a.regId}>
                        <td>
                          <div className="font-mono" style={{ fontWeight: 700 }}>
                            {a.regId}
                          </div>
                          <div className="item-row-meta">{formatDateTime(a.createdAt)}</div>
                        </td>
                        <td>
                          <strong>{a.nama}</strong>
                          <div className="item-row-meta">
                            {a.nim} • {a.prodi} ({a.angkatan})
                          </div>
                          <div className="item-row-meta">{a.kontak}</div>
                        </td>
                        <td>
                          <div>
                            <strong>1:</strong> {a.pilihan1}
                          </div>
                          <div className="item-row-meta">
                            <strong>2:</strong> {a.pilihan2 || "-"}
                          </div>
                        </td>
                        <td>
                          <a href={a.driveUrl} target="_blank" rel="noopener noreferrer">
                            Buka Google Drive →
                          </a>
                          <div className="item-row-meta" style={{ maxWidth: 320 }}>
                            {a.motivasi}
                          </div>
                        </td>
                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            type="button"
                            onClick={() => handleDeleteApp(a.regId)}
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB 3: BERITA ACARA */}
        {activeTab === "berita" && (
          <section>
            <div className="panel-card">
              <div className="panel-head">
                <div>
                  <h1 className="panel-title">
                    {editingNewsIdx !== null ? "Edit Berita Acara" : "Tambah Berita Acara Baru"}
                  </h1>
                </div>
              </div>
              <form onSubmit={handleSaveNews}>
                <div className="form-grid">
                  <div className="field">
                    <label>Judul Berita</label>
                    <input
                      className="input"
                      required
                      value={newsDraft.title}
                      onChange={(e) => setNewsDraft((p) => ({ ...p, title: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Kategori</label>
                    <input
                      className="input"
                      value={newsDraft.category}
                      onChange={(e) => setNewsDraft((p) => ({ ...p, category: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Unit / Kementerian</label>
                    <input
                      className="input"
                      value={newsDraft.ministry}
                      onChange={(e) => setNewsDraft((p) => ({ ...p, ministry: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Tanggal Publikasi</label>
                    <input
                      className="input"
                      placeholder="14 Februari 2027"
                      value={newsDraft.date}
                      onChange={(e) => setNewsDraft((p) => ({ ...p, date: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Tema Cover</label>
                    <select
                      className="select"
                      value={newsDraft.coverTheme}
                      onChange={(e) => setNewsDraft((p) => ({ ...p, coverTheme: e.target.value }))}
                    >
                      <option value="maroon">Crimson / Maroon</option>
                      <option value="cobalt">Navy / Cobalt</option>
                      <option value="gold">Gold</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Tag (pisahkan koma)</label>
                    <input
                      className="input"
                      placeholder="Advokesma, FAST UB"
                      value={newsDraft.tagsText}
                      onChange={(e) => setNewsDraft((p) => ({ ...p, tagsText: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="field">
                  <label>Ringkasan Singkat</label>
                  <textarea
                    className="textarea"
                    required
                    value={newsDraft.excerpt}
                    onChange={(e) => setNewsDraft((p) => ({ ...p, excerpt: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label>Isi Lengkap (pisahkan paragraf dengan Enter 2x)</label>
                  <textarea
                    className="textarea"
                    style={{ minHeight: 130 }}
                    required
                    value={newsDraft.bodyText}
                    onChange={(e) => setNewsDraft((p) => ({ ...p, bodyText: e.target.value }))}
                  />
                </div>
                <div style={{ display: "flex", gap: "0.6rem" }}>
                  <button className="btn btn-primary" type="submit" disabled={busy}>
                    {editingNewsIdx !== null ? "Simpan Perubahan" : "Terbitkan Berita"}
                  </button>
                  {editingNewsIdx !== null && (
                    <button
                      className="btn btn-outline"
                      type="button"
                      onClick={() => setEditingNewsIdx(null)}
                    >
                      Batal
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="panel-card">
              <h2 className="panel-title" style={{ marginBottom: "0.9rem" }}>
                Daftar Berita Aktif ({content.news.length})
              </h2>
              <div className="item-list">
                {content.news.map((item, idx) => (
                  <div className="item-row" key={item.id}>
                    <div className="item-row-body">
                      <div className="item-row-title">{item.title}</div>
                      <div className="item-row-meta">
                        {item.category} • {item.ministry} • {item.date}
                      </div>
                    </div>
                    <div className="item-row-actions">
                      <button
                        className="btn btn-outline btn-sm"
                        type="button"
                        onClick={() => startEditNews(idx)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        type="button"
                        onClick={() => handleDeleteNews(idx)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: INFORMASI, TICKER & KALENDER */}
        {activeTab === "informasi" && (
          <section>
            <div className="panel-card">
              <h1 className="panel-title" style={{ marginBottom: "0.8rem" }}>
                Running Ticker Atas
              </h1>
              <form onSubmit={handleAddTicker} className="toolbar">
                <input
                  className="input"
                  placeholder="Tambah teks pengumuman berjalan..."
                  value={tickerDraft}
                  onChange={(e) => setTickerDraft(e.target.value)}
                />
                <button className="btn btn-primary" type="submit" disabled={busy}>
                  Tambah Ticker
                </button>
              </form>
              <div className="item-list">
                {content.ticker.items.map((txt, idx) => (
                  <div className="item-row" key={`${txt}-${idx}`}>
                    <div className="item-row-body">{txt}</div>
                    <button
                      className="btn btn-danger btn-sm"
                      type="button"
                      onClick={() => handleDeleteTicker(idx)}
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-card">
              <h2 className="panel-title" style={{ marginBottom: "0.8rem" }}>
                Pengumuman Kampus
              </h2>
              <form onSubmit={handleAddAnnouncement}>
                <div className="form-grid">
                  <div className="field">
                    <label>Judul</label>
                    <input
                      className="input"
                      required
                      value={annDraft.title}
                      onChange={(e) => setAnnDraft((p) => ({ ...p, title: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Label Tag</label>
                    <input
                      className="input"
                      value={annDraft.tag}
                      onChange={(e) => setAnnDraft((p) => ({ ...p, tag: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Tanggal / Deadline</label>
                    <input
                      className="input"
                      value={annDraft.date}
                      onChange={(e) => setAnnDraft((p) => ({ ...p, date: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Link Tombol</label>
                    <input
                      className="input"
                      value={annDraft.href}
                      onChange={(e) => setAnnDraft((p) => ({ ...p, href: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="field">
                  <label>Deskripsi</label>
                  <textarea
                    className="textarea"
                    value={annDraft.desc}
                    onChange={(e) => setAnnDraft((p) => ({ ...p, desc: e.target.value }))}
                  />
                </div>
                <button className="btn btn-primary" type="submit" disabled={busy}>
                  Tambah Pengumuman
                </button>
              </form>

              <div className="item-list" style={{ marginTop: "1rem" }}>
                {content.announcements.map((ann, idx) => (
                  <div className="item-row" key={ann.id}>
                    <div className="item-row-body">
                      <div className="item-row-title">{ann.title}</div>
                      <div className="item-row-meta">
                        {ann.tag} • {ann.date}
                      </div>
                    </div>
                    <button
                      className="btn btn-danger btn-sm"
                      type="button"
                      onClick={() => handleDeleteAnnouncement(idx)}
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-card">
              <h2 className="panel-title" style={{ marginBottom: "0.8rem" }}>
                Kalender Agenda
              </h2>
              <form onSubmit={handleAddCalendar}>
                <div className="form-grid">
                  <div className="field">
                    <label>Bulan</label>
                    <input
                      className="input"
                      value={calDraft.month}
                      onChange={(e) => setCalDraft((p) => ({ ...p, month: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Tanggal (01–31)</label>
                    <input
                      className="input"
                      value={calDraft.day}
                      onChange={(e) => setCalDraft((p) => ({ ...p, day: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Singkatan Bulan</label>
                    <input
                      className="input"
                      value={calDraft.mon}
                      onChange={(e) => setCalDraft((p) => ({ ...p, mon: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Judul Agenda</label>
                    <input
                      className="input"
                      required
                      value={calDraft.title}
                      onChange={(e) => setCalDraft((p) => ({ ...p, title: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Lokasi</label>
                    <input
                      className="input"
                      value={calDraft.place}
                      onChange={(e) => setCalDraft((p) => ({ ...p, place: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Unit / Tag</label>
                    <input
                      className="input"
                      value={calDraft.tag}
                      onChange={(e) => setCalDraft((p) => ({ ...p, tag: e.target.value }))}
                    />
                  </div>
                </div>
                <button className="btn btn-primary" type="submit" disabled={busy}>
                  Tambah Agenda
                </button>
              </form>

              <div className="item-list" style={{ marginTop: "1rem" }}>
                {content.calendar.map((ev, idx) => (
                  <div className="item-row" key={`${ev.title}-${idx}`}>
                    <div className="item-row-body">
                      <div className="item-row-title">
                        {ev.day} {ev.mon} — {ev.title}
                      </div>
                      <div className="item-row-meta">
                        {ev.place} • {ev.tag}
                      </div>
                    </div>
                    <button
                      className="btn btn-danger btn-sm"
                      type="button"
                      onClick={() => handleDeleteCalendar(idx)}
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TAB 5: STRUKTUR 13 UNIT */}
        {activeTab === "struktur" && currentMinistry && (
          <section className="panel-card">
            <div className="panel-head">
              <div>
                <h1 className="panel-title">Edit Struktur 13 Unit Kabinet</h1>
                <p className="panel-subtitle">
                  Pilih unit BPI, Biro, atau Kementerian lalu simpan perubahan ke backend.
                </p>
              </div>
              <select
                className="select"
                value={selectedMinistryIdx}
                onChange={(e) => setSelectedMinistryIdx(Number(e.target.value))}
              >
                {content.ministries.map((m, idx) => (
                  <option key={m.id} value={idx}>
                    {idx + 1}. {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-grid">
              <div className="field">
                <label>Nama Lengkap Unit</label>
                <input
                  className="input"
                  value={currentMinistry.name}
                  onChange={(e) => updateMinistryField("name", e.target.value)}
                />
              </div>
              <div className="field">
                <label>Pimpinan</label>
                <input
                  className="input"
                  value={currentMinistry.lead}
                  onChange={(e) => updateMinistryField("lead", e.target.value)}
                />
              </div>
              <div className="field">
                <label>Instagram</label>
                <input
                  className="input"
                  value={currentMinistry.instagram}
                  onChange={(e) => updateMinistryField("instagram", e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label>Tagline</label>
              <textarea
                className="textarea"
                value={currentMinistry.tagline}
                onChange={(e) => updateMinistryField("tagline", e.target.value)}
              />
            </div>
            <div className="field">
              <label>Program Kerja (satu baris per program)</label>
              <textarea
                className="textarea"
                value={(currentMinistry.programs ?? []).join("\n")}
                onChange={(e) =>
                  updateMinistryField(
                    "programs",
                    e.target.value
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
              />
            </div>
            <button
              className="btn btn-primary"
              type="button"
              disabled={busy}
              onClick={() =>
                saveContentPatch({ ministries: content.ministries }, `Unit ${currentMinistry.short} disimpan.`)
              }
            >
              Simpan Perubahan Unit
            </button>
          </section>
        )}

        {/* TAB 6: LEMBAGA & UKM */}
        {activeTab === "lembaga" && (
          <section>
            <div className="panel-card">
              <div className="panel-head">
                <div>
                  <h1 className="panel-title">
                    {editingLembagaIdx !== null
                      ? `Edit Lembaga: ${content.lembaga[editingLembagaIdx]?.name ?? ""}`
                      : "Tambah Lembaga / UKM / Komunitas Baru"}
                  </h1>
                  <p className="panel-subtitle">
                    Perubahan otomatis tersinkronisasi ke halaman <strong>lembaga.html</strong> di
                    frontend.
                  </p>
                </div>
                {editingLembagaIdx !== null && (
                  <button
                    className="btn btn-outline btn-sm"
                    type="button"
                    onClick={resetLembagaForm}
                  >
                    Batal Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveLembaga}>
                <div className="form-grid">
                  <div className="field">
                    <label>Nama Lembaga / UKM</label>
                    <input
                      className="input"
                      required
                      placeholder="Contoh: Teater Cowboy"
                      value={lembagaDraft.name}
                      onChange={(e) => setLembagaDraft((p) => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Kode Singkat</label>
                    <input
                      className="input"
                      required
                      maxLength={10}
                      placeholder="Contoh: TC / KIM / DPM"
                      value={lembagaDraft.code}
                      onChange={(e) => setLembagaDraft((p) => ({ ...p, code: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Kategori</label>
                    <input
                      className="input"
                      list="lembaga-category-options"
                      required
                      placeholder="UKM / Komunitas / Legislatif"
                      value={lembagaDraft.category}
                      onChange={(e) => setLembagaDraft((p) => ({ ...p, category: e.target.value }))}
                    />
                    <datalist id="lembaga-category-options">
                      <option value="UKM" />
                      <option value="Komunitas" />
                      <option value="Legislatif" />
                      <option value="LSO" />
                    </datalist>
                  </div>
                  <div className="field">
                    <label>Ikon Tampilan (Material Symbol)</label>
                    <select
                      className="select"
                      value={lembagaDraft.icon ?? "groups"}
                      onChange={(e) => setLembagaDraft((p) => ({ ...p, icon: e.target.value }))}
                    >
                      <option value="groups">Komunitas / Umum (groups)</option>
                      <option value="gavel">Legislatif / DPM (gavel)</option>
                      <option value="science">Ilmiah / Riset (science)</option>
                      <option value="storefront">Wirausaha / Bisnis (storefront)</option>
                      <option value="music_note">Musik / Seni Suara (music_note)</option>
                      <option value="sports_soccer">Olahraga (sports_soccer)</option>
                      <option value="translate">Bahasa / Global (translate)</option>
                      <option value="newspaper">Pers / Jurnalistik (newspaper)</option>
                      <option value="theater_comedy">Teater / Panggung (theater_comedy)</option>
                      <option value="campaign">Suporter / Aksi (campaign)</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Bidang Fokus</label>
                    <input
                      className="input"
                      required
                      placeholder="Contoh: Seni Peran, Dramaturgi & Budaya Nusantara"
                      value={lembagaDraft.focus}
                      onChange={(e) => setLembagaDraft((p) => ({ ...p, focus: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label>Kontak Instagram</label>
                    <input
                      className="input"
                      required
                      placeholder="Contoh: @bemfastub"
                      value={lembagaDraft.contact}
                      onChange={(e) => setLembagaDraft((p) => ({ ...p, contact: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Jadwal / Rutinitas Kegiatan</label>
                  <input
                    className="input"
                    required
                    placeholder="Contoh: Latihan Rutin • Kamis Sore"
                    value={lembagaDraft.schedule}
                    onChange={(e) => setLembagaDraft((p) => ({ ...p, schedule: e.target.value }))}
                  />
                </div>

                <div className="field">
                  <label>Deskripsi Lembaga</label>
                  <textarea
                    className="textarea"
                    required
                    placeholder="Jelaskan profil singkat, kegiatan utama, dan peran lembaga..."
                    value={lembagaDraft.desc}
                    onChange={(e) => setLembagaDraft((p) => ({ ...p, desc: e.target.value }))}
                  />
                </div>

                <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                  <button className="btn btn-primary" type="submit" disabled={busy}>
                    {editingLembagaIdx !== null ? "Simpan Perubahan Lembaga" : "Tambah Lembaga"}
                  </button>
                  {editingLembagaIdx !== null && (
                    <button
                      className="btn btn-outline"
                      type="button"
                      onClick={resetLembagaForm}
                    >
                      Batal
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="panel-card">
              <div className="panel-head">
                <div>
                  <h2 className="panel-title">Daftar Lembaga Aktif ({content.lembaga.length})</h2>
                  <p className="panel-subtitle">
                    Atur urutan tampil di website dengan tombol naik/turun, atau edit &amp; hapus
                    kapan saja.
                  </p>
                </div>
              </div>

              <div className="toolbar">
                <input
                  className="input"
                  type="search"
                  placeholder="Cari nama, kode, bidang fokus, atau Instagram..."
                  value={lembagaQuery}
                  onChange={(e) => setLembagaQuery(e.target.value)}
                />
                <select
                  className="select"
                  value={lembagaFilter}
                  onChange={(e) => setLembagaFilter(e.target.value)}
                >
                  {lembagaCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "Semua" ? "Semua Kategori" : cat}
                    </option>
                  ))}
                </select>
              </div>

              {filteredLembaga.length === 0 ? (
                <div className="empty-state">Tidak ada lembaga yang sesuai filter.</div>
              ) : (
                <div className="item-list">
                  {filteredLembaga.map(({ item, idx }) => (
                    <div className="item-row" key={`${item.code}-${idx}`}>
                      <div className="item-row-body">
                        <div className="item-row-title">
                          {idx + 1}. {item.name} ({item.code})
                        </div>
                        <div className="item-row-meta">
                          <strong>{item.category}</strong> • {item.focus} • {item.contact}
                        </div>
                        <div className="item-row-meta" style={{ marginTop: "0.2rem" }}>
                          {item.schedule}
                        </div>
                      </div>
                      <div className="item-row-actions">
                        <button
                          className="btn btn-outline btn-sm"
                          type="button"
                          title="Geser ke atas"
                          disabled={busy || idx === 0}
                          onClick={() => handleMoveLembaga(idx, -1)}
                        >
                          ↑
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          type="button"
                          title="Geser ke bawah"
                          disabled={busy || idx === content.lembaga.length - 1}
                          onClick={() => handleMoveLembaga(idx, 1)}
                        >
                          ↓
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          type="button"
                          onClick={() => startEditLembaga(idx)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          type="button"
                          onClick={() => handleDeleteLembaga(idx)}
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* TAB 7: ELEMEN & BACKUP */}
        {activeTab === "elemen" && (
          <section className="panel-card">
            <div className="panel-head">
              <div>
                <h1 className="panel-title">Elemen Global Website &amp; Backup</h1>
                <p className="panel-subtitle">
                  Pengaturan identitas kabinet, link SPS Google Sheets, kontak resmi, serta ekspor
                  cadangan JSON.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <button
                  className="btn btn-gold btn-sm"
                  type="button"
                  onClick={() =>
                    downloadFile(
                      "backup-samasta-aksa-2027.json",
                      JSON.stringify({ content, tickets, applications }, null, 2),
                      "application/json"
                    )
                  }
                >
                  Unduh Backup JSON
                </button>
                <button className="btn btn-danger btn-sm" type="button" onClick={handleResetDefault}>
                  Reset Default
                </button>
              </div>
            </div>

            <div className="form-grid">
              <div className="field">
                <label>Nama Kabinet</label>
                <input
                  className="input"
                  value={content.meta.cabinetName}
                  onChange={(e) =>
                    setContent((p) => ({ ...p, meta: { ...p.meta, cabinetName: e.target.value } }))
                  }
                />
              </div>
              <div className="field">
                <label>Hashtag Resmi</label>
                <input
                  className="input"
                  value={content.meta.hashtag}
                  onChange={(e) =>
                    setContent((p) => ({ ...p, meta: { ...p.meta, hashtag: e.target.value } }))
                  }
                />
              </div>
              <div className="field">
                <label>Email Resmi</label>
                <input
                  className="input"
                  value={content.meta.email}
                  onChange={(e) =>
                    setContent((p) => ({ ...p, meta: { ...p.meta, email: e.target.value } }))
                  }
                />
              </div>
              <div className="field">
                <label>WhatsApp Resmi</label>
                <input
                  className="input"
                  value={content.meta.whatsapp}
                  onChange={(e) =>
                    setContent((p) => ({ ...p, meta: { ...p.meta, whatsapp: e.target.value } }))
                  }
                />
              </div>
              <div className="field">
                <label>Instagram</label>
                <input
                  className="input"
                  value={content.meta.instagram}
                  onChange={(e) =>
                    setContent((p) => ({ ...p, meta: { ...p.meta, instagram: e.target.value } }))
                  }
                />
              </div>
              <div className="field">
                <label>URL SPS Google Sheets (Media Partner)</label>
                <input
                  className="input"
                  value={content.spsUrl}
                  onChange={(e) => setContent((p) => ({ ...p, spsUrl: e.target.value }))}
                />
              </div>
            </div>

            <div className="field">
              <label>Judul Hero Beranda</label>
              <input
                className="input"
                value={content.meta.heroTitle}
                onChange={(e) =>
                  setContent((p) => ({ ...p, meta: { ...p.meta, heroTitle: e.target.value } }))
                }
              />
            </div>

            <div className="field">
              <label>Deskripsi Hero Beranda</label>
              <textarea
                className="textarea"
                value={content.meta.heroDesc}
                onChange={(e) =>
                  setContent((p) => ({ ...p, meta: { ...p.meta, heroDesc: e.target.value } }))
                }
              />
            </div>

            <div className="field">
              <label>Visi Kabinet</label>
              <textarea
                className="textarea"
                value={content.visionMission.vision}
                onChange={(e) =>
                  setContent((p) => ({
                    ...p,
                    visionMission: { ...p.visionMission, vision: e.target.value }
                  }))
                }
              />
            </div>

            <button
              className="btn btn-primary"
              type="button"
              disabled={busy}
              onClick={() =>
                saveContentPatch(
                  {
                    meta: content.meta,
                    spsUrl: content.spsUrl,
                    visionMission: content.visionMission
                  },
                  "Elemen website berhasil disimpan."
                )
              }
            >
              Simpan Pengaturan Website
            </button>
          </section>
        )}
        </main>
      </div>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
