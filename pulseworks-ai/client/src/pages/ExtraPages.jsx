import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Users,
  Settings as SettingsIcon,
  BarChart3,
} from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
export function Analytics() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    api
      .get("/tasks")
      .then((r) => setTasks(r.data.tasks))
      .catch(() => {});
  }, []);
  const done = tasks.filter((t) => t.status === "Done").length;
  return (
    <>
      <h1 className="text-3xl font-extrabold">Analytics</h1>
      <p className="mt-2 text-slate-500">A quick pulse on your workspace.</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          ["Total tasks", tasks.length],
          ["Completed", done],
          [
            "Completion rate",
            tasks.length ? Math.round((done / tasks.length) * 100) + "%" : "0%",
          ],
        ].map(([x, y]) => (
          <div className="rounded-2xl bg-white p-6 shadow-soft" key={x}>
            <BarChart3 className="mb-4 text-indigo-600" />
            <p className="text-sm text-slate-500">{x}</p>
            <p className="mt-2 text-3xl font-extrabold">{y}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="font-bold">Task distribution</h2>
        <div className="mt-5 space-y-4">
          {["To do", "Doing", "Done"].map((s) => {
            const n = tasks.filter((t) => t.status === s).length,
              p = tasks.length ? (n / tasks.length) * 100 : 0;
            return (
              <div key={s}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{s}</span>
                  <span className="text-slate-400">{n}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-indigo-500"
                    style={{ width: p + "%" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
export function SettingsPage() {
  const { user } = useAuth();
  return (
    <>
      <h1 className="text-3xl font-extrabold">Settings</h1>
      <p className="mt-2 text-slate-500">Your account and workspace details.</p>
      <div className="mt-7 max-w-2xl rounded-2xl bg-white p-6 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <SettingsIcon />
          </div>
          <div>
            <h2 className="font-bold">Profile</h2>
            <p className="text-sm text-slate-400">Account information</p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-400">Name</p>
            <p className="mt-1 font-semibold">{user?.name}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Email</p>
            <p className="mt-1 break-all font-semibold">{user?.email}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Role</p>
            <p className="mt-1 capitalize font-semibold">{user?.role}</p>
          </div>
        </div>
      </div>
    </>
  );
}
export function AdminPage() {
  const [users, setUsers] = useState([]),
    [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/admin/users")
      .then((r) => setUsers(r.data.users))
      .catch((e) => setError(String(e)));
  }, []);
  return (
    <>
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
          <ShieldCheck />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold">Admin console</h1>
          <p className="mt-1 text-slate-500">
            Workspace user management · Admin access
          </p>
        </div>
      </div>
      {error ? (
        <p className="mt-6 rounded-xl bg-rose-50 p-4 text-rose-700">{error}</p>
      ) : (
        <div className="mt-7 overflow-hidden rounded-2xl bg-white shadow-soft">
          <div className="border-b p-5">
            <h2 className="font-bold">
              Members{" "}
              <span className="ml-2 rounded-full bg-slate-100 px-2 py-1 text-xs">
                {users.length}
              </span>
            </h2>
          </div>
          {users.map((u) => (
            <div
              key={u._id}
              className="flex items-center gap-3 border-b border-slate-100 p-4 last:border-0"
            >
              <div className="grid h-10 w-10 place-items-center rounded-full bg-indigo-50 font-bold text-indigo-700">
                {u.name?.[0]}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{u.name}</p>
                <p className="truncate text-xs text-slate-400">{u.email}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs capitalize text-slate-600">
                {u.role}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
