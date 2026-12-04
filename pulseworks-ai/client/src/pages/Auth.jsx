import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Command, ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Auth({ mode = "login" }) {
  const isLogin = mode === "login",
    [form, setForm] = useState({ name: "", email: "", password: "" }),
    [show, setShow] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const { login, signup } = useAuth(),
    nav = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      isLogin
        ? await login({ email: form.email, password: form.password })
        : await signup(form);
      nav("/");
    } catch (err) {
      setError(typeof err === "string" ? err : "Invalid email or password");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="min-h-screen bg-[#f6f7fc]">
      <div className="flex h-8 items-center justify-center bg-slate-900 text-xs text-slate-300">
        PulseWorks AI <span className="mx-2 text-slate-600">|</span> development
      </div>
      <div className="grid min-h-[calc(100vh-32px)] lg:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-slate-950 p-14 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-indigo-600/30 blur-[100px]" />
          <div className="absolute -bottom-40 -left-20 h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-[100px]" />
          <div className="relative flex items-center gap-3">
            <div className="gradient rounded-xl p-3">
              <Command />
            </div>
            <span className="text-xl font-bold">PulseWorks AI</span>
          </div>
          <div className="relative max-w-lg">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-indigo-200">
              <Sparkles size={14} /> Work smarter, together
            </div>
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight">
              Your team's work.
              <br />
              <span className="text-indigo-300">In perfect rhythm.</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-400">
              Bring tasks, context, and collaboration into one calm, focused
              workspace.
            </p>
            <div className="mt-10 flex gap-3">
              <div className="h-1.5 w-16 rounded-full bg-indigo-400" />
              <div className="h-1.5 w-8 rounded-full bg-white/20" />
              <div className="h-1.5 w-8 rounded-full bg-white/20" />
            </div>
          </div>
          <p className="relative text-xs text-slate-500">
            © 2026 PulseWorks AI · Built for teams
          </p>
        </section>
        <section className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-[430px]">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="gradient rounded-xl p-2.5 text-white">
                <Command />
              </div>
              <span className="font-bold">PulseWorks AI</span>
            </div>
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold text-indigo-600">
                {isLogin ? "WELCOME BACK" : "GET STARTED"}
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                {isLogin
                  ? "Sign in to your workspace"
                  : "Create your workspace"}
              </h2>
              <p className="mt-2 text-slate-500">
                {isLogin
                  ? "Pick up where your team left off."
                  : "A more organized day starts here."}
              </p>
            </div>
            {error && (
              <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {isLogin ? "Invalid email or password" : error}
              </div>
            )}
            <form onSubmit={submit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Full name
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={change}
                    className="field"
                    placeholder="Your name"
                  />
                </div>
              )}
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Email address
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={change}
                  className="field"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Password
                </label>
                <div className="relative">
                  <input
                    required
                    minLength={8}
                    type={show ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={change}
                    className="field pr-12"
                    placeholder="At least 8 characters"
                  />
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-3 text-slate-400"
                  >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <button
                disabled={busy}
                className="gradient flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 disabled:opacity-60"
              >
                {busy ? "Please wait…" : isLogin ? "Log in" : "Create account"}{" "}
                {!busy && <ArrowRight size={17} />}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-500">
              {isLogin ? "New here?" : "Already have an account?"}{" "}
              <Link
                className="font-semibold text-indigo-600 hover:text-indigo-800"
                to={isLogin ? "/signup" : "/login"}
              >
                {isLogin ? "Create a workspace" : "Sign in"}
              </Link>
            </p>
            <p className="mt-10 text-center text-xs text-slate-400">
              Secure access · Private workspace · Team-ready
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
