import { CalendarDays, ClipboardList, Stethoscope, Users } from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { vetAppointments } from "../../data/mock.js";
import { Badge, SectionHeader, StatCard } from "../../components/ui.jsx";

const links = [
  { to: "/vet", label: "Dashboard", icon: Stethoscope, end: true },
  { to: "/vet/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/vet/patients", label: "Patients", icon: Users },
  { to: "/vet/prescriptions", label: "Prescriptions", icon: ClipboardList },
];

export const VetLayout = () => <DashboardLayout links={links} searchPlaceholder="Search patients or appointments..." />;

export default function VetDashboard() {
  const { user } = useAuth();
  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <div><p className="text-slate-500">Welcome back,</p><h1 className="text-3xl font-extrabold">{user.name}</h1></div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={CalendarDays} value="3" label="Today's appointments" />
        <StatCard icon={Users} value="48" label="Patients" />
        <StatCard icon={ClipboardList} value="12" label="Prescriptions this month" />
      </div>
      <div className="card p-5">
        <SectionHeader title="Today's Schedule" />
        <ul className="divide-y">
          {vetAppointments.map((a) => (
            <li key={a.id} className="flex items-center justify-between py-3">
              <div><p className="font-semibold">{a.pet}</p><p className="text-sm text-slate-500">Owner: {a.owner}</p></div>
              <div className="flex items-center gap-3"><Badge tone="blue">{a.type}</Badge><span className="text-sm font-medium">{a.time}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
