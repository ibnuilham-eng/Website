"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const resp = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const payload = (await resp.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!resp.ok || !payload.ok) {
        setError(payload.message ?? "Login gagal. Periksa kembali kredensial Anda.");
        setLoading(false);
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server autentikasi.");
      setLoading(false);
    }
  }

  return (
    <div className="login-shell">
      <main className="login-stack">
        <section aria-label="BEM Admin Portal Sign In" className="login-card">
          <header className="login-header">
            <div className="login-emblem">
              <img
                src="/logo-samasta-aksa.png"
                alt="Logo BEM FAST UB 2027 Kabinet Samasta Aksa"
              />
            </div>
            <span className="login-badge">Kabinet Samasta Aksa • 2027</span>
            <h1 className="login-title">BEM Admin Portal</h1>
            <p className="login-desc">
              Masuk untuk mengelola konten portal, tiket layanan mahasiswa, dan rekap Open
              Recruitment.
            </p>
          </header>

          {error && (
            <div className="alert alert-error" role="alert" style={{ marginBottom: 0 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-field">
              <label htmlFor="username">Username</label>
              <div className="input-icon-wrap">
                <span className="material-symbols-outlined input-icon-left" aria-hidden="true">
                  person
                </span>
                <input
                  id="username"
                  name="username"
                  className="input input-with-icon"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username admin"
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>
              <div className="input-icon-wrap">
                <span className="material-symbols-outlined input-icon-left" aria-hidden="true">
                  lock
                </span>
                <input
                  id="password"
                  name="password"
                  className="input input-with-icon input-with-toggle"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password admin"
                />
                <button
                  type="button"
                  className="input-toggle-btn"
                  aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            <button className="btn btn-primary login-submit" type="submit" disabled={loading}>
              <span>{loading ? "Memverifikasi..." : "Sign In"}</span>
              {!loading && (
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "18px" }}
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              )}
            </button>
          </form>

          <div className="login-security-note">
            <span className="material-symbols-outlined" aria-hidden="true">
              verified_user
            </span>
            <span>
              Sesi dilindungi cookie <code>HttpOnly</code> bertanda tangan HMAC-SHA256 &amp;
              pembatasan laju percobaan login.
            </span>
          </div>
        </section>

        <footer className="login-footer">
          BEM FAST Universitas Brawijaya 2027 • Portal Terisolasi
        </footer>
      </main>
    </div>
  );
}
