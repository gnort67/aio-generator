import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Trash2, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { useToast } from "../context/ToastContext";
import { getToolById, ACCENT_CLASSES } from "../lib/tools";
import { secureRandomInt, copyToClipboard } from "../lib/random";
import ToolHeader from "../components/ui/ToolHeader";
import Button from "../components/ui/Button";
import CopyButton from "../components/ui/CopyButton";
import { Field, Switch, SliderInput } from "../components/ui/Form";

const tool = getToolById("password");
const accent = ACCENT_CLASSES[tool.accent];

const SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};
const SIMILAR = /[il1LoO0]/g;
const AMBIGUOUS = /[{}[\]()/\\'"~,;:.<>]/g;

function buildCharset(options) {
  let charset = "";
  if (options.upper) charset += SETS.upper;
  if (options.lower) charset += SETS.lower;
  if (options.numbers) charset += SETS.numbers;
  if (options.symbols) charset += SETS.symbols;
  if (options.excludeSimilar) charset = charset.replace(SIMILAR, "");
  if (options.excludeAmbiguous) charset = charset.replace(AMBIGUOUS, "");
  return [...new Set(charset.split(""))].join("");
}

function generatePassword(length, charset) {
  if (!charset) return "";
  let out = "";
  for (let i = 0; i < length; i++) {
    out += charset[secureRandomInt(0, charset.length - 1)];
  }
  return out;
}

function calcEntropy(length, charsetSize) {
  if (!charsetSize) return 0;
  return Math.round(length * Math.log2(charsetSize));
}

function strengthFromEntropy(bits) {
  if (bits >= 100) return { key: "veryStrong", pct: 100, color: "bg-emerald-500" };
  if (bits >= 70) return { key: "strong", pct: 80, color: "bg-emerald-400" };
  if (bits >= 50) return { key: "good", pct: 60, color: "bg-amber-400" };
  if (bits >= 30) return { key: "fair", pct: 35, color: "bg-orange-400" };
  return { key: "weak", pct: 15, color: "bg-rose-500" };
}

export default function PasswordGenerator() {
  const { t } = useLanguage();
  const { pushHistory, history, clearHistory } = useSettings();
  const { push } = useToast();

  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);
  const [excludeSimilar, setExcludeSimilar] = useState(false);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [quantity, setQuantity] = useState(5);
  const [passwords, setPasswords] = useState([]);

  const charset = useMemo(
    () => buildCharset({ upper, lower, numbers, symbols, excludeSimilar, excludeAmbiguous }),
    [upper, lower, numbers, symbols, excludeSimilar, excludeAmbiguous]
  );
  const entropy = calcEntropy(length, charset.length);
  const strength = strengthFromEntropy(entropy);
  const hasError = charset.length === 0;

  const handleGenerate = () => {
    if (hasError) return;
    const list = Array.from({ length: quantity }, () => generatePassword(length, charset));
    setPasswords(list);
    pushHistory(tool.id, { value: list[0], meta: `${length} ${t("common.characters")}` });
  };

  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCopyAll = async () => {
    const ok = await copyToClipboard(passwords.join("\n"));
    if (ok) push(t("common.copied"), "success");
  };

  const toolHistory = history[tool.id] || [];

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
        {/* Options */}
        <div className="card-surface p-5 flex flex-col gap-5 h-fit">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{t("tools.password.length")}</span>
              <span className={`text-sm font-bold ${accent.text}`}>{length}</span>
            </div>
            <SliderInput min={4} max={64} value={length} onChange={setLength} accentColorVar="var(--color-tool-rose)" />
          </div>

          <div className="flex flex-col gap-0.5 border-t border-zinc-100 dark:border-white/8 pt-4">
            <Switch checked={upper} onChange={setUpper} label={t("tools.password.uppercase")} />
            <Switch checked={lower} onChange={setLower} label={t("tools.password.lowercase")} />
            <Switch checked={numbers} onChange={setNumbers} label={t("tools.password.numbers")} />
            <Switch checked={symbols} onChange={setSymbols} label={t("tools.password.symbols")} />
          </div>

          <div className="flex flex-col gap-0.5 border-t border-zinc-100 dark:border-white/8 pt-4">
            <Switch checked={excludeSimilar} onChange={setExcludeSimilar} label={t("tools.password.excludeSimilar")} />
            <Switch checked={excludeAmbiguous} onChange={setExcludeAmbiguous} label={t("tools.password.excludeAmbiguous")} />
          </div>

          <div className="border-t border-zinc-100 dark:border-white/8 pt-4">
            <Field label={t("tools.password.quantity")}>
              <input
                type="number"
                min={1}
                max={50}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
                className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-zinc-400 dark:focus:border-white/25"
              />
            </Field>
          </div>

          {hasError && (
            <p className="text-xs text-rose-500 -mt-2">{t("tools.password.noCharsetError")}</p>
          )}

          <Button onClick={handleGenerate} icon={RefreshCw} disabled={hasError} className="w-full">
            {t("common.generate")}
          </Button>
        </div>

        {/* Results */}
        <div className="flex flex-col gap-4">
          <div className="card-surface p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className={accent.text} />
                <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  {t("tools.password.entropyLabel")}: {entropy} {t("tools.password.bits")}
                </span>
              </div>
              <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                {t(`common.${strength.key}`)}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-white/8 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
                style={{ width: `${strength.pct}%` }}
              />
            </div>
          </div>

          <div className="card-surface p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{t("common.results")}</h2>
              {passwords.length > 0 && (
                <Button variant="ghost" size="sm" onClick={handleCopyAll}>
                  {t("common.copyAll")}
                </Button>
              )}
            </div>
            <div className="flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-1">
              {passwords.map((pw, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-2 rounded-xl border border-zinc-100 dark:border-white/8 bg-zinc-50/60 dark:bg-white/[0.03] px-3.5 py-2.5"
                >
                  <span className="font-mono text-sm text-zinc-800 dark:text-zinc-100 truncate select-all">{pw}</span>
                  <CopyButton text={pw} iconOnly />
                </div>
              ))}
            </div>
          </div>

          {toolHistory.length > 0 && (
            <div className="card-surface p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{t("common.history")}</h2>
                <Button variant="ghost" size="sm" icon={Trash2} onClick={() => clearHistory(tool.id)}>
                  {t("common.clearHistory")}
                </Button>
              </div>
              <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1">
                {toolHistory.map((h, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-zinc-500 dark:text-zinc-400 truncate">{h.value}</span>
                    <CopyButton text={h.value} iconOnly />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
