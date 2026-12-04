import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Activity,
  CheckSquare,
  Settings,
  Shield,
  Search,
  LogOut,
  Command,
  UserCircle,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
export default function AppLayout() {
  const { user, logout } = useAuth(),
    nav = useNavigate(),
    [open, setOpen] = useState(false);
  const links = [
    ["Tasks", "/", CheckSquare],
    ["Analytics", "/analytics", Activity],
    ["Settings", "/settings", Settings],
    ...(user?.role === "admin" ? [["Admin", "/admin", Shield]] : []),
  ];
  const side = (
    <>
      <div className="flex items-center gap-3 px-6 py-7">
        <div className="gradient grid h-10 w-10 place-items-center rounded-xl text-white shadow-lg">
          <Command size={21} />
        </div>
        <div>
          <p className="font-extrabold tracking-tight">
            PulseWorks<span className="text-indigo-600"> AI</span>
          </p>
          <p className="text-[11px] text-slate-400">YOUR TEAM WORKSPACE</p>
        </div>
      </div>
      <div className="px-4">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">
          Workspace
        </p>
        {links.map(([label, path, Icon]) => (
          <NavLink
            onClick={() => setOpen(false)}
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </div>
      <div className="mt-auto border-t border-slate-100 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{user?.name}</p>
            <p className="text-xs capitalize text-slate-400">{user?.role}</p>
          </div>
          <button
            onClick={async () => {
              await logout();
              nav("/login");
            }}
            title="Log out"
            className="text-slate-400 hover:text-rose-500"
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </>
  );
  return (
    <div className="min-h-screen">
      <div className="flex h-8 items-center justify-center bg-slate-900 text-[11px] tracking-wide text-slate-300">
        PulseWorks AI <span className="mx-2 text-slate-600">|</span> development
      </div>
      <div className="flex min-h-[calc(100vh-32px)]">
        <aside className="hidden w-[250px] shrink-0 flex-col border-r border-slate-200/70 bg-white lg:flex">
          {side}
        </aside>
        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div
              className="absolute inset-0 bg-slate-900/30"
              onClick={() => setOpen(false)}
            />
            <aside className="relative flex h-full w-[270px] flex-col bg-white">
              {side}
            </aside>
          </div>
        )}
        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200/70 bg-white/80 px-5 backdrop-blur-xl md:px-9">
            <div className="flex items-center gap-3">
              <button className="lg:hidden" onClick={() => setOpen(!open)}>
                {open ? <X /> : <Menu />}
              </button>
              <div className="relative hidden sm:block">
                <Search
                  className="absolute left-3 top-2.5 text-slate-400"
                  size={17}
                />
                <input
                  className="field w-64 border-0 bg-slate-50 pl-10 text-sm"
                  placeholder="Search your workspace"
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    nav("/?search=" + encodeURIComponent(e.target.value))
                  }
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-slate-500 md:block">
                Good work starts here
              </span>
              <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-white">
                <UserCircle size={20} />
              </div>
            </div>
          </header>
          <div className="mx-auto max-w-[1500px] p-5 md:p-9">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
