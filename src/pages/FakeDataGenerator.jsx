import { useEffect, useState } from "react";
import { RefreshCw, Download } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { getToolById } from "../lib/tools";
import { secureRandomInt, pick, toCsv, downloadFile } from "../lib/random";
import {
  FIRST_NAMES,
  LAST_NAMES,
  CITIES,
  COUNTRIES,
  COMPANIES,
  JOB_TITLES,
  STREETS,
  EMAIL_DOMAINS,
} from "../lib/fakerData";
import ToolHeader from "../components/ui/ToolHeader";
import Button from "../components/ui/Button";
import CopyButton from "../components/ui/CopyButton";
import { Field, Select } from "../components/ui/Form";

const tool = getToolById("fake-data");

const FIELD_DEFS = [
  { key: "name", labelKey: "tools.fakeData.fieldName" },
  { key: "email", labelKey: "tools.fakeData.fieldEmail" },
  { key: "username", labelKey: "tools.fakeData.fieldUsername" },
  { key: "phone", labelKey: "tools.fakeData.fieldPhone" },
  { key: "address", labelKey: "tools.fakeData.fieldAddress" },
  { key: "city", labelKey: "tools.fakeData.fieldCity" },
  { key: "country", labelKey: "tools.fakeData.fieldCountry" },
  { key: "company", labelKey: "tools.fakeData.fieldCompany" },
  { key: "jobTitle", labelKey: "tools.fakeData.fieldJobTitle" },
  { key: "date", labelKey: "tools.fakeData.fieldDate" },
  { key: "boolean", labelKey: "tools.fakeData.fieldBoolean" },
  { key: "number", labelKey: "tools.fakeData.fieldNumber" },
  { key: "avatar", labelKey: "tools.fakeData.fieldAvatar" },
];

function randomDate() {
  const start = new Date(2018, 0, 1).getTime();
  const end = Date.now();
  const d = new Date(start + Math.random() * (end - start));
  return d.toISOString().slice(0, 10);
}

function generateRow(fields, index) {
  const first = pick(FIRST_NAMES);
  const last = pick(LAST_NAMES);
  const row = {};
  fields.forEach((key) => {
    switch (key) {
      case "name":
        row.name = `${first} ${last}`;
        break;
      case "email":
        row.email = `${first.toLowerCase()}.${last.toLowerCase()}${secureRandomInt(1, 99)}@${pick(EMAIL_DOMAINS)}`;
        break;
      case "username":
        row.username = `${first.toLowerCase()}${secureRandomInt(10, 999)}`;
        break;
      case "phone":
        row.phone = `+1-${secureRandomInt(200, 999)}-${secureRandomInt(100, 999)}-${secureRandomInt(1000, 9999)}`;
        break;
      case "address":
        row.address = `${secureRandomInt(1, 9999)} ${pick(STREETS)}`;
        break;
      case "city":
        row.city = pick(CITIES);
        break;
      case "country":
        row.country = pick(COUNTRIES);
        break;
      case "company":
        row.company = pick(COMPANIES);
        break;
      case "jobTitle":
        row.jobTitle = pick(JOB_TITLES);
        break;
      case "date":
        row.date = randomDate();
        break;
      case "boolean":
        row.boolean = Math.random() > 0.5;
        break;
      case "number":
        row.number = secureRandomInt(1, 100000);
        break;
      case "avatar":
        row.avatar = `https://i.pravatar.cc/150?u=${index}${first}${last}`;
        break;
      default:
        break;
    }
  });
  return row;
}

export default function FakeDataGenerator() {
  const { t } = useLanguage();
  const [selectedFields, setSelectedFields] = useState(["name", "email", "phone", "city", "company"]);
  const [rows, setRows] = useState(10);
  const [format, setFormat] = useState("table");
  const [data, setData] = useState([]);

  const toggleField = (key) => {
    setSelectedFields((prev) => (prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]));
  };

  const toggleAll = () => {
    setSelectedFields((prev) => (prev.length === FIELD_DEFS.length ? [] : FIELD_DEFS.map((f) => f.key)));
  };

  const handleGenerate = () => {
    if (selectedFields.length === 0) return;
    const list = Array.from({ length: rows }, (_, i) => generateRow(selectedFields, i));
    setData(list);
  };

  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const jsonOutput = JSON.stringify(data, null, 2);
  const csvOutput = toCsv(data);

  const handleExportJson = () => downloadFile("fake-data.json", jsonOutput, "application/json");
  const handleExportCsv = () => downloadFile("fake-data.csv", csvOutput, "text/csv");

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
        <div className="card-surface p-5 flex flex-col gap-5 h-fit">
          <Field label={t("tools.fakeData.rows")}>
            <input
              type="number"
              min={1}
              max={500}
              value={rows}
              onChange={(e) => setRows(Math.max(1, Math.min(500, Number(e.target.value) || 1)))}
              className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-zinc-400 dark:focus:border-white/25"
            />
          </Field>

          <Field label={t("tools.fakeData.format")}>
            <Select value={format} onChange={(e) => setFormat(e.target.value)}>
              <option value="table">{t("tools.fakeData.table")}</option>
              <option value="json">{t("tools.fakeData.json")}</option>
              <option value="csv">{t("tools.fakeData.csv")}</option>
            </Select>
          </Field>

          <div className="border-t border-zinc-100 dark:border-white/8 pt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{t("tools.fakeData.fields")}</span>
              <button onClick={toggleAll} className="text-xs font-semibold text-tool-amber hover:underline">
                {t("tools.fakeData.fieldSelectAll")}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {FIELD_DEFS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => toggleField(f.key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                    selectedFields.includes(f.key)
                      ? "bg-tool-amber/15 border-tool-amber/40 text-tool-amber"
                      : "border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-white/5"
                  }`}
                >
                  {t(f.labelKey)}
                </button>
              ))}
            </div>
          </div>

          <Button onClick={handleGenerate} icon={RefreshCw} disabled={selectedFields.length === 0} className="w-full">
            {t("common.generate")}
          </Button>
        </div>

        <div className="card-surface p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              {t("common.results")} ({data.length})
            </h2>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" icon={Download} onClick={handleExportCsv}>
                {t("common.exportCsv")}
              </Button>
              <Button variant="ghost" size="sm" icon={Download} onClick={handleExportJson}>
                {t("common.exportJson")}
              </Button>
            </div>
          </div>

          {format === "table" && (
            <div className="overflow-auto max-h-[560px] rounded-xl border border-zinc-100 dark:border-white/8">
              <table className="min-w-full text-sm">
                <thead className="bg-zinc-50 dark:bg-white/5 sticky top-0">
                  <tr>
                    {selectedFields.map((f) => (
                      <th key={f} className="text-left px-3 py-2 font-semibold text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
                        {t(FIELD_DEFS.find((d) => d.key === f)?.labelKey)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, i) => (
                    <tr key={i} className="border-t border-zinc-100 dark:border-white/8 hover:bg-zinc-50/60 dark:hover:bg-white/[0.03]">
                      {selectedFields.map((f) => (
                        <td key={f} className="px-3 py-2 text-zinc-700 dark:text-zinc-300 whitespace-nowrap font-mono text-xs">
                          {String(row[f])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {format === "json" && (
            <div className="relative">
              <div className="absolute right-2 top-2">
                <CopyButton text={jsonOutput} iconOnly />
              </div>
              <pre className="text-xs font-mono text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-black/20 rounded-xl p-4 overflow-auto max-h-[560px]">
{jsonOutput}
              </pre>
            </div>
          )}

          {format === "csv" && (
            <div className="relative">
              <div className="absolute right-2 top-2">
                <CopyButton text={csvOutput} iconOnly />
              </div>
              <pre className="text-xs font-mono text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-black/20 rounded-xl p-4 overflow-auto max-h-[560px]">
{csvOutput}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
