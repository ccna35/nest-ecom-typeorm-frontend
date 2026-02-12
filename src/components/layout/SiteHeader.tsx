import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";
import { Badge } from "../ui/badge";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Users", to: "/users" },
  { label: "Products", to: "/products" },
  { label: "Categories", to: "/categories" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-white shadow-lg shadow-black/10">
            N
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold">
              Nest Commerce
            </span>
            <span className="text-xs uppercase tracking-[0.3em] text-black/45">
              Console
            </span>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  isActive
                    ? "bg-ink text-white shadow-md shadow-black/10"
                    : "text-ink/70 hover:bg-fog",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Badge tone="accent">API: localhost</Badge>
      </div>
    </header>
  );
}
