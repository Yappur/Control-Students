import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { createClient } from "@/lib/supabase/server";

type Props = {
  children: React.ReactNode;
};

export default async function DashboardLayout({ children }: Props) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardSidebar />
      <main className="mx-auto w-full max-w-6xl px-6 py-8 md:ml-64 md:px-8">
        {children}
      </main>
    </div>
  );
}
