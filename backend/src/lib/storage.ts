import "server-only";
import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { DEFAULT_PORTAL_CONTENT } from "./default-content";
import type { OprecApplication, PortalContent, ServiceTicket, TicketStatus } from "./types";

/**
 * Storage Adapter Interface.
 * Saat ini menggunakan LocalJsonStorageAdapter (backend/data/*.json) untuk uji lokal.
 * Saat siap produksi di Vercel (filesystem read-only/ephemeral), cukup ganti
 * implementasi di bawah ini dengan Supabase / PostgreSQL / Turso adapter.
 */
export interface StorageAdapter {
  getContent(): Promise<PortalContent>;
  saveContent(partial: Partial<PortalContent>): Promise<PortalContent>;
  resetContent(): Promise<PortalContent>;

  listTickets(): Promise<ServiceTicket[]>;
  createTicket(input: Omit<ServiceTicket, "ticketId" | "status" | "createdAt">): Promise<ServiceTicket>;
  updateTicketStatus(ticketId: string, status: TicketStatus): Promise<ServiceTicket | null>;
  deleteTicket(ticketId: string): Promise<boolean>;

  listApplications(): Promise<OprecApplication[]>;
  createApplication(input: Omit<OprecApplication, "regId" | "createdAt">): Promise<OprecApplication>;
  deleteApplication(regId: string): Promise<boolean>;
}

const DATA_DIR = path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const TICKETS_FILE = path.join(DATA_DIR, "tickets.json");
const APPS_FILE = path.join(DATA_DIR, "applications.json");

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function mergeObjects(base: Record<string, unknown>, override: Record<string, unknown>): Record<string, unknown> {
  const result = deepClone(base);
  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) continue;
    const baseVal = base[key];
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      baseVal &&
      typeof baseVal === "object" &&
      !Array.isArray(baseVal)
    ) {
      result[key] = mergeObjects(baseVal as Record<string, unknown>, value as Record<string, unknown>);
    } else {
      result[key] = deepClone(value);
    }
  }
  return result;
}

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  await ensureDir();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    await writeJsonFile(filePath, fallback);
    return deepClone(fallback);
  }
}

async function writeJsonFile<T>(filePath: string, data: T): Promise<void> {
  await ensureDir();
  const tmpPath = `${filePath}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmpPath, filePath);
}

class LocalJsonStorageAdapter implements StorageAdapter {
  async getContent(): Promise<PortalContent> {
    const stored = await readJsonFile<Partial<PortalContent>>(CONTENT_FILE, DEFAULT_PORTAL_CONTENT);
    return mergeObjects(
      DEFAULT_PORTAL_CONTENT as unknown as Record<string, unknown>,
      stored as unknown as Record<string, unknown>
    ) as unknown as PortalContent;
  }

  async saveContent(partial: Partial<PortalContent>): Promise<PortalContent> {
    const current = await this.getContent();
    const merged = mergeObjects(
      current as unknown as Record<string, unknown>,
      partial as unknown as Record<string, unknown>
    ) as unknown as PortalContent;
    await writeJsonFile(CONTENT_FILE, merged);
    return merged;
  }

  async resetContent(): Promise<PortalContent> {
    const fresh = deepClone(DEFAULT_PORTAL_CONTENT);
    await writeJsonFile(CONTENT_FILE, fresh);
    return fresh;
  }

  async listTickets(): Promise<ServiceTicket[]> {
    return readJsonFile<ServiceTicket[]>(TICKETS_FILE, []);
  }

  async createTicket(input: Omit<ServiceTicket, "ticketId" | "status" | "createdAt">): Promise<ServiceTicket> {
    const list = await this.listTickets();
    const ticketId = `FAST-${crypto.randomInt(1000, 9999)}`;
    const ticket: ServiceTicket = {
      ...input,
      ticketId,
      status: "Diterima",
      createdAt: new Date().toISOString()
    };
    list.unshift(ticket);
    await writeJsonFile(TICKETS_FILE, list);
    return ticket;
  }

  async updateTicketStatus(ticketId: string, status: TicketStatus): Promise<ServiceTicket | null> {
    const list = await this.listTickets();
    const idx = list.findIndex((t) => t.ticketId === ticketId);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], status };
    await writeJsonFile(TICKETS_FILE, list);
    return list[idx];
  }

  async deleteTicket(ticketId: string): Promise<boolean> {
    const list = await this.listTickets();
    const next = list.filter((t) => t.ticketId !== ticketId);
    if (next.length === list.length) return false;
    await writeJsonFile(TICKETS_FILE, next);
    return true;
  }

  async listApplications(): Promise<OprecApplication[]> {
    return readJsonFile<OprecApplication[]>(APPS_FILE, []);
  }

  async createApplication(input: Omit<OprecApplication, "regId" | "createdAt">): Promise<OprecApplication> {
    const list = await this.listApplications();
    const regId = `OPREC-${crypto.randomInt(10000, 99999)}`;
    const record: OprecApplication = {
      ...input,
      regId,
      createdAt: new Date().toISOString()
    };
    list.unshift(record);
    await writeJsonFile(APPS_FILE, list);
    return record;
  }

  async deleteApplication(regId: string): Promise<boolean> {
    const list = await this.listApplications();
    const next = list.filter((a) => a.regId !== regId);
    if (next.length === list.length) return false;
    await writeJsonFile(APPS_FILE, next);
    return true;
  }
}

export const storage: StorageAdapter = new LocalJsonStorageAdapter();
