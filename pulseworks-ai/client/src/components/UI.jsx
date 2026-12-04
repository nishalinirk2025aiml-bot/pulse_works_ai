import { LoaderCircle, Plus } from "lucide-react";
export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${variant === "primary" ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 hover:bg-indigo-700" : variant === "danger" ? "bg-rose-50 text-rose-600 hover:bg-rose-100" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
export function Spinner() {
  return <LoaderCircle className="animate-spin" size={20} />;
}
export function Empty({ title, desc, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
      <div className="mb-4 rounded-2xl bg-indigo-50 p-4 text-indigo-600">
        <Plus size={25} />
      </div>
      <h3 className="font-bold text-slate-800">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{desc}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
