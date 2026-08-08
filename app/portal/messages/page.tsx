import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { PortalNav } from "@/components/PortalNav";
import { MessagesClient } from "./MessagesClient";

export default async function MessagesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/portal/login");

  const [messages, unreadCount] = await Promise.all([
    prisma.message.findMany({ where: { userId: user.id }, orderBy: { createdAt: "asc" } }),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
  ]);

  return (
    <>
      <PortalNav name={user.fullName} unreadCount={unreadCount} />
      <main className="container-xl py-10 max-w-2xl">
        <h1 className="font-display text-2xl font-bold text-navy">Secure Messages</h1>
        <p className="mt-1 text-muted">Message your funding specialist directly — no email required.</p>
        <div className="mt-8">
          <MessagesClient initialMessages={messages.map((m) => ({ ...m, createdAt: m.createdAt.toISOString() }))} />
        </div>
      </main>
    </>
  );
}
