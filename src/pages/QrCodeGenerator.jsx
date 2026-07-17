import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { getToolById } from "../lib/tools";
import { downloadFile } from "../lib/random";
import ToolHeader from "../components/ui/ToolHeader";
import Button from "../components/ui/Button";
import { Field, Select, TextInput, TextArea, Switch, SliderInput } from "../components/ui/Form";

const tool = getToolById("qr-code");

function buildPayload(type, f) {
  switch (type) {
    case "url":
      return f.url?.trim() ? (f.url.startsWith("http") ? f.url : `https://${f.url}`) : "";
    case "wifi":
      return f.ssid
        ? `WIFI:T:${f.encryption || "WPA"};S:${f.ssid};P:${f.password || ""};${f.hidden ? "H:true;" : ""};`
        : "";
    case "email":
      return f.emailAddress
        ? `mailto:${f.emailAddress}?subject=${encodeURIComponent(f.subject || "")}&body=${encodeURIComponent(f.body || "")}`
        : "";
    case "sms":
      return f.smsNumber ? `SMSTO:${f.smsNumber}:${f.smsMessage || ""}` : "";
    case "phone":
      return f.phoneNumber ? `tel:${f.phoneNumber}` : "";
    case "vcard":
      return f.vName
        ? `BEGIN:VCARD\nVERSION:3.0\nFN:${f.vName}\nORG:${f.vOrg || ""}\nTEL:${f.vPhone || ""}\nEMAIL:${f.vEmail || ""}\nURL:${f.vUrl || ""}\nEND:VCARD`
        : "";
    default:
      return f.text || "";
  }
}

export default function QrCodeGenerator() {
  const { t } = useLanguage();
  const { pushHistory } = useSettings();

  const [type, setType] = useState("text");
  const [fields, setFields] = useState({});
  const [size, setSize] = useState(280);
  const [errorCorrection, setErrorCorrection] = useState("M");
  const [fg, setFg] = useState("#18181b");
  const [bg, setBg] = useState("#ffffff");
  const [margin, setMargin] = useState(2);
  const [dataUrl, setDataUrl] = useState("");
  const [svgMarkup, setSvgMarkup] = useState("");

  const payload = useMemo(() => buildPayload(type, fields), [type, fields]);

  useEffect(() => {
    if (!payload) {
      setDataUrl("");
      setSvgMarkup("");
      return;
    }
    const opts = {
      width: size,
      margin,
      errorCorrectionLevel: errorCorrection,
      color: { dark: fg, light: bg },
    };
    QRCode.toDataURL(payload, opts)
      .then(setDataUrl)
      .catch(() => setDataUrl(""));
    QRCode.toString(payload, { ...opts, type: "svg" })
      .then((svg) => {
        setSvgMarkup(svg);
        pushHistory(tool.id, { value: payload.slice(0, 60) });
      })
      .catch(() => setSvgMarkup(""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payload, size, errorCorrection, fg, bg, margin]);

  const setField = (key, value) => setFields((prev) => ({ ...prev, [key]: value }));

  const downloadPng = () => {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "qrcode.png";
    a.click();
  };

  const downloadSvg = () => {
    if (!svgMarkup) return;
    downloadFile("qrcode.svg", svgMarkup, "image/svg+xml");
  };

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
        <div className="card-surface p-5 flex flex-col gap-5 h-fit">
          <Field label={t("tools.qrCode.type")}>
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="text">{t("tools.qrCode.typeText")}</option>
              <option value="url">{t("tools.qrCode.typeUrl")}</option>
              <option value="wifi">{t("tools.qrCode.typeWifi")}</option>
              <option value="email">{t("tools.qrCode.typeEmail")}</option>
              <option value="sms">{t("tools.qrCode.typeSms")}</option>
              <option value="phone">{t("tools.qrCode.typePhone")}</option>
              <option value="vcard">{t("tools.qrCode.typeVCard")}</option>
            </Select>
          </Field>

          {type === "text" && (
            <Field label={t("tools.qrCode.content")}>
              <TextArea rows={4} value={fields.text || ""} onChange={(e) => setField("text", e.target.value)} />
            </Field>
          )}
          {type === "url" && (
            <Field label={t("tools.qrCode.content")}>
              <TextInput
                placeholder={t("tools.qrCode.urlPlaceholder")}
                value={fields.url || ""}
                onChange={(e) => setField("url", e.target.value)}
              />
            </Field>
          )}
          {type === "wifi" && (
            <>
              <Field label={t("tools.qrCode.wifiSsid")}>
                <TextInput value={fields.ssid || ""} onChange={(e) => setField("ssid", e.target.value)} />
              </Field>
              <Field label={t("tools.qrCode.wifiPassword")}>
                <TextInput value={fields.password || ""} onChange={(e) => setField("password", e.target.value)} />
              </Field>
              <Field label={t("tools.qrCode.wifiEncryption")}>
                <Select value={fields.encryption || "WPA"} onChange={(e) => setField("encryption", e.target.value)}>
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">{t("common.off")}</option>
                </Select>
              </Field>
              <Switch
                checked={!!fields.hidden}
                onChange={(v) => setField("hidden", v)}
                label={t("tools.qrCode.wifiHidden")}
              />
            </>
          )}
          {type === "email" && (
            <>
              <Field label={t("tools.qrCode.emailAddress")}>
                <TextInput value={fields.emailAddress || ""} onChange={(e) => setField("emailAddress", e.target.value)} />
              </Field>
              <Field label={t("tools.qrCode.emailSubject")}>
                <TextInput value={fields.subject || ""} onChange={(e) => setField("subject", e.target.value)} />
              </Field>
              <Field label={t("tools.qrCode.emailBody")}>
                <TextArea rows={3} value={fields.body || ""} onChange={(e) => setField("body", e.target.value)} />
              </Field>
            </>
          )}
          {type === "sms" && (
            <>
              <Field label={t("tools.qrCode.smsNumber")}>
                <TextInput value={fields.smsNumber || ""} onChange={(e) => setField("smsNumber", e.target.value)} />
              </Field>
              <Field label={t("tools.qrCode.smsMessage")}>
                <TextArea rows={3} value={fields.smsMessage || ""} onChange={(e) => setField("smsMessage", e.target.value)} />
              </Field>
            </>
          )}
          {type === "phone" && (
            <Field label={t("tools.qrCode.phoneNumber")}>
              <TextInput value={fields.phoneNumber || ""} onChange={(e) => setField("phoneNumber", e.target.value)} />
            </Field>
          )}
          {type === "vcard" && (
            <>
              <Field label={t("tools.qrCode.vCardName")}>
                <TextInput value={fields.vName || ""} onChange={(e) => setField("vName", e.target.value)} />
              </Field>
              <Field label={t("tools.qrCode.vCardOrg")}>
                <TextInput value={fields.vOrg || ""} onChange={(e) => setField("vOrg", e.target.value)} />
              </Field>
              <Field label={t("tools.qrCode.vCardPhone")}>
                <TextInput value={fields.vPhone || ""} onChange={(e) => setField("vPhone", e.target.value)} />
              </Field>
              <Field label={t("tools.qrCode.vCardEmail")}>
                <TextInput value={fields.vEmail || ""} onChange={(e) => setField("vEmail", e.target.value)} />
              </Field>
              <Field label={t("tools.qrCode.vCardUrl")}>
                <TextInput value={fields.vUrl || ""} onChange={(e) => setField("vUrl", e.target.value)} />
              </Field>
            </>
          )}

          <div className="border-t border-zinc-100 dark:border-white/8 pt-4 flex flex-col gap-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{t("tools.qrCode.size")}</span>
                <span className="text-sm font-bold text-tool-indigo">{size}px</span>
              </div>
              <SliderInput min={128} max={512} step={8} value={size} onChange={setSize} accentColorVar="var(--color-tool-indigo)" />
            </div>

            <Field label={t("tools.qrCode.errorCorrection")}>
              <Select value={errorCorrection} onChange={(e) => setErrorCorrection(e.target.value)}>
                <option value="L">L (7%)</option>
                <option value="M">M (15%)</option>
                <option value="Q">Q (25%)</option>
                <option value="H">H (30%)</option>
              </Select>
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label={t("tools.qrCode.foreground")}>
                <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-transparent cursor-pointer" />
              </Field>
              <Field label={t("tools.qrCode.background")}>
                <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-transparent cursor-pointer" />
              </Field>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{t("tools.qrCode.margin")}</span>
                <span className="text-sm font-bold text-tool-indigo">{margin}</span>
              </div>
              <SliderInput min={0} max={10} value={margin} onChange={setMargin} accentColorVar="var(--color-tool-indigo)" />
            </div>
          </div>
        </div>

        <div className="card-surface p-8 flex flex-col items-center justify-center gap-6 min-h-[420px]">
          {dataUrl ? (
            <>
              <div className="rounded-2xl p-4 shadow-sm" style={{ backgroundColor: bg }}>
                <img src={dataUrl} alt="QR code" width={Math.min(size, 320)} height={Math.min(size, 320)} />
              </div>
              <div className="flex items-center gap-3">
                <Button icon={Download} onClick={downloadPng}>
                  {t("tools.qrCode.downloadPng")}
                </Button>
                <Button icon={Download} variant="outline" onClick={downloadSvg}>
                  {t("tools.qrCode.downloadSvg")}
                </Button>
              </div>
            </>
          ) : (
            <p className="text-sm text-zinc-400 dark:text-zinc-500 text-center max-w-xs">
              {t("tools.qrCode.content")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
