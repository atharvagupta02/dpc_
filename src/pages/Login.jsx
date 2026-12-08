import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { PawPrint, ShieldCheck, Stethoscope } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { ROLE_HOME, DEMO_USERS } from "../data/mock.js";

const ROLES = [
  { id: "parent", label: "Pet Parent", icon: PawPrint },
  { id: "vet", label: "Veterinary Dr.", icon: Stethoscope },
  { id: "admin", label: "Admin", icon: ShieldCheck },
];

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("parent");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={ROLE_HOME[user.role]} replace />;

  const submit = async (e) => {
    e.preventDefault(); setError(""); setBusy(true);
    try { const u = await login(email, password, role); navigate(ROLE_HOME[u.role], { replace: true }); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  };
  const fill = (r) => { const d = DEMO_USERS.find((u) => u.role === r); setRole(r); setEmail(d.email); setPassword(d.password); };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-100 via-white to-sky-50 p-4">
      <div className="card w-full max-w-md p-8">
        <img src="/logo.png" alt="Digital Pet Clinic" className="mx-auto h-16" />
        <h1 className="mt-5 text-center text-2xl font-bold">Welcome back</h1>
        <p className="mb-6 text-center text-sm text-slate-500">Log in to continue to your dashboard</p>

        <div className="mb-5 grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1">
          {ROLES.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => setRole(id)}
              className={`flex flex-col items-center gap-1 rounded-lg py-2 text-xs font-semibold transition ${role === id ? "bg-white text-brand shadow" : "text-slate-500"}`}>
              <Icon size={18} />{label}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand" />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand" />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-brand py-3 font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60">{busy ? "Signing in…" : "Log in"}</button>
        </form>

        <div className="mt-6 rounded-xl bg-sky-50 p-3 text-xs text-slate-600">
          <p className="mb-1 font-semibold">Demo accounts (click to fill)</p>
          {ROLES.map((r) => <button key={r.id} type="button" onClick={() => fill(r.id)} className="mr-3 text-brand underline">{r.label}</button>)}
        </div>
      </div>
    </div>
  );
}
