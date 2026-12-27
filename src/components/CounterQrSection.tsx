import { useMemo } from "react";
import { Download, Printer } from "lucide-react";
import { TRANSLATIONS } from "../data/i18n";
import type { Language, PharmacyConfig } from "../types/pharmacy";
import { generateQrSvg } from "../utils/qrGenerator";

interface CounterQrSectionProps {
  config: PharmacyConfig;
  lang: Language;
}

export function CounterQrSection({ config, lang }: CounterQrSectionProps) {
  const t = TRANSLATIONS[lang].qr;

  const portalUrl = useMemo(() => {
    if (config.qrPortalUrl.trim()) return config.qrPortalUrl.trim();
    if (typeof window !== "undefined") {
      return window.location.href.split("#")[0];
    }
    return "https://arogyasevapharma.in";
  }, [config.qrPortalUrl]);

  const qrSvg = useMemo(
    () =>
      generateQrSvg(portalUrl, {
        size: 240,
        fgColor: "#0f2942",
        bgColor: "#ffffff",
      }),
    [portalUrl]
  );

  function handleDownloadSvg() {
    const blob = new Blob([qrSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "upfsda-counter-qr.svg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <section
      id="qr-sheet"
      className="print-only-container py-11 bg-white border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="no-print flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0d6e6e] mb-1">
              {t.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2942]">{t.title}</h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md border border-[#0f2942] bg-white hover:bg-slate-50 text-[#0f2942] font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download QR (SVG)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-5 h-5" />
              <span>{t.printBtn}</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="qr-placard w-full max-w-[640px] bg-white border-2 border-[#0f2942] rounded-xl overflow-hidden shadow-md text-center">
            <div className="bg-[#0f2942] text-white px-5 py-6">
              <span className="inline-block text-xs font-bold tracking-widest uppercase bg-[#0d6e6e] text-white px-3 py-1 rounded-full mb-2.5">
                UPFSDA CIRCULAR {config.circularRef}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                {config.pharmacyName}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 tabular-nums">
                Drug License No.: {config.licenses.form20} &bull; {config.licenses.form21}
              </p>
            </div>

            <div className="px-6 py-8 flex flex-col items-center gap-4">
              <div
                className="p-4 bg-white border-2 border-slate-200 rounded-xl inline-flex items-center justify-center"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
              <h4 className="text-lg sm:text-xl font-bold text-[#0f2942] max-w-md">
                {t.scanHeading}
              </h4>
              <div className="flex flex-wrap items-center justify-center gap-2 px-4 py-2.5 bg-[#e6f4f4] rounded-lg text-sm text-[#0f2942]">
                <span>
                  <strong>1.</strong> {t.step1}
                </span>
                <span className="text-[#0d6e6e] font-bold" aria-hidden="true">
                  &rarr;
                </span>
                <span>
                  <strong>2.</strong> {t.step2}
                </span>
                <span className="text-[#0d6e6e] font-bold" aria-hidden="true">
                  &rarr;
                </span>
                <span>
                  <strong>3.</strong> {t.step3}
                </span>
              </div>
            </div>

            <div className="bg-[#f8fafc] border-t border-slate-200 px-5 py-4">
              <p className="font-bold text-base sm:text-lg text-[#0d6e6e] break-all mb-1">
                {portalUrl}
              </p>
              <p className="text-xs sm:text-sm text-slate-600">{t.guideline}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
