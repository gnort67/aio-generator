import { Heart, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-white/8 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="text-xs text-zinc-500 dark:text-zinc-400 space-y-1">
          <p>{t("footer.rights")}</p>
          <p className="flex items-center justify-center sm:justify-start gap-1.5 flex-wrap">
            <span>
              © {year} AIO Generator · {t("common.footerAssist")}{" "}
              <span className="font-semibold text-zinc-700 dark:text-zinc-200">gnort67</span>
            </span>
          </p>
          <p className="flex items-center justify-center sm:justify-start gap-1.5 text-zinc-400 dark:text-zinc-500">
            <Sparkles size={12} />
            {t("footer.aiHelp")}
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500">
          <span>{t("common.footerBuiltWith")}</span>
          <Heart size={12} className="text-rose-400" fill="currentColor" />
        </div>
      </div>
    </footer>
  );
}
