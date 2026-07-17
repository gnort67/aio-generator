import { useEffect, useRef, useState } from "react";
import { Languages, Check } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const OPTIONS = [
  { value: "en", label: "English", flag: "EN" },
  { value: "vi", label: "Tiếng Việt", flag: "VI" },
];

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t("common.language")}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-9 items-center gap-1.5 rounded-full px-2.5 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/8 hover:text-zinc-900 dark:hover:text-white transition-colors text-xs font-semibold"
      >
        <Languages size={17} />
        {lang.toUpperCase()}
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-44 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#16181d] shadow-xl py-1.5 z-50 animate-scale-in origin-top-right"
        >
          {OPTIONS.map((opt) => (
            <button
              key={opt.value}
              role="menuitem"
              onClick={() => {
                setLang(opt.value);
                setOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-white/5"
            >
              <span className="text-[10px] font-bold w-6 text-zinc-400">{opt.flag}</span>
              <span className="flex-1 text-left">{opt.label}</span>
              {lang === opt.value && <Check size={14} className="text-tool-indigo" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
