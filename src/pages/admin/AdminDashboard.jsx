import { CalendarDays, ShieldCheck, Users, PawPrint } from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout.jsx";
import { adminUsers } from "../../data/mock.js";
import { Badge, SectionHeader, StatCard } from "../../components/ui.jsx";

const links = [
  { to: "/admin", label: "Overview", icon: ShieldCheck, end: true },
  { to: "/admin/users", label: "Pet Parents", icon: Users },
  { to: "/admin/pets", label: "Pets", icon: PawPrint },
  { to: "/admin/consultations", label: "Consultations", icon: CalendarDays },
];

export const AdminLayout = () => (
  <DashboardLayout
    links={links}
    searchPlaceholder="Search pet parents, pets, consultations..."
  />
);

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <div>
        <p className="text-sm font-medium text-slate-500">DIGITAL PET CLINIC</p>
        <h1 className="mt-1 text-3xl font-extrabold">Admin Overview</h1>
        <p className="mt-2 text-slate-500">
          Manage pet parents, pets and consultations.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard icon={Users} value="1,240" label="Pet Parents" />
        <StatCard icon={PawPrint} value="2,015" label="Registered Pets" />
        <StatCard icon={CalendarDays} value="318" label="Consultations" />
      </div>
      <div className="card p-5">
        <SectionHeader title="Recent Pet Parent Accounts" />
        <ul className="divide-y">
          {adminUsers.map((u) => (
            <li
              key={u.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div>
                <p className="font-semibold">{u.name}</p>
                <p className="text-sm text-slate-500">{u.role}</p>
              </div>
              <Badge tone={u.status === "Active" ? "green" : "amber"}>
                {u.status}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
