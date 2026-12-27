import { redirect } from "next/navigation";
import { isAuthed } from "@/lib/auth";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default function AdminPage() {
  if (!isAuthed()) {
    redirect("/admin/login");
  }
  return <AdminDashboard />;
}
