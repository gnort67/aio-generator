import { useState } from "react";
import { RefreshCw, ImageIcon, AlertCircle, ExternalLink } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { useToast } from "../context/ToastContext";
import { getToolById } from "../lib/tools";
import { fetchRandomImage, ApiNinjasError } from "../lib/apiNinjas";
import ToolHeader from "../components/ui/ToolHeader";
import ApiKeyGate from "../components/ui/ApiKeyGate";
import Button from "../components/ui/Button";
import { Field, Select, SliderInput } from "../components/ui/Form";

const tool = getToolById("random-image");

const CATEGORIES = [
  { value: "any", labelKey: "tools.randomImage.categoryAny" },
  { value: "nature", labelKey: "tools.randomImage.categoryNature" },
  { value: "city", labelKey: "tools.randomImage.categoryCity" },
  { value: "technology", labelKey: "tools.randomImage.categoryTechnology" },
  { value: "food", labelKey: "tools.randomImage.categoryFood" },
  { value: "still_life", labelKey: "tools.randomImage.categoryStillLife" },
  { value: "abstract", labelKey: "tools.randomImage.categoryAbstract" },
  { value: "wildlife", labelKey: "tools.randomImage.categoryWildlife" },
];

export default function RandomImageGenerator() {
  const { t } = useLanguage();
  const { apiKey } = useSettings();
  const { push } = useToast();

  const [category, setCategory] = useState("any");
  const [width, setWidth] = useState(640);
  const [height, setHeight] = useState(480);
  const [quantity, setQuantity] = useState(4);
  const [images, setImages] = useState([]);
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
    images.forEach((url) => URL.revokeObjectURL(url));
    try {
      const results = await Promise.all(
        Array.from({ length: quantity }, () => fetchRandomImage({ apiKey, category, width, height }))
      );
      setImages(results);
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
          <Field label={t("tools.randomImage.category")}>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {t(c.labelKey)}
                </option>
              ))}
            </Select>
          </Field>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{t("tools.randomImage.width")}</span>
              <span className="text-sm font-bold text-tool-orange">{width}px</span>
            </div>
            <SliderInput min={100} max={1600} step={20} value={width} onChange={setWidth} accentColorVar="var(--color-tool-orange)" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{t("tools.randomImage.height")}</span>
              <span className="text-sm font-bold text-tool-orange">{height}px</span>
            </div>
            <SliderInput min={100} max={1600} step={20} value={height} onChange={setHeight} accentColorVar="var(--color-tool-orange)" />
          </div>

          <Field label={t("tools.randomImage.quantity")}>
            <input
              type="number"
              min={1}
              max={12}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(12, Number(e.target.value) || 1)))}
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
          {images.length === 0 && !loading ? (
            <div className="card-surface flex flex-col items-center justify-center gap-2 py-20 text-center">
              <ImageIcon size={22} className="text-zinc-300 dark:text-zinc-600" />
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">{t("tools.randomImage.empty")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {images.map((src, i) => (
                <div key={i} className="card-surface overflow-hidden group relative">
                  <img src={src} alt={`random-${i}`} className="w-full h-56 object-cover" />
                  <a
                    href={src}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={t("tools.randomImage.openFull")}
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
