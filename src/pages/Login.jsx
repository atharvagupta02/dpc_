import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { PawPrint, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { ROLE_HOME } from "../data/mock.js";

export default function Login() {
  const { user, login, signup } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("parent");
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={ROLE_HOME[user.role] || "/login"} replace />;

  const chooseRole = (nextRole) => {
    setRole(nextRole);
    setMode("login");
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (mode === "signup" && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setBusy(true);
    try {
      const account =
        mode === "signup"
          ? await signup({ name, email, password })
          : await login(email, password, role);
      navigate(ROLE_HOME[account.role], { replace: true });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f2f8fc] px-4 py-10">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-cyan-100/70 blur-3xl" />

      <section className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-sky-900/10 md:grid-cols-2">
        <div className="hidden flex-col justify-between bg-gradient-to-br from-[#075985] via-[#087eaa] to-[#0ea5a4] p-10 text-white md:flex">
          <div>
            <img
              src="/logo.png"
              alt="Digital Pet Clinic"
              className="h-16 w-auto rounded-lg bg-white p-2"
            />
            <p className="mt-16 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-100">
              Digital Pet Clinic
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight">
              Care for your pets, all in one place.
            </h1>
            <p className="mt-5 max-w-sm leading-7 text-sky-100">
              Manage your pet's health, consultations and medical information
              through one simple dashboard.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm text-sky-100">
            <PawPrint size={22} />
            <span>Better care. Happier pets.</span>
          </div>
        </div>

        <div className="p-7 sm:p-10">
          <div className="mb-8 text-center md:text-left">
            <img
              src="/logo.png"
              alt="Digital Pet Clinic"
              className="mx-auto mb-5 h-14 w-auto md:hidden"
            />
            <p className="text-sm font-semibold text-[#0783a8]">
              WELCOME TO DIGITAL PET CLINIC
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {mode === "signup"
                ? "Sign up to manage your pets and their care."
                : "Sign in to continue to your account."}
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => chooseRole("parent")}
              className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition ${role === "parent" ? "bg-white text-[#087eaa] shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              <PawPrint size={17} /> Pet Parent
            </button>
            <button
              type="button"
              onClick={() => chooseRole("admin")}
              className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition ${role === "admin" ? "bg-white text-[#087eaa] shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              <ShieldCheck size={17} /> Admin
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "signup" && role === "parent" && (
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Full name
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0783a8] focus:ring-2 focus:ring-sky-100"
                />
              </label>
            )}
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Email address
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0783a8] focus:ring-2 focus:ring-sky-100"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </span>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#0783a8] focus:ring-2 focus:ring-sky-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
            {mode === "signup" && (
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">
                  Confirm password
                </span>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0783a8] focus:ring-2 focus:ring-sky-100"
                />
              </label>
            )}
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600"
              >
                {error}
              </p>
            )}
            <button
              disabled={busy}
              className="w-full rounded-xl bg-[#087eaa] py-3.5 text-sm font-semibold text-white shadow-md shadow-sky-900/10 transition hover:bg-[#066b91] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy
                ? "Please wait…"
                : mode === "signup"
                  ? "Create Account"
                  : "Log In"}
            </button>
          </form>

          {role === "parent" ? (
            <p className="mt-6 text-center text-sm text-slate-500">
              {mode === "signup"
                ? "Already have an account?"
                : "Don't have an account?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === "signup" ? "login" : "signup");
                  setError("");
                }}
                className="font-semibold text-[#087eaa] hover:underline"
              >
                {mode === "signup" ? "Log in" : "Sign up"}
              </button>
            </p>
          ) : (
            <p className="mt-6 text-center text-xs text-slate-500">
              Admin access is restricted to authorized administrators.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
