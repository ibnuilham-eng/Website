const crypto = require("crypto");

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD;

  if (!expectedUser || !expectedPass) {
    return res.status(503).json({
      ok: false,
      error: "ADMIN_USERNAME dan ADMIN_PASSWORD belum diatur di Environment Variables Vercel."
    });
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Format request tidak valid." });
    }
  }

  const username = String(body.username || "").trim();
  const password = String(body.password || "");

  if (safeEqual(username, expectedUser) && safeEqual(password, expectedPass)) {
    return res.status(200).json({ ok: true, username: expectedUser });
  }

  return res.status(401).json({ ok: false, error: "Username atau password salah." });
};
