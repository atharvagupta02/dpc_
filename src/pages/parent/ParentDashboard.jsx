import { CalendarDays, ChevronRight, Download, FileText, MessageSquare, Phone, Pill, PawPrint, Plus, Video } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { pets, prescriptions, upcoming } from "../../data/mock.js";
import { Badge, SectionHeader, StatCard } from "../../components/ui.jsx";

const quick = [
  { label: "Video Consultation", icon: Video },
  { label: "Audio Consultation", icon: Phone },
  { label: "Text Consultation", icon: MessageSquare },
  { label: "Digital Prescription", icon: Pill },
  { label: "View Medical Records", icon: FileText },
];

export default function ParentDashboard() {
  const { user } = useAuth();
  const first = user.name.split(" ")[0];

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      {/* Welcome */}
      <section className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="lg:max-w-[60%]">
          <p className="text-slate-500">Welcome back,</p>
          <h1 className="text-4xl font-extrabold">Hi {first} 👋</h1>
          <p className="mt-2 max-w-md text-slate-600">Manage your pets, book consultations, and keep track of their health in one place.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <StatCard icon={PawPrint} value="2" label="Pets" />
            <StatCard icon={CalendarDays} value="4" label="Consultations" />
            <StatCard icon={Pill} value="3" label="Prescriptions" />
          </div>
        </div>
        <div className="hidden h-52 w-80 shrink-0 items-end justify-center self-end rounded-t-full bg-gradient-to-b from-sky-200 to-sky-50 text-8xl lg:flex">🐶🐱</div>
      </section>

      {/* My pets + book */}
      <section className="grid gap-6 lg:grid-cols-5">
        <div className="card p-5 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">My Pets</h2>
            <button className="flex items-center gap-1 text-sm font-medium text-brand"><Plus size={15} /> Add New Pet</button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {pets.map((p) => (
              <div key={p.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-amber-50 text-4xl">{p.emoji}</div>
                <div className="flex-1">
                  <p className="font-bold">{p.name}</p>
                  <p className="mb-1 text-sm text-slate-500">{p.type} • {p.age}</p>
                  <Badge tone={p.status === "Healthy" ? "green" : "amber"}>{p.status}</Badge>
                </div>
                <ChevronRight size={18} className="text-slate-400" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b6fb0] to-[#054a7c] p-6 text-white lg:col-span-2">
          <div className="flex h-full items-center gap-4">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/20 sm:flex"><Video /></div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">Book a Consultation</h2>
              <p className="mt-1 text-sm text-sky-100">Consult with experienced veterinarians online from the comfort of your home.</p>
            </div>
            <button className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand">Book Now →</button>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <h2 className="mb-3 text-lg font-bold">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {quick.map(({ label, icon: Icon }) => (
            <button key={label} className="card flex flex-col items-center gap-2 px-3 py-5 text-sm font-medium transition hover:border-brand hover:shadow-md">
              <Icon className="text-brand" size={26} />{label}
            </button>
          ))}
        </div>
      </section>

      {/* Upcoming + prescriptions */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <SectionHeader title="Upcoming Consultation" action="View All" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-3xl">👨‍⚕️</div>
            <div className="flex-1">
              <p className="font-bold">{upcoming.doctor}</p>
              <p className="text-sm text-slate-500">{upcoming.role}</p>
              <p className="mt-2 flex flex-wrap gap-x-5 text-sm text-slate-600"><span>📅 {upcoming.date}</span><span>🕓 {upcoming.time}</span></p>
            </div>
            <div className="flex gap-2 sm:flex-col">
              <button className="flex items-center justify-center gap-1 rounded-lg bg-sky-100 px-4 py-2 text-sm font-medium text-brand"><Video size={15} /> Video Call</button>
              <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-brand">Reschedule</button>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <SectionHeader title="Recent Prescriptions" action="View All" />
          <ul className="divide-y">
            {prescriptions.map((r) => (
              <li key={r.id} className="flex items-center gap-3 py-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-50 text-brand"><FileText size={20} /></div>
                <div className="flex-1"><p className="text-sm font-semibold">{r.title}</p><p className="text-xs text-slate-500">{r.doctor} • {r.date}</p></div>
                <button className="text-brand" title="Download"><Download size={19} /></button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
