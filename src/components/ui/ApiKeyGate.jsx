import { KeyRound } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useSettingsModal } from "../../context/SettingsModalContext";
import Button from "./Button";

export default function ApiKeyGate() {
  const { t } = useLanguage();
  const { openSettings } = useSettingsModal();
  return (
    <div className="card-surface flex flex-col items-center text-center gap-3 px-6 py-12">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400">
        <KeyRound size={22} />
      </div>
      <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
        {t("common.apiKeyRequired")}
      </h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
        {t("common.apiKeyRequiredDesc")}
      </p>
      <Button onClick={openSettings} size="sm" className="mt-2">
        {t("common.openSettings")}
      </Button>
    </div>
  );
}
