import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { PortalNav } from "@/components/PortalNav";
import { NotificationsClient } from "./NotificationsClient";

export default async function NotificationsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/portal/login");

  const notifications = await prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      <PortalNav name={user.fullName} unreadCount={unreadCount} />
      <main className="container-xl py-10 max-w-3xl">
        <h1 className="font-display text-2xl font-bold text-navy">Notifications</h1>
        <p className="mt-1 text-muted">Funding events, document requests, and messages land here.</p>
        <div className="mt-8">
          <NotificationsClient
            notifications={notifications.map((n) => ({ ...n, createdAt: n.createdAt.toISOString() }))}
            hasUnread={unreadCount > 0}
          />
        </div>
      </main>
    </>
  );
}
