import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { getToolById } from "../lib/tools";
import { downloadFile } from "../lib/random";
import ToolHeader from "../components/ui/ToolHeader";
import Button from "../components/ui/Button";
import CopyButton from "../components/ui/CopyButton";
import { Field, TextInput, TextArea, Select } from "../components/ui/Form";

const tool = getToolById("meta-tag");

function esc(str = "") {
  return str.replace(/"/g, "&quot;");
}

function buildTags(f) {
  const lines = [];
  if (f.charset) lines.push(`<meta charset="${esc(f.charset)}" />`);
  lines.push(`<meta name="viewport" content="${esc(f.viewport)}" />`);
  if (f.title) lines.push(`<title>${f.title}</title>`);
  if (f.description) lines.push(`<meta name="description" content="${esc(f.description)}" />`);
  if (f.keywords) lines.push(`<meta name="keywords" content="${esc(f.keywords)}" />`);
  if (f.author) lines.push(`<meta name="author" content="${esc(f.author)}" />`);
  if (f.robots) lines.push(`<meta name="robots" content="${esc(f.robots)}" />`);
  if (f.themeColor) lines.push(`<meta name="theme-color" content="${esc(f.themeColor)}" />`);
  if (f.canonical) lines.push(`<link rel="canonical" href="${esc(f.canonical)}" />`);
  if (f.language) lines.push(`<meta http-equiv="content-language" content="${esc(f.language)}" />`);

  lines.push("");
  lines.push("<!-- Open Graph -->");
  if (f.ogTitle || f.title) lines.push(`<meta property="og:title" content="${esc(f.ogTitle || f.title)}" />`);
  if (f.description) lines.push(`<meta property="og:description" content="${esc(f.description)}" />`);
  if (f.ogType) lines.push(`<meta property="og:type" content="${esc(f.ogType)}" />`);
  if (f.ogUrl) lines.push(`<meta property="og:url" content="${esc(f.ogUrl)}" />`);
  if (f.ogImage) lines.push(`<meta property="og:image" content="${esc(f.ogImage)}" />`);
  if (f.ogSiteName) lines.push(`<meta property="og:site_name" content="${esc(f.ogSiteName)}" />`);

  lines.push("");
  lines.push("<!-- Twitter Card -->");
  lines.push(`<meta name="twitter:card" content="${esc(f.twitterCard || "summary_large_image")}" />`);
  if (f.twitterSite) lines.push(`<meta name="twitter:site" content="${esc(f.twitterSite)}" />`);
  if (f.twitterCreator) lines.push(`<meta name="twitter:creator" content="${esc(f.twitterCreator)}" />`);
  if (f.ogTitle || f.title) lines.push(`<meta name="twitter:title" content="${esc(f.ogTitle || f.title)}" />`);
  if (f.description) lines.push(`<meta name="twitter:description" content="${esc(f.description)}" />`);
  if (f.ogImage) lines.push(`<meta name="twitter:image" content="${esc(f.ogImage)}" />`);

  return lines.join("\n");
}

export default function MetaTagGenerator() {
  const { t } = useLanguage();
  const [f, setF] = useState({
    title: "AIO Generator — All-in-One Generator Toolkit",
    description: "A free, all-in-one toolkit of generators for developers and designers.",
    keywords: "generator, password, uuid, qr code, random",
    author: "gnort67",
    robots: "index, follow",
    canonical: "",
    viewport: "width=device-width, initial-scale=1",
    charset: "UTF-8",
    themeColor: "#4338CA",
    language: "en",
    ogSiteName: "AIO Generator",
    ogType: "website",
    ogUrl: "",
    ogImage: "",
    twitterCard: "summary_large_image",
    twitterSite: "",
    twitterCreator: "",
  });

  const set = (key) => (e) => setF((prev) => ({ ...prev, [key]: e.target.value }));
  const output = useMemo(() => buildTags(f), [f]);

  const handleExport = () => downloadFile("meta-tags.html", output, "text/html");

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6">
        <div className="card-surface p-5 flex flex-col gap-5 h-fit max-h-[80vh] overflow-y-auto">
          <section className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{t("tools.metaTag.basicTitle")}</h3>
            <Field label={t("tools.metaTag.pageTitle")}>
              <TextInput value={f.title} onChange={set("title")} />
            </Field>
            <Field label={t("tools.metaTag.description")}>
              <TextArea rows={3} value={f.description} onChange={set("description")} />
            </Field>
            <Field label={t("tools.metaTag.keywords")}>
              <TextInput value={f.keywords} onChange={set("keywords")} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label={t("tools.metaTag.author")}>
                <TextInput value={f.author} onChange={set("author")} />
              </Field>
              <Field label={t("tools.metaTag.robots")}>
                <Select value={f.robots} onChange={set("robots")}>
                  <option value="index, follow">index, follow</option>
                  <option value="noindex, follow">noindex, follow</option>
                  <option value="index, nofollow">index, nofollow</option>
                  <option value="noindex, nofollow">noindex, nofollow</option>
                </Select>
              </Field>
            </div>
            <Field label={t("tools.metaTag.canonical")}>
              <TextInput value={f.canonical} onChange={set("canonical")} placeholder="https://example.com/page" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label={t("tools.metaTag.charset")}>
                <TextInput value={f.charset} onChange={set("charset")} />
              </Field>
              <Field label={t("tools.metaTag.language")}>
                <TextInput value={f.language} onChange={set("language")} />
              </Field>
            </div>
            <Field label={t("tools.metaTag.viewport")}>
              <TextInput value={f.viewport} onChange={set("viewport")} />
            </Field>
            <Field label={t("tools.metaTag.themeColor")}>
              <input type="color" value={f.themeColor} onChange={set("themeColor")} className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-transparent cursor-pointer" />
            </Field>
          </section>

          <section className="flex flex-col gap-4 border-t border-zinc-100 dark:border-white/8 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{t("tools.metaTag.ogTitle")}</h3>
            <Field label={t("tools.metaTag.ogSiteName")}>
              <TextInput value={f.ogSiteName} onChange={set("ogSiteName")} />
            </Field>
            <Field label={t("tools.metaTag.ogType")}>
              <Select value={f.ogType} onChange={set("ogType")}>
                <option value="website">website</option>
                <option value="article">article</option>
                <option value="product">product</option>
                <option value="profile">profile</option>
              </Select>
            </Field>
            <Field label={t("tools.metaTag.ogUrl")}>
              <TextInput value={f.ogUrl} onChange={set("ogUrl")} placeholder="https://example.com" />
            </Field>
            <Field label={t("tools.metaTag.ogImage")}>
              <TextInput value={f.ogImage} onChange={set("ogImage")} placeholder="https://example.com/og.jpg" />
            </Field>
          </section>

          <section className="flex flex-col gap-4 border-t border-zinc-100 dark:border-white/8 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{t("tools.metaTag.twitterTitle")}</h3>
            <Field label={t("tools.metaTag.twitterCard")}>
              <Select value={f.twitterCard} onChange={set("twitterCard")}>
                <option value="summary_large_image">summary_large_image</option>
                <option value="summary">summary</option>
                <option value="app">app</option>
                <option value="player">player</option>
              </Select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label={t("tools.metaTag.twitterSite")}>
                <TextInput value={f.twitterSite} onChange={set("twitterSite")} placeholder="@site" />
              </Field>
              <Field label={t("tools.metaTag.twitterCreator")}>
                <TextInput value={f.twitterCreator} onChange={set("twitterCreator")} placeholder="@creator" />
              </Field>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-4">
          <div className="card-surface p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">{t("tools.metaTag.previewHint")}</h3>
            <div className="rounded-xl border border-zinc-100 dark:border-white/8 p-4">
              <div className="text-[#1a0dab] dark:text-[#8ab4f8] text-lg leading-snug truncate">{f.title || "Page title"}</div>
              <div className="text-emerald-700 dark:text-emerald-500 text-xs mt-0.5">{f.canonical || f.ogUrl || "https://example.com"}</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">{f.description}</div>
            </div>
          </div>

          <div className="card-surface p-5 flex-1">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{t("tools.metaTag.output")}</h2>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" icon={Download} onClick={handleExport}>
                  {t("common.download")}
                </Button>
                <CopyButton text={output} />
              </div>
            </div>
            <pre className="text-xs font-mono text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-black/20 rounded-xl p-4 overflow-x-auto whitespace-pre-wrap break-words max-h-[560px] overflow-y-auto">
{output}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
