import { useState } from "react";
import { RefreshCw, User, AlertCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { useToast } from "../context/ToastContext";
import { getToolById, ACCENT_CLASSES } from "../lib/tools";
import { fetchRandomUsers, ApiNinjasError } from "../lib/apiNinjas";
import ToolHeader from "../components/ui/ToolHeader";
import ApiKeyGate from "../components/ui/ApiKeyGate";
import Button from "../components/ui/Button";
import CopyButton from "../components/ui/CopyButton";
import { Field, Select, TextInput } from "../components/ui/Form";

const tool = getToolById("random-user");
const accent = ACCENT_CLASSES[tool.accent];

const DISPLAY_FIELDS = ["full_name", "username", "email", "phone", "cell", "address"];

export default function RandomUser() {
  const { t } = useLanguage();
  const { apiKey } = useSettings();
  const { push } = useToast();

  const [gender, setGender] = useState("any");
  const [minAge, setMinAge] = useState(18);
  const [maxAge, setMaxAge] = useState(65);
  const [locale, setLocale] = useState("en_US");
  const [count, setCount] = useState(6);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!apiKey) {
    return (
      <div>
        <ToolHeader tool={tool} />
        <ApiKeyGate />
      </div>
    );
  }

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchRandomUsers({ apiKey, count, gender, minAge, maxAge, locale });
      setUsers(data);
    } catch (err) {
      if (err instanceof ApiNinjasError && err.status === 0) {
        setError(t("errors.networkError"));
      } else {
        setError(t("errors.apiError"));
      }
      push(t("common.error"), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
        <div className="card-surface p-5 flex flex-col gap-5 h-fit">
          <Field label={t("tools.randomUser.gender")}>
            <Select value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="any">{t("tools.randomUser.genderAny")}</option>
              <option value="male">{t("tools.randomUser.genderMale")}</option>
              <option value="female">{t("tools.randomUser.genderFemale")}</option>
              <option value="nonbinary">{t("tools.randomUser.genderNonbinary")}</option>
            </Select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label={t("tools.randomUser.minAge")}>
              <TextInput type="number" min={0} max={100} value={minAge} onChange={(e) => setMinAge(Number(e.target.value))} />
            </Field>
            <Field label={t("tools.randomUser.maxAge")}>
              <TextInput type="number" min={0} max={100} value={maxAge} onChange={(e) => setMaxAge(Number(e.target.value))} />
            </Field>
          </div>

          <Field label={t("tools.randomUser.locale")}>
            <Select value={locale} onChange={(e) => setLocale(e.target.value)}>
              <option value="en_US">English (US)</option>
              <option value="en_GB">English (UK)</option>
              <option value="fr_FR">Français</option>
              <option value="de_DE">Deutsch</option>
              <option value="es_ES">Español</option>
              <option value="vi_VN">Tiếng Việt</option>
              <option value="ja_JP">日本語</option>
            </Select>
          </Field>

          <Field label={t("tools.randomUser.count")}>
            <input
              type="number"
              min={1}
              max={30}
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
              className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-zinc-400 dark:focus:border-white/25"
            />
          </Field>

          {error && (
            <p className="text-xs text-rose-500 flex items-start gap-1.5">
              <AlertCircle size={13} className="mt-0.5 shrink-0" />
              {error}
            </p>
          )}

          <Button onClick={handleGenerate} icon={RefreshCw} loading={loading} className="w-full">
            {t("common.generate")}
          </Button>
        </div>

        <div>
          {users.length === 0 && !loading ? (
            <div className="card-surface flex flex-col items-center justify-center gap-2 py-20 text-center">
              <User size={22} className="text-zinc-300 dark:text-zinc-600" />
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">{t("tools.randomUser.empty")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {users.map((u, i) => (
                <div key={i} className="card-surface p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${accent.bgSoft} ${accent.text} font-semibold text-sm`}>
                      {(u.first_name?.[0] || u.full_name?.[0] || "?").toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-zinc-900 dark:text-white truncate">
                        {u.full_name || u.name}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">@{u.username}</div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 text-xs">
                    {DISPLAY_FIELDS.slice(2).map(
                      (field) =>
                        u[field] && (
                          <div key={field} className="flex items-center justify-between gap-2 rounded-lg bg-zinc-50 dark:bg-white/[0.03] px-2.5 py-1.5">
                            <span className="text-zinc-400 dark:text-zinc-500 shrink-0">
                              {t(`tools.randomUser.fields.${field}`)}
                            </span>
                            <span className="text-zinc-700 dark:text-zinc-200 truncate ml-2">{u[field]}</span>
                            <CopyButton text={String(u[field])} iconOnly />
                          </div>
                        )
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
