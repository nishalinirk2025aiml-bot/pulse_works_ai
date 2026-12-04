import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Plus,
  CalendarDays,
  Clock3,
  CheckCircle2,
  MoreHorizontal,
  Activity,
  ArrowUpRight,
  Filter,
  Trash2,
  Edit3,
  X,
} from "lucide-react";
import api from "../services/api";
import { Button, Empty, Spinner } from "../components/UI";
const statuses = ["All", "To do", "Doing", "Done"];
const priorities = {
  Low: "bg-slate-100 text-slate-600",
  Medium: "bg-sky-50 text-sky-700",
  High: "bg-amber-50 text-amber-700",
  Urgent: "bg-rose-50 text-rose-700",
};
const stateStyle = {
  "To do": "bg-slate-100 text-slate-600",
  Doing: "bg-violet-50 text-violet-700",
  Done: "bg-emerald-50 text-emerald-700",
};
const date = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      })
    : "No due date";
export default function Tasks() {
  const [tasks, setTasks] = useState([]),
    [loading, setLoading] = useState(true),
    [tab, setTab] = useState("All"),
    [modal, setModal] = useState(false),
    [error, setError] = useState(""),
    [form, setForm] = useState({
      title: "",
      description: "",
      status: "To do",
      priority: "Medium",
      dueDate: "",
    }),
    [activity, setActivity] = useState([]);
  const nav = useNavigate(),
    [params] = useSearchParams();
  async function load() {
    try {
      const r = await api.get("/tasks");
      setTasks(r.data.tasks);
      setActivity(r.data.tasks.slice(0, 5));
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);
  const filtered = useMemo(
    () =>
      tasks.filter(
        (t) =>
          (tab === "All" || t.status === tab) &&
          (!params.get("search") ||
            t.title.toLowerCase().includes(params.get("search").toLowerCase())),
      ),
    [tasks, tab, params],
  );
  async function save(e) {
    e.preventDefault();
    setError("");
    try {
      const r = await api.post("/tasks", {
        ...form,
        dueDate: form.dueDate || null,
      });
      setTasks([r.data.task, ...tasks]);
      setActivity([r.data.task, ...activity].slice(0, 5));
      setModal(false);
      setForm({
        title: "",
        description: "",
        status: "To do",
        priority: "Medium",
        dueDate: "",
      });
    } catch (e) {
      setError(String(e));
    }
  }
  async function remove(e, id) {
    e.stopPropagation();
    if (!confirm("Delete this task?")) return;
    try {
      await api.delete("/tasks/" + id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      setError(String(err));
    }
  }
  const count = (s) =>
    tasks.filter((t) => s === "All" || t.status === s).length;
  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">
            <span className="h-2 w-2 rounded-full bg-indigo-500" /> Workspace
            overview
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Tasks<span className="text-slate-300">.</span>
          </h1>
          <p className="mt-2 text-slate-500">
            Keep your priorities clear and your momentum going.
          </p>
        </div>
        <Button
          onClick={() => {
            setError("");
            setModal(true);
          }}
        >
          <Plus size={18} /> New Task
        </Button>
      </div>
      {error && (
        <div className="mb-5 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
          {error}
        </div>
      )}
      <div className="mb-7 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          ["Total tasks", tasks.length, "All work in one place", CheckCircle2],
          ["To do", count("To do"), "Ready to get started", Clock3],
          ["In progress", count("Doing"), "Moving forward", Activity],
          ["Completed", count("Done"), "Nice progress", ArrowUpRight],
        ].map(([label, note, sub, Icon], i) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft sm:p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 sm:text-sm">
                {label}
              </span>
              <span
                className={`rounded-lg p-2 ${i === 0 ? "bg-indigo-50 text-indigo-600" : i === 1 ? "bg-amber-50 text-amber-600" : i === 2 ? "bg-violet-50 text-violet-600" : "bg-emerald-50 text-emerald-600"}`}
              >
                <Icon size={17} />
              </span>
            </div>
            <div className="mt-3 text-2xl font-extrabold">{note}</div>
            <p className="mt-1 text-xs text-slate-400">{sub}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold">Your task board</h2>
              <p className="mt-1 text-xs text-slate-400">
                A little progress every day.
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
              {statuses.map((s) => (
                <button
                  key={s}
                  onClick={() => setTab(s)}
                  className={`rounded-lg px-2.5 py-2 text-xs font-semibold ${tab === s ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          {loading ? (
            <div className="grid min-h-56 place-items-center">
              <Spinner />
            </div>
          ) : filtered.length === 0 ? (
            <Empty
              title="No tasks here yet"
              desc="Create a task and give your next great idea a place to start."
              action={
                <Button onClick={() => setModal(true)}>
                  <Plus size={16} /> Create task
                </Button>
              }
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
              {filtered.map((t) => (
                <article
                  key={t._id}
                  onClick={() => nav("/tasks/" + t._id)}
                  className="group cursor-pointer rounded-xl border border-slate-100 p-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
                >
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <span
                      className={`rounded-md px-2 py-1 text-[10px] font-bold ${stateStyle[t.status]}`}
                    >
                      {t.status}
                    </span>
                    <button
                      onClick={(e) => remove(e, t._id)}
                      title="Delete task"
                      className="rounded-md p-1 text-slate-300 opacity-0 hover:bg-rose-50 hover:text-rose-500 group-hover:opacity-100"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <h3 className="line-clamp-2 min-h-[44px] font-semibold text-slate-800">
                    {t.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 min-h-[36px] text-xs leading-5 text-slate-400">
                    {t.description || "No description added."}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span
                      className={`rounded-md px-2 py-1 text-[10px] font-bold ${priorities[t.priority]}`}
                    >
                      {t.priority}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                      <CalendarDays size={13} />
                      {date(t.dueDate)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <aside className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold">Recent activity</h2>
              <p className="mt-1 text-xs text-slate-400">Your latest updates</p>
            </div>
            <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
              <Activity size={17} />
            </span>
          </div>
          {activity.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">
              Activity will appear here.
            </p>
          ) : (
            <div className="space-y-5">
              {activity.map((t, i) => (
                <div key={t._id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`mt-1 h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-indigo-500" : "bg-slate-300"}`}
                    />
                    {i < activity.length - 1 && (
                      <div className="mt-2 h-full w-px bg-slate-100" />
                    )}
                  </div>
                  <div className="min-w-0 pb-1">
                    <p className="text-sm font-medium text-slate-700">
                      Task {t.status === "Done" ? "completed" : "updated"}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-400">
                      {t.title}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {new Date(t.updatedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-6 rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-indigo-600">
              <Activity size={16} />
              <span className="text-xs font-bold">Stay in rhythm</span>
            </div>
            <p className="text-xs leading-5 text-slate-500">
              Small, focused steps turn your plans into progress.
            </p>
          </div>
        </aside>
      </div>
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                  New workspace item
                </p>
                <h2 className="mt-1 text-2xl font-extrabold">Create a task</h2>
              </div>
              <button
                onClick={() => setModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X />
              </button>
            </div>
            {error && <p className="mb-3 text-sm text-rose-600">{error}</p>}
            <form onSubmit={save} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold">
                  Title <span className="text-rose-500">*</span>
                </label>
                <input
                  autoFocus
                  className="field"
                  minLength={3}
                  maxLength={120}
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="What needs to get done?"
                  required
                />
                <p className="mt-1 text-xs text-slate-400">
                  Title must be 3-120 characters
                </p>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold">
                  Description
                </label>
                <textarea
                  className="field min-h-24 resize-y"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Add helpful context…"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Status
                  </label>
                  <select
                    className="field"
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    {["To do", "Doing", "Done"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Priority
                  </label>
                  <select
                    className="field"
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                  >
                    {["Low", "Medium", "High", "Urgent"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Due date
                  </label>
                  <input
                    type="date"
                    className="field"
                    value={form.dueDate}
                    onChange={(e) =>
                      setForm({ ...form, dueDate: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Save task</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
