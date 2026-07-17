import { NavLink } from "react-router-dom";
import { LayoutGrid, Star } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useSettings } from "../../context/SettingsContext";
import { TOOLS, ACCENT_CLASSES } from "../../lib/tools";
import Logo from "../ui/Logo";

export default function Sidebar() {
  const { t } = useLanguage();
  const { favorites } = useSettings();
  const favTools = TOOLS.filter((tool) => favorites.includes(tool.id));

  const linkClass = ({ isActive }) =>
    `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-zinc-100 dark:bg-white/8 text-zinc-900 dark:text-white"
        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white"
    }`;

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 h-screen sticky top-0 border-r border-zinc-200 dark:border-white/8 px-4 py-5">
      <NavLink to="/" className="px-2 mb-6 block">
        <Logo />
      </NavLink>

      <nav className="flex-1 overflow-y-auto flex flex-col gap-1 pr-1">
        <NavLink to="/" end className={linkClass}>
          <LayoutGrid size={17} />
          {t("nav.home")}
        </NavLink>

        {favTools.length > 0 && (
          <div className="mt-4 mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
            <Star size={11} />
            {t("common.favorites")}
          </div>
        )}
        {favTools.map((tool) => {
          const Icon = tool.icon;
          const accent = ACCENT_CLASSES[tool.accent];
          return (
            <NavLink key={tool.id} to={tool.path} className={linkClass}>
              <span className={accent.text}>
                <Icon size={17} />
              </span>
              {t(`nav.${tool.navKey}`)}
            </NavLink>
          );
        })}

        <div className="mt-4 mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
          {t("app.tagline")}
        </div>
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          const accent = ACCENT_CLASSES[tool.accent];
          return (
            <NavLink key={tool.id} to={tool.path} className={linkClass}>
              <span className={accent.text}>
                <Icon size={17} />
              </span>
              {t(`nav.${tool.navKey}`)}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
