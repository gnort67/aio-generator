import { Menu, Settings } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import Logo from "../ui/Logo";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";

export default function Topbar({ onOpenMenu, onOpenSettings }) {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/8 bg-white/85 dark:bg-[#0b0d12]/85 backdrop-blur-md px-4 sm:px-6 h-14">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMenu}
          aria-label={t("nav.menu")}
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/8"
        >
          <Menu size={19} />
        </button>
        <div className="lg:hidden">
          <Logo size={26} />
        </div>
      </div>

      <div className="flex items-center gap-1">
        <ThemeToggle />
        <LanguageToggle />
        <button
          onClick={onOpenSettings}
          aria-label={t("common.settings")}
          className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/8 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          <Settings size={17} />
        </button>
      </div>
    </header>
  );
}
