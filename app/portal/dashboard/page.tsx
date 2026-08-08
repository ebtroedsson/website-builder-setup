import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { PortalNav } from "@/components/PortalNav";
import { TIER_LABELS, TIER_DESCRIPTIONS, type QualificationTier } from "@/lib/qualify";

const STATUS_STYLES: Record<string, string> = {
  strong: "bg-teal-50 text-teal-700",
  likely: "bg-teal-50 text-teal-700",
  manual_review: "bg-amber-50 text-amber-700",
  not_qualified: "bg-navy-50 text-navy-700",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/portal/login");

  const [applications, documentCount] = await Promise.all([
    prisma.application.findMany({
      where: { OR: [{ userId: user.id }, { email: user.email }] },
      orderBy: { createdAt: "desc" },
    }),
    prisma.document.count({ where: { userId: user.id } }),
  ]);

  const latest = applications[0];

  return (
    <>
      <PortalNav name={user.fullName} />
      <main className="container-xl py-10">
        <h1 className="font-display text-2xl font-bold text-navy">Welcome back, {user.fullName.split(" ")[0]}</h1>
        <p className="mt-1 text-muted">Here&apos;s where things stand with your factoring application.</p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-2xl bg-white border border-navy-100 p-7">
            {latest ? (
              <>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted">Application status</p>
                    <h2 className="mt-1 font-display text-xl font-bold text-navy">
                      {TIER_LABELS[latest.qualificationTier as QualificationTier] ?? latest.qualificationTier}
                    </h2>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      STATUS_STYLES[latest.qualificationTier] ?? "bg-navy-50 text-navy-700"
                    }`}
                  >
                    {latest.status}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {TIER_DESCRIPTIONS[latest.qualificationTier as QualificationTier]}
                </p>

                <dl className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-muted">Business</dt>
                    <dd className="font-medium text-navy">{latest.businessName}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Requested amount</dt>
                    <dd className="font-medium text-navy">${latest.amountToFactor.toLocaleString()}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Industry</dt>
                    <dd className="font-medium text-navy">{latest.industry}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Payment terms</dt>
                    <dd className="font-medium text-navy">{latest.paymentTerms}</dd>
                  </div>
                </dl>

                <p className="mt-6 text-xs text-muted">
                  Submitted {new Date(latest.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
                </p>
              </>
            ) : (
              <div className="text-center py-8">
                <p className="font-display text-lg font-bold text-navy">No application yet</p>
                <p className="mt-2 text-sm text-muted">Submit an application to get a funding decision.</p>
                <Link
                  href="/#apply"
                  className="mt-4 inline-flex items-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-600 transition-colors"
                >
                  Apply Now
                </Link>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-navy-900 text-white p-7">
            <p className="text-xs font-medium uppercase tracking-wide text-navy-300">Documents</p>
            <p className="mt-2 font-display text-3xl font-bold">{documentCount}</p>
            <p className="mt-1 text-sm text-navy-200">files uploaded securely</p>
            <Link
              href="/portal/documents"
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-teal-400 transition-colors"
            >
              Manage Documents
            </Link>
          </div>
        </div>

        {applications.length > 1 && (
          <div className="mt-8 rounded-2xl bg-white border border-navy-100 p-7">
            <h3 className="font-display font-bold text-navy mb-4">Application history</h3>
            <div className="divide-y divide-navy-50">
              {applications.map((app) => (
                <div key={app.id} className="py-3 flex items-center justify-between text-sm">
                  <span className="text-navy-700">{new Date(app.createdAt).toLocaleDateString()}</span>
                  <span className="text-muted">${app.amountToFactor.toLocaleString()}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      STATUS_STYLES[app.qualificationTier] ?? "bg-navy-50 text-navy-700"
                    }`}
                  >
                    {TIER_LABELS[app.qualificationTier as QualificationTier] ?? app.qualificationTier}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
