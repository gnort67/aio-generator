import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, Sparkles, SlidersHorizontal, Copy as CopyIcon, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { TOOLS, ACCENT_CLASSES } from "../lib/tools";

const CATEGORIES = [
  { id: "all", labelKey: "common.all" },
  { id: "data", labelKey: "home.categoryData" },
  { id: "design", labelKey: "home.categoryDesign" },
  { id: "security", labelKey: "home.categorySecurity" },
  { id: "dev", labelKey: "home.categoryDev" },
];

export default function Home() {
  const { t } = useLanguage();
  const { favorites, toggleFavorite } = useSettings();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    return TOOLS.filter((tool) => {
      const matchesCategory = category === "all" || tool.category === category;
      const title = t(tool.titleKey).toLowerCase();
      const desc = t(tool.descKey).toLowerCase();
      const matchesQuery =
        !query.trim() || title.includes(query.toLowerCase()) || desc.includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category, t]);

  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      {/* Hero */}
      <section className="relative pt-4 sm:pt-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 mb-5">
            <Sparkles size={12} className="text-tool-indigo" />
            {t("home.heroEyebrow")}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1]">
            {t("home.heroTitle")}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed">
            {t("home.heroSubtitle")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#toolboard"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-5 py-3 text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
            >
              {t("home.heroCtaPrimary")}
              <ArrowRight size={15} />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-white/15 px-5 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
            >
              {t("home.heroCtaSecondary")}
            </a>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4 max-w-2xl">
          <StatCard value="9" labelKey="home.statGenerators" />
          <StatCard valueKey="home.statCostValue" labelKey="home.statCost" />
          <StatCard valueKey="home.statStorageValue" labelKey="home.statStorage" small />
        </div>
      </section>

      {/* Toolboard */}
      <section id="toolboard" className="scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
              {t("home.toolboardTitle")}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{t("home.toolboardSubtitle")}</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("common.search")}
              className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-white/5 pl-9 pr-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 outline-none focus:border-zinc-400 dark:focus:border-white/25 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1 -mx-1 px-1">
          <SlidersHorizontal size={14} className="text-zinc-400 shrink-0" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category === cat.id
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                  : "bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10"
              }`}
            >
              {t(cat.labelKey)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="card-surface flex flex-col items-center justify-center gap-2 py-16 text-center">
            <Search size={22} className="text-zinc-300 dark:text-zinc-600" />
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{t("common.noResults")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((tool, i) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                index={i}
                isFav={favorites.includes(tool.id)}
                onToggleFav={() => toggleFavorite(tool.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 pb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-8 text-center">
          {t("home.howItWorksTitle")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Step
            n="01"
            icon={SlidersHorizontal}
            titleKey="home.howItWorksStep1Title"
            descKey="home.howItWorksStep1Desc"
          />
          <Step n="02" icon={Sparkles} titleKey="home.howItWorksStep2Title" descKey="home.howItWorksStep2Desc" />
          <Step n="03" icon={CopyIcon} titleKey="home.howItWorksStep3Title" descKey="home.howItWorksStep3Desc" />
        </div>
      </section>
    </div>
  );
}

function StatCard({ value, valueKey, labelKey, small }) {
  const { t } = useLanguage();
  return (
    <div className="card-surface px-4 py-3.5">
      <div className={`font-bold text-zinc-900 dark:text-white ${small ? "text-sm sm:text-base" : "text-xl sm:text-2xl"}`}>
        {value || t(valueKey)}
      </div>
      <div className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{t(labelKey)}</div>
    </div>
  );
}

function ToolCard({ tool, index, isFav, onToggleFav }) {
  const { t } = useLanguage();
  const accent = ACCENT_CLASSES[tool.accent];
  const Icon = tool.icon;

  return (
    <div
      className="animate-fade-up group relative card-surface p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <Link to={tool.path} className="absolute inset-0 rounded-2xl" aria-label={t(tool.titleKey)} />
      <div className="flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent.bgSoft} ${accent.text}`}>
          <Icon size={20} />
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onToggleFav();
          }}
          aria-label={t(isFav ? "common.removeFavorite" : "common.addFavorite")}
          className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
            isFav ? "text-amber-500" : "text-zinc-300 dark:text-zinc-600 hover:text-zinc-500 dark:hover:text-zinc-400"
          }`}
        >
          <Star size={15} fill={isFav ? "currentColor" : "none"} />
        </button>
      </div>
      <h3 className="mt-4 font-semibold text-zinc-900 dark:text-white text-[15px]">{t(tool.titleKey)}</h3>
      <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400 leading-snug">{t(tool.descKey)}</p>
      <div className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${accent.text}`}>
        {t("common.generate")}
        <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
      </div>
    </div>
  );
}

function Step({ n, icon: Icon, titleKey, descKey }) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center text-center gap-3">
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900">
        <Icon size={22} />
        <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/15 text-[10px] font-bold text-zinc-500 dark:text-zinc-400">
          {n}
        </span>
      </div>
      <h3 className="font-semibold text-zinc-900 dark:text-white text-sm">{t(titleKey)}</h3>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-[220px]">{t(descKey)}</p>
    </div>
  );
}
