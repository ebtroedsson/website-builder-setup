import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { PortalNav } from "@/components/PortalNav";

const TYPE_LABEL: Record<string, string> = {
  master_factoring_agreement: "Master Agreement",
  schedule: "Schedule",
  notice_of_assignment: "Notice of Assignment",
  rate_sheet: "Rate Sheet",
};

export default async function AgreementsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/portal/login");

  const [agreements, unreadCount] = await Promise.all([
    prisma.agreement.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
  ]);

  return (
    <>
      <PortalNav name={user.fullName} unreadCount={unreadCount} />
      <main className="container-xl py-10 max-w-3xl">
        <h1 className="font-display text-2xl font-bold text-navy">Agreements</h1>
        <p className="mt-1 text-muted">Download your signed facility documents and current rate sheet anytime.</p>

        <div className="mt-8 rounded-2xl bg-white border border-navy-100 overflow-hidden">
          {agreements.length === 0 ? (
            <p className="p-6 text-sm text-muted">No agreements on file yet — these appear once your facility is signed.</p>
          ) : (
            <ul className="divide-y divide-navy-50">
              {agreements.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-4 px-6 py-4">
                  <div className="min-w-0">
                    <p className="font-medium text-navy">{a.title}</p>
                    <p className="text-xs text-muted mt-0.5">
                      {TYPE_LABEL[a.type] ?? a.type} &middot;{" "}
                      {a.signedAt ? `Signed ${new Date(a.signedAt).toLocaleDateString()}` : "Awaiting signature"}
                    </p>
                  </div>
                  <a
                    href={`/api/agreements/${a.id}`}
                    className="shrink-0 text-sm font-semibold text-teal-600 hover:underline"
                  >
                    Download
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </>
  );
}
