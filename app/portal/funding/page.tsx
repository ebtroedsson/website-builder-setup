import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { PortalNav } from "@/components/PortalNav";

function currency(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
}

const STATUS_LABEL: Record<string, string> = {
  funded: "Advanced — reserve pending",
  reserve_released: "Fully settled",
  disputed: "Under review",
};

const STATUS_STYLE: Record<string, string> = {
  funded: "bg-amber-50 text-amber-700",
  reserve_released: "bg-teal-50 text-teal-700",
  disputed: "bg-red-50 text-red-700",
};

export default async function FundingPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/portal/login");

  const [activity, unreadCount] = await Promise.all([
    prisma.fundingActivity.findMany({ where: { userId: user.id }, orderBy: { fundedAt: "desc" } }),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
  ]);

  const totals = activity.reduce(
    (acc, a) => {
      acc.invoiced += a.invoiceAmount;
      acc.advanced += a.advanceAmount;
      acc.fees += a.feeAmount;
      acc.reserveOutstanding += a.reserveReleased ? 0 : a.reserveAmount;
      return acc;
    },
    { invoiced: 0, advanced: 0, fees: 0, reserveOutstanding: 0 }
  );

  return (
    <>
      <PortalNav name={user.fullName} unreadCount={unreadCount} />
      <main className="container-xl py-10">
        <h1 className="font-display text-2xl font-bold text-navy">Funding Activity</h1>
        <p className="mt-1 text-muted">Every invoice purchased, your advance history, and outstanding reserve balances.</p>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <SummaryCard label="Total invoices purchased" value={currency(totals.invoiced)} />
          <SummaryCard label="Total advanced to you" value={currency(totals.advanced)} accent />
          <SummaryCard label="Reserve balance outstanding" value={currency(totals.reserveOutstanding)} />
          <SummaryCard label="Total fees paid" value={currency(totals.fees)} />
        </div>

        <div className="mt-8 rounded-2xl bg-white border border-navy-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-navy-100">
            <h2 className="font-display font-bold text-navy">Invoices purchased</h2>
          </div>
          {activity.length === 0 ? (
            <p className="p-6 text-sm text-muted">
              No funded invoices yet. Once your facility is active, every advance will show up here.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[720px]">
                <thead>
                  <tr className="border-b border-navy-100 text-left text-xs uppercase tracking-wide text-muted">
                    <th className="p-4">Invoice</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Advance</th>
                    <th className="p-4">Reserve</th>
                    <th className="p-4">Fee</th>
                    <th className="p-4">Funded</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {activity.map((a) => (
                    <tr key={a.id} className="border-b border-navy-50 last:border-0">
                      <td className="p-4 font-medium text-navy">{a.invoiceNumber}</td>
                      <td className="p-4 text-navy-700">{a.customerName}</td>
                      <td className="p-4 text-navy-700">{currency(a.invoiceAmount)}</td>
                      <td className="p-4 text-navy-700">
                        {currency(a.advanceAmount)} <span className="text-xs text-muted">({a.advanceRate}%)</span>
                      </td>
                      <td className="p-4 text-navy-700">{currency(a.reserveAmount)}</td>
                      <td className="p-4 text-navy-700">{currency(a.feeAmount)}</td>
                      <td className="p-4 text-muted">{new Date(a.fundedAt).toLocaleDateString()}</td>
                      <td className="p-4">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[a.status] ?? "bg-navy-50 text-navy-700"}`}>
                          {STATUS_LABEL[a.status] ?? a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

function SummaryCard({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl p-6 ${accent ? "bg-navy-900 text-white" : "bg-white border border-navy-100 text-navy"}`}>
      <p className={`text-xs font-medium uppercase tracking-wide ${accent ? "text-navy-300" : "text-muted"}`}>{label}</p>
      <p className="mt-2 font-display text-2xl font-bold">{value}</p>
    </div>
  );
}
