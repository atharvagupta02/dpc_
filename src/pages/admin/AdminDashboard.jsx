import { CalendarDays, Settings, ShieldCheck, Stethoscope, Users, PawPrint } from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout.jsx";
import { adminUsers } from "../../data/mock.js";
import { Badge, SectionHeader, StatCard } from "../../components/ui.jsx";

const links = [
  { to: "/admin", label: "Overview", icon: ShieldCheck, end: true },
  { to: "/admin/users", label: "Pet Parents", icon: Users },
  { to: "/admin/doctors", label: "Veterinarians", icon: Stethoscope },
  { to: "/admin/consultations", label: "Consultations", icon: CalendarDays },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export const AdminLayout = () => <DashboardLayout links={links} searchPlaceholder="Search users, doctors, consultations..." />;

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <h1 className="text-3xl font-extrabold">Admin Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} value="1,240" label="Pet Parents" />
        <StatCard icon={Stethoscope} value="36" label="Veterinarians" />
        <StatCard icon={PawPrint} value="2,015" label="Pets" />
        <StatCard icon={CalendarDays} value="318" label="Consultations" />
      </div>
      <div className="card p-5">
        <SectionHeader title="Recent Users" />
        <ul className="divide-y">
          {adminUsers.map((u) => (
            <li key={u.id} className="flex items-center justify-between py-3">
              <div><p className="font-semibold">{u.name}</p><p className="text-sm text-slate-500">{u.role}</p></div>
              <Badge tone={u.status === "Active" ? "green" : "amber"}>{u.status}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
