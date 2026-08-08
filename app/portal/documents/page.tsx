import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { PortalNav } from "@/components/PortalNav";
import { DocumentsClient } from "./DocumentsClient";

export default async function DocumentsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/portal/login");

  return (
    <>
      <PortalNav name={user.fullName} />
      <main className="container-xl py-10">
        <h1 className="font-display text-2xl font-bold text-navy">Documents</h1>
        <p className="mt-1 text-muted max-w-xl">
          Upload the documents your funding specialist needs. Files are stored securely and only visible to you and
          our underwriting team.
        </p>

        <div className="mt-8">
          <DocumentsClient />
        </div>
      </main>
    </>
  );
}
