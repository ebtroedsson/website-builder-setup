import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { PortalNav } from "@/components/PortalNav";
import { ProfileForm } from "./ProfileForm";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/portal/login");

  const unreadCount = await prisma.notification.count({ where: { userId: user.id, read: false } });

  return (
    <>
      <PortalNav name={user.fullName} unreadCount={unreadCount} />
      <main className="container-xl py-10">
        <h1 className="font-display text-2xl font-bold text-navy">Profile</h1>
        <p className="mt-1 text-muted">Keep your contact details current so nothing slows down funding.</p>
        <div className="mt-8">
          <ProfileForm
            initialFullName={user.fullName}
            initialBusinessName={user.businessName ?? ""}
            initialPhone={user.phone ?? ""}
            email={user.email}
          />
        </div>
      </main>
    </>
  );
}
