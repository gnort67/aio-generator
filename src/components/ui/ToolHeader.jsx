import { Star } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useSettings } from "../../context/SettingsContext";
import { ACCENT_CLASSES } from "../../lib/tools";

export default function ToolHeader({ tool }) {
  const { t } = useLanguage();
  const { favorites, toggleFavorite } = useSettings();
  const accent = ACCENT_CLASSES[tool.accent];
  const Icon = tool.icon;
  const isFav = favorites.includes(tool.id);

  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${accent.bgSoft} ${accent.text}`}
        >
          <Icon size={24} strokeWidth={2} />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {t(tool.titleKey)}
            </h1>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            {t(tool.titleKey.replace(".title", ".subtitle"))}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => toggleFavorite(tool.id)}
        aria-label={isFav ? t("common.removeFavorite") : t("common.addFavorite")}
        aria-pressed={isFav}
        className={`shrink-0 flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
          isFav
            ? "border-amber-300 bg-amber-50 text-amber-500 dark:border-amber-400/30 dark:bg-amber-400/10"
            : "border-zinc-200 dark:border-white/10 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
        }`}
      >
        <Star size={16} fill={isFav ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
