import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { copyToClipboard } from "../../lib/random";
import { useLanguage } from "../../context/LanguageContext";

export default function CopyButton({ text, className = "", size = 15, iconOnly = false }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.stopPropagation();
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
        copied
          ? "text-emerald-600 dark:text-emerald-400"
          : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10"
      } ${className}`}
      aria-label={t("common.copy")}
    >
      {copied ? <Check size={size} /> : <Copy size={size} />}
      {!iconOnly && <span>{copied ? t("common.copied") : t("common.copy")}</span>}
    </button>
  );
}
