import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Trash2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { useToast } from "../context/ToastContext";
import { getToolById } from "../lib/tools";
import { secureRandomInt, secureRandomFloat, copyToClipboard } from "../lib/random";
import ToolHeader from "../components/ui/ToolHeader";
import Button from "../components/ui/Button";
import CopyButton from "../components/ui/CopyButton";
import { Field, TextInput, Switch } from "../components/ui/Form";

const tool = getToolById("random-number");

export default function RandomNumberGenerator() {
  const { t } = useLanguage();
  const { pushHistory, history, clearHistory } = useSettings();
  const { push } = useToast();

  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [quantity, setQuantity] = useState(10);
  const [allowDuplicates, setAllowDuplicates] = useState(true);
  const [decimal, setDecimal] = useState(false);
  const [decimalPlaces, setDecimalPlaces] = useState(2);
  const [sort, setSort] = useState(false);
  const [numbers, setNumbers] = useState([]);
  const [error, setError] = useState("");

  const rangeSize = Math.floor(max) - Math.floor(min) + 1;
  const duplicateImpossible = !decimal && !allowDuplicates && rangeSize < quantity;

  const handleGenerate = () => {
    if (min >= max) {
      setError(t("tools.randomNumber.rangeError"));
      return;
    }
    if (duplicateImpossible) {
      setError(t("tools.randomNumber.duplicateError"));
      return;
    }
    setError("");

    let list = [];
    if (decimal) {
      list = Array.from({ length: quantity }, () => secureRandomFloat(min, max, decimalPlaces));
    } else if (allowDuplicates) {
      list = Array.from({ length: quantity }, () => secureRandomInt(Math.ceil(min), Math.floor(max)));
    } else {
      const pool = [];
      for (let i = Math.ceil(min); i <= Math.floor(max); i++) pool.push(i);
      for (let i = pool.length - 1; i > 0 && pool.length > quantity; i--) {
        const j = secureRandomInt(0, i);
        [pool[i], pool[j]] = [pool[j], pool[i]];
        pool.pop();
      }
      list = pool.slice(0, quantity);
      while (list.length < quantity) list.push(secureRandomInt(Math.ceil(min), Math.floor(max)));
    }

    if (sort) list.sort((a, b) => a - b);
    setNumbers(list);
    pushHistory(tool.id, { value: list.join(", "), meta: `${min}–${max}` });
  };

  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = useMemo(() => {
    if (numbers.length === 0) return null;
    const sum = numbers.reduce((a, b) => a + b, 0);
    const avg = sum / numbers.length;
    return { sum: Number(sum.toFixed(4)), avg: Number(avg.toFixed(4)) };
  }, [numbers]);

  const handleCopyAll = async () => {
    const ok = await copyToClipboard(numbers.join(", "));
    if (ok) push(t("common.copied"), "success");
  };

  const toolHistory = history[tool.id] || [];

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
        <div className="card-surface p-5 flex flex-col gap-5 h-fit">
          <div className="grid grid-cols-2 gap-3">
            <Field label={t("tools.randomNumber.min")}>
              <TextInput type="number" value={min} onChange={(e) => setMin(Number(e.target.value))} />
            </Field>
            <Field label={t("tools.randomNumber.max")}>
              <TextInput type="number" value={max} onChange={(e) => setMax(Number(e.target.value))} />
            </Field>
          </div>

          <Field label={t("tools.randomNumber.quantity")}>
            <input
              type="number"
              min={1}
              max={1000}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))}
              className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-zinc-400 dark:focus:border-white/25"
            />
          </Field>

          <div className="flex flex-col gap-0.5 border-t border-zinc-100 dark:border-white/8 pt-4">
            <Switch checked={decimal} onChange={setDecimal} label={t("tools.randomNumber.decimal")} />
            {decimal && (
              <div className="pl-0 pt-2">
                <Field label={t("tools.randomNumber.decimalPlaces")}>
                  <TextInput
                    type="number"
                    min={0}
                    max={10}
                    value={decimalPlaces}
                    onChange={(e) => setDecimalPlaces(Number(e.target.value))}
                  />
                </Field>
              </div>
            )}
            <Switch
              checked={allowDuplicates}
              onChange={setAllowDuplicates}
              label={t("tools.randomNumber.allowDuplicates")}
            />
            <Switch checked={sort} onChange={setSort} label={t("tools.randomNumber.sort")} />
          </div>

          {error && <p className="text-xs text-rose-500">{error}</p>}

          <Button onClick={handleGenerate} icon={RefreshCw} className="w-full">
            {t("common.generate")}
          </Button>
        </div>

        <div className="flex flex-col gap-4">
          {stats && (
            <div className="grid grid-cols-2 gap-3">
              <div className="card-surface px-4 py-3">
                <div className="text-lg font-bold text-zinc-900 dark:text-white">{stats.sum}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">{t("tools.randomNumber.sum")}</div>
              </div>
              <div className="card-surface px-4 py-3">
                <div className="text-lg font-bold text-zinc-900 dark:text-white">{stats.avg}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">{t("tools.randomNumber.average")}</div>
              </div>
            </div>
          )}

          <div className="card-surface p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{t("common.results")}</h2>
              {numbers.length > 0 && (
                <Button variant="ghost" size="sm" onClick={handleCopyAll}>
                  {t("common.copyAll")}
                </Button>
              )}
            </div>
            <div className="flex flex-wrap gap-2 max-h-[420px] overflow-y-auto pr-1">
              {numbers.map((n, i) => (
                <span
                  key={i}
                  className="font-mono text-sm rounded-lg border border-zinc-100 dark:border-white/8 bg-zinc-50/60 dark:bg-white/[0.03] px-3 py-1.5 text-zinc-800 dark:text-zinc-100 select-all"
                >
                  {n}
                </span>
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
