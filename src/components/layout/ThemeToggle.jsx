import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Monitor, Check } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";

const OPTIONS = [
  { value: "light", icon: Sun, labelKey: "common.light" },
  { value: "dark", icon: Moon, labelKey: "common.dark" },
  { value: "system", icon: Monitor, labelKey: "common.system" },
];

export default function ThemeToggle() {
  const { theme, setTheme, isDark } = useTheme();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const CurrentIcon = isDark ? Moon : Sun;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t("common.theme")}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/8 hover:text-zinc-900 dark:hover:text-white transition-colors"
      >
        <CurrentIcon size={17} />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-40 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#16181d] shadow-xl py-1.5 z-50 animate-scale-in origin-top-right"
        >
          {OPTIONS.map(({ value, icon: Icon, labelKey }) => (
            <button
              key={value}
              role="menuitem"
              onClick={() => {
                setTheme(value);
                setOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-white/5"
            >
              <Icon size={15} />
              <span className="flex-1 text-left">{t(labelKey)}</span>
              {theme === value && <Check size={14} className="text-tool-indigo" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
