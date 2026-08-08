"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Notification = {
  id: string;
  title: string;
  body: string;
  type: string;
  read: boolean;
  createdAt: string;
};

const TYPE_ICON: Record<string, string> = { funding: "💰", document: "📄", message: "💬", info: "🔔" };

export function NotificationsClient({ notifications, hasUnread }: { notifications: Notification[]; hasUnread: boolean }) {
  const router = useRouter();
  const [marking, setMarking] = useState(false);

  async function markAllRead() {
    setMarking(true);
    await fetch("/api/notifications", { method: "PATCH" });
    router.refresh();
    setMarking(false);
  }

  return (
    <div className="rounded-2xl bg-white border border-navy-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-navy-100 flex items-center justify-between">
        <h2 className="font-display font-bold text-navy">All notifications</h2>
        {hasUnread && (
          <button onClick={markAllRead} disabled={marking} className="text-sm font-medium text-teal-600 hover:underline disabled:opacity-60">
            {marking ? "Marking…" : "Mark all as read"}
          </button>
        )}
      </div>
      {notifications.length === 0 ? (
        <p className="p-6 text-sm text-muted">You&apos;re all caught up.</p>
      ) : (
        <ul className="divide-y divide-navy-50">
          {notifications.map((n) => (
            <li key={n.id} className={`flex items-start gap-4 px-6 py-4 ${!n.read ? "bg-teal-50/40" : ""}`}>
              <span className="text-xl" aria-hidden="true">
                {TYPE_ICON[n.type] ?? "🔔"}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-navy">{n.title}</p>
                <p className="mt-0.5 text-sm text-muted">{n.body}</p>
                <p className="mt-1 text-xs text-muted">{new Date(n.createdAt).toLocaleString()}</p>
              </div>
              {!n.read && <span className="mt-1 h-2 w-2 rounded-full bg-teal-500 shrink-0" aria-label="Unread" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
