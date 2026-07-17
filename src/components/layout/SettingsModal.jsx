import { useEffect, useState } from "react";
import { X, Sun, Moon, Monitor, KeyRound, Trash2, ExternalLink, Eye, EyeOff, Check } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { useSettings } from "../../context/SettingsContext";
import { useToast } from "../../context/ToastContext";
import Button from "../ui/Button";
import { TextInput } from "../ui/Form";

export default function SettingsModal({ open, onClose }) {
  const { t, lang, setLang } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { apiKey, setApiKey, removeApiKey, clearAllData } = useSettings();
  const { push } = useToast();
  const [keyDraft, setKeyDraft] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    if (open) setKeyDraft(apiKey);
  }, [open, apiKey]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSaveKey = () => {
    setApiKey(keyDraft.trim());
    push(t("settings.apiKeySaved"), "success");
  };

  const handleClearAll = () => {
    if (window.confirm(t("settings.confirmClear"))) {
      clearAllData();
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-scale-in" onClick={onClose} />
      <div className="relative w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#14161b] border border-zinc-200 dark:border-white/10 shadow-2xl animate-fade-up">
        <div className="sticky top-0 flex items-center justify-between px-5 sm:px-6 py-4 border-b border-zinc-100 dark:border-white/8 bg-white/95 dark:bg-[#14161b]/95 backdrop-blur">
          <div>
            <h2 className="text-base font-semibold text-zinc-900 dark:text-white">{t("settings.title")}</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{t("settings.subtitle")}</p>
          </div>
          <button
            onClick={onClose}
            aria-label={t("common.close")}
            className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/8 hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            <X size={17} />
          </button>
        </div>

        <div className="px-5 sm:px-6 py-5 flex flex-col gap-7">
          {/* Appearance */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
              {t("settings.appearance")}
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: "light", icon: Sun, labelKey: "common.light" },
                { value: "dark", icon: Moon, labelKey: "common.dark" },
                { value: "system", icon: Monitor, labelKey: "common.system" },
              ].map(({ value, icon: Icon, labelKey }) => (
                <button
                  key={value}
                  onClick={() => setTheme(value)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border py-3 text-xs font-medium transition-colors ${
                    theme === value
                      ? "border-zinc-900 dark:border-white bg-zinc-50 dark:bg-white/8 text-zinc-900 dark:text-white"
                      : "border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-white/5"
                  }`}
                >
                  <Icon size={17} />
                  {t(labelKey)}
                </button>
              ))}
            </div>
          </section>

          {/* Language */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
              {t("settings.languageSection")}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "en", label: "English" },
                { value: "vi", label: "Tiếng Việt" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setLang(opt.value)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    lang === opt.value
                      ? "border-zinc-900 dark:border-white bg-zinc-50 dark:bg-white/8 text-zinc-900 dark:text-white"
                      : "border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-white/5"
                  }`}
                >
                  {opt.label}
                  {lang === opt.value && <Check size={14} />}
                </button>
              ))}
            </div>
          </section>

          {/* API Ninjas key */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
              {t("settings.apiSection")}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">{t("settings.apiSectionDesc")}</p>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <KeyRound size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <TextInput
                  type={showKey ? "text" : "password"}
                  value={keyDraft}
                  onChange={(e) => setKeyDraft(e.target.value)}
                  placeholder={t("common.apiKeyPlaceholder")}
                  className="pl-9 pr-9"
                  autoComplete="off"
                  spellCheck={false}
                />
                <button
                  type="button"
                  onClick={() => setShowKey((s) => !s)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                  aria-label={t(showKey ? "common.hide" : "common.show")}
                >
                  {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              <Button size="md" onClick={handleSaveKey} className="shrink-0">
                {t("common.save")}
              </Button>
            </div>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-2">{t("common.apiKeyHint")}</p>
            <div className="flex items-center gap-3 mt-3">
              <a
                href="https://api-ninjas.com/register"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-tool-indigo hover:underline"
              >
                {t("settings.getApiKey")}
                <ExternalLink size={12} />
              </a>
              {apiKey && (
                <button
                  onClick={() => {
                    removeApiKey();
                    setKeyDraft("");
                  }}
                  className="text-xs font-medium text-rose-500 hover:underline"
                >
                  {t("settings.removeKey")}
                </button>
              )}
            </div>
          </section>

          {/* Data & privacy */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
              {t("settings.dataSection")}
            </h3>
            <div className="rounded-xl border border-rose-200 dark:border-rose-500/20 bg-rose-50/50 dark:bg-rose-500/5 p-4">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">{t("settings.clearAllDataDesc")}</p>
              <Button variant="danger" size="sm" icon={Trash2} onClick={handleClearAll}>
                {t("settings.clearAllData")}
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
