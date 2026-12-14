import { connection } from "next/server";
import AdminDashboard from "@/components/admin/AdminDashboard";
import AdminLogin from "@/components/admin/AdminLogin";
import { adminIsConfigured, isAdmin } from "@/lib/admin-auth";
import { getPortfolio } from "@/lib/portfolio-store";

export const instant = false;

export default async function AdminPage() {
  await connection();
  if (!(await isAdmin())) return <AdminLogin configured={adminIsConfigured()} />;
  return <AdminDashboard initialData={await getPortfolio()} />;
}
