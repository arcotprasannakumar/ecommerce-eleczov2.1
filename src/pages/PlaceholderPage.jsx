import { Link, useLocation } from "react-router-dom";

function toTitle(pathname = "/") {
  return pathname
    .replace(/^\/+/, "")
    .split("/")
    .filter(Boolean)
    .map((part) =>
      part
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    )
    .join(" / ");
}

export default function PlaceholderPage() {
  const location = useLocation();
  const title = toTitle(location.pathname) || "Page";

  return (
    <section className="min-h-screen bg-[#f3f4f6] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[960px] rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-[28px] font-bold text-slate-900">{title}</h1>
        <p className="mt-3 text-[16px] text-slate-600">
          This route is wired and safe, but its final Elecoz page content has
          not been implemented in this frontend yet.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-xl bg-[#111111] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#000000]"
        >
          Back to Homepage
        </Link>
      </div>
    </section>
  );
}
