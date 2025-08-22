import Header from "@/components/Header";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import TaskBoard from "@/components/TaskBoard";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/auth/login");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "#ffffff",
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.35) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        /> 
        <div className="mb-8 relative z-10">
          <h1 className="text-2xl font-bold text-slate-900 mb-1">
            Welcome back, {session.user?.name?.split(" ")[0] || "User"}
          </h1>
          <p className="text-slate-600 text-sm">
            Manage your tasks and stay productive
          </p>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border-0 p-6">
          <TaskBoard />
        </div>
      </main>
    </div>
  );
}
