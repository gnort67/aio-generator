import { NavLink } from "react-router-dom";
import { X, LayoutGrid } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { TOOLS, ACCENT_CLASSES } from "../../lib/tools";
import Logo from "../ui/Logo";

export default function MobileNav({ open, onClose }) {
  const { t } = useLanguage();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
      isActive
        ? "bg-zinc-100 dark:bg-white/8 text-zinc-900 dark:text-white"
        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-white/5"
    }`;

  return (
    <div
      className={`fixed inset-0 z-[95] lg:hidden transition-visibility ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-200 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <div
        className={`absolute left-0 top-0 h-full w-[82%] max-w-xs bg-white dark:bg-[#14161b] border-r border-zinc-200 dark:border-white/10 px-4 py-5 flex flex-col transition-transform duration-250 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-6 px-1">
          <Logo />
          <button
            onClick={onClose}
            aria-label={t("common.close")}
            className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/8"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto flex flex-col gap-1">
          <NavLink to="/" end className={linkClass} onClick={onClose}>
            <LayoutGrid size={18} />
            {t("nav.home")}
          </NavLink>
          <div className="mt-3 mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {t("app.tagline")}
          </div>
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const accent = ACCENT_CLASSES[tool.accent];
            return (
              <NavLink key={tool.id} to={tool.path} className={linkClass} onClick={onClose}>
                <span className={accent.text}>
                  <Icon size={18} />
                </span>
                {t(`nav.${tool.navKey}`)}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
