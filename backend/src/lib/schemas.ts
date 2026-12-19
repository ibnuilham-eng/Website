import { z } from "zod";

const safeUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const u = new URL(val);
        return u.protocol === "https:" || u.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "URL harus menggunakan http:// atau https://" }
  );

export const LoginSchema = z.object({
  username: z.string().trim().min(1, "Username wajib diisi").max(64),
  password: z.string().min(1, "Password wajib diisi").max(128)
});

export const TicketStatusSchema = z.enum(["Diterima", "Diproses", "Selesai", "Ditolak"]);

export const CreateTicketSchema = z.object({
  jenis: z.string().trim().min(2, "Jenis layanan wajib dipilih").max(120),
  nama: z.string().trim().min(2, "Nama wajib diisi").max(120),
  nim: z.string().trim().max(80).optional().default("-"),
  kontak: z.string().trim().min(4, "Kontak wajib diisi").max(120),
  tanggalAcara: z.string().trim().max(80).optional().default("-"),
  subjek: z.string().trim().min(3, "Subjek / perihal wajib diisi").max(200),
  pesan: z.string().trim().min(5, "Detail pesan wajib diisi").max(4000)
});

export const UpdateTicketSchema = z.object({
  ticketId: z.string().trim().min(3).max(40),
  status: TicketStatusSchema
});

export const CreateApplicationSchema = z.object({
  nama: z.string().trim().min(2, "Nama wajib diisi").max(120),
  nim: z.string().trim().min(5, "NIM wajib diisi").max(32),
  prodi: z.string().trim().min(2, "Program studi wajib diisi").max(120),
  angkatan: z.string().trim().min(2, "Angkatan wajib diisi").max(16),
  pilihan1: z.string().trim().min(2, "Pilihan 1 wajib dipilih").max(120),
  pilihan2: z.string().trim().max(120).optional().default("-"),
  kontak: z.string().trim().min(5, "Kontak wajib diisi").max(120),
  driveUrl: safeUrlSchema.refine((v) => v.length > 0, "Tautan Google Drive / Portofolio wajib diisi"),
  motivasi: z.string().trim().min(10, "Motivasi minimal 10 karakter").max(3000)
});

export const UpdateContentSchema = z.object({
  meta: z.record(z.unknown()).optional(),
  ticker: z.record(z.unknown()).optional(),
  stats: z.array(z.object({ value: z.string().max(40), label: z.string().max(120) })).optional(),
  heroOrbit: z.record(z.unknown()).optional(),
  leadership: z.record(z.unknown()).optional(),
  visionMission: z.record(z.unknown()).optional(),
  ministries: z.array(z.record(z.unknown())).optional(),
  lembaga: z.array(z.record(z.unknown())).optional(),
  spsUrl: safeUrlSchema.optional(),
  news: z.array(z.record(z.unknown())).optional(),
  announcements: z.array(z.record(z.unknown())).optional(),
  calendar: z.array(z.record(z.unknown())).optional(),
  wallOfStar: z.array(z.record(z.unknown())).optional()
});
