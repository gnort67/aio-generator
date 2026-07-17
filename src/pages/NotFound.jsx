import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-white/8 text-zinc-400">
        <Compass size={26} />
      </div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">404</h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        {t("common.noResults")}
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-5 py-2.5 text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
      >
        {t("common.backHome")}
      </Link>
    </div>
  );
}
