import { useEffect, useState } from "react";
import { RefreshCw, Trash2, Download } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { useToast } from "../context/ToastContext";
import { getToolById } from "../lib/tools";
import { uuidV4, uuidV7, copyToClipboard, downloadFile } from "../lib/random";
import ToolHeader from "../components/ui/ToolHeader";
import Button from "../components/ui/Button";
import CopyButton from "../components/ui/CopyButton";
import { Field, Select, Switch } from "../components/ui/Form";

const tool = getToolById("uuid");

function format(id, { uppercase, hyphens, braces }) {
  let val = hyphens ? id : id.replace(/-/g, "");
  if (uppercase) val = val.toUpperCase();
  if (braces) val = `{${val}}`;
  return val;
}

export default function UuidGenerator() {
  const { t } = useLanguage();
  const { pushHistory, history, clearHistory } = useSettings();
  const { push } = useToast();

  const [version, setVersion] = useState("v4");
  const [quantity, setQuantity] = useState(10);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [braces, setBraces] = useState(false);
  const [uuids, setUuids] = useState([]);

  const handleGenerate = () => {
    const list = Array.from({ length: quantity }, () =>
      format(version === "v4" ? uuidV4() : uuidV7(), { uppercase, hyphens, braces })
    );
    setUuids(list);
    pushHistory(tool.id, { value: list[0], meta: version });
  };

  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCopyAll = async () => {
    const ok = await copyToClipboard(uuids.join("\n"));
    if (ok) push(t("common.copied"), "success");
  };

  const handleExport = () => {
    downloadFile("uuids.txt", uuids.join("\n"));
  };

  const toolHistory = history[tool.id] || [];

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
        <div className="card-surface p-5 flex flex-col gap-5 h-fit">
          <Field label={t("tools.uuid.version")}>
            <Select value={version} onChange={(e) => setVersion(e.target.value)}>
              <option value="v4">{t("tools.uuid.v4")}</option>
              <option value="v7">{t("tools.uuid.v7")}</option>
            </Select>
          </Field>

          <Field label={t("tools.uuid.quantity")}>
            <input
              type="number"
              min={1}
              max={200}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(200, Number(e.target.value) || 1)))}
              className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-zinc-400 dark:focus:border-white/25"
            />
          </Field>

          <div className="flex flex-col gap-0.5 border-t border-zinc-100 dark:border-white/8 pt-4">
            <Switch checked={uppercase} onChange={setUppercase} label={t("tools.uuid.uppercase")} />
            <Switch checked={hyphens} onChange={setHyphens} label={t("tools.uuid.hyphens")} />
            <Switch checked={braces} onChange={setBraces} label={t("tools.uuid.braces")} />
          </div>

          <Button onClick={handleGenerate} icon={RefreshCw} className="w-full">
            {t("common.generate")}
          </Button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="card-surface p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                {t("common.results")} ({uuids.length})
              </h2>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" icon={Download} onClick={handleExport}>
                  {t("common.exportTxt")}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleCopyAll}>
                  {t("common.copyAll")}
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-2 max-h-[480px] overflow-y-auto pr-1">
              {uuids.map((id, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-2 rounded-xl border border-zinc-100 dark:border-white/8 bg-zinc-50/60 dark:bg-white/[0.03] px-3.5 py-2.5"
                >
                  <span className="font-mono text-sm text-zinc-800 dark:text-zinc-100 truncate select-all">{id}</span>
                  <CopyButton text={id} iconOnly />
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
