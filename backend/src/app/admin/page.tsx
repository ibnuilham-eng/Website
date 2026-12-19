import { verifyAdminSession } from "@/lib/dal";
import { storage } from "@/lib/storage";
import AdminDashboardClient from "./AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // Defense-in-depth DAL check (never rely solely on middleware.ts)
  const session = await verifyAdminSession();

  // Parallel server fetch (avoid waterfalls)
  const [content, tickets, applications] = await Promise.all([
    storage.getContent(),
    storage.listTickets(),
    storage.listApplications()
  ]);

  return (
    <AdminDashboardClient
      adminUsername={session.username}
      initialContent={content}
      initialTickets={tickets}
      initialApplications={applications}
    />
  );
}
