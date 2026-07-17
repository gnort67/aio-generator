import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { getToolById } from "../lib/tools";
import { secureRandomInt } from "../lib/random";
import ToolHeader from "../components/ui/ToolHeader";
import Button from "../components/ui/Button";
import CopyButton from "../components/ui/CopyButton";
import { Field, Select } from "../components/ui/Form";

const tool = getToolById("random-color");

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (x) =>
    Math.round(255 * x)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function hexToRgb(hex) {
  const int = parseInt(hex.slice(1), 16);
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
}

function rgbToHsl({ r, g, b }) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h,
    s,
    l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function buildPalette(harmony, quantity) {
  const baseHue = secureRandomInt(0, 359);
  const baseSat = secureRandomInt(55, 85);
  const baseLight = secureRandomInt(45, 60);

  const hues = [];
  switch (harmony) {
    case "complementary":
      hues.push(baseHue, (baseHue + 180) % 360);
      break;
    case "analogous":
      for (let i = 0; i < quantity; i++) hues.push((baseHue + i * 28) % 360);
      break;
    case "triadic":
      hues.push(baseHue, (baseHue + 120) % 360, (baseHue + 240) % 360);
      break;
    case "monochrome":
      for (let i = 0; i < quantity; i++) hues.push(baseHue);
      break;
    default:
      for (let i = 0; i < quantity; i++) hues.push(secureRandomInt(0, 359));
  }
  while (hues.length < quantity) hues.push(secureRandomInt(0, 359));

  return hues.slice(0, quantity).map((h, i) => {
    const l = harmony === "monochrome" ? 20 + ((i * 60) / Math.max(quantity - 1, 1)) : baseLight;
    return hslToHex(h, baseSat, Math.round(l));
  });
}

export default function RandomColorGenerator() {
  const { t } = useLanguage();
  const { pushHistory } = useSettings();

  const [mode, setMode] = useState("palette");
  const [harmony, setHarmony] = useState("random");
  const [quantity, setQuantity] = useState(5);
  const [colors, setColors] = useState([]);

  const handleGenerate = () => {
    const list =
      mode === "single"
        ? Array.from({ length: quantity }, () =>
            hslToHex(secureRandomInt(0, 359), secureRandomInt(50, 90), secureRandomInt(35, 65))
          )
        : buildPalette(harmony, quantity);
    setColors(list);
    pushHistory(tool.id, { value: list.join(", ") });
  };

  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
        <div className="card-surface p-5 flex flex-col gap-5 h-fit">
          <Field label={t("tools.randomColor.mode")}>
            <Select value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="palette">{t("tools.randomColor.modePalette")}</option>
              <option value="single">{t("tools.randomColor.modeSingle")}</option>
            </Select>
          </Field>

          {mode === "palette" && (
            <Field label={t("tools.randomColor.harmony")}>
              <Select value={harmony} onChange={(e) => setHarmony(e.target.value)}>
                <option value="random">{t("tools.randomColor.harmonyRandom")}</option>
                <option value="complementary">{t("tools.randomColor.harmonyComplementary")}</option>
                <option value="analogous">{t("tools.randomColor.harmonyAnalogous")}</option>
                <option value="triadic">{t("tools.randomColor.harmonyTriadic")}</option>
                <option value="monochrome">{t("tools.randomColor.harmonyMonochrome")}</option>
              </Select>
            </Field>
          )}

          <Field label={t("tools.randomColor.quantity")}>
            <input
              type="number"
              min={1}
              max={12}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(12, Number(e.target.value) || 1)))}
              className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-zinc-400 dark:focus:border-white/25"
            />
          </Field>

          <Button onClick={handleGenerate} icon={RefreshCw} className="w-full">
            {t("common.generate")}
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
          {colors.map((hex, i) => {
            const rgb = hexToRgb(hex);
            const hsl = rgbToHsl(rgb);
            const rgbStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
            const hslStr = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
            return (
              <div key={i} className="card-surface overflow-hidden">
                <div className="h-28 w-full" style={{ backgroundColor: hex }} />
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-zinc-900 dark:text-white uppercase">
                      {hex}
                    </span>
                    <CopyButton text={hex} iconOnly />
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono">{rgbStr}</span>
                    <CopyButton text={rgbStr} iconOnly />
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono">{hslStr}</span>
                    <CopyButton text={hslStr} iconOnly />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
