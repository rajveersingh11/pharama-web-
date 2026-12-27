import { Languages } from "lucide-react";
import type { Language, PharmacyConfig } from "../types/pharmacy";

interface TopComplianceStripProps {
  config: PharmacyConfig;
  stockUpdatedDate: string;
  lang: Language;
  onToggleLang: () => void;
  largeText: boolean;
  onToggleLargeText: () => void;
}

export function TopComplianceStrip({
  config,
  stockUpdatedDate,
  lang,
  onToggleLang,
  largeText,
  onToggleLargeText,
}: TopComplianceStripProps) {
  return (
    <div
      className="no-print bg-[#0f2942] text-[#f8fafc] text-xs sm:text-sm border-b border-white/15"
      role="region"
      aria-label="UPFSDA Utility & Accessibility Bar"
    >
      <div className="max-w-6xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#main-content"
            className="underline-offset-2 hover:underline text-slate-200 font-medium"
          >
            {lang === "hi" ? "मुख्य सामग्री पर जाएं" : "Skip to main content"}
          </a>
          <span className="text-white/30" aria-hidden="true">
            |
          </span>
          <span className="text-slate-200 font-medium">
            UPFSDA Circular {config.circularRef}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          <span className="hidden md:inline text-slate-300">
            {lang === "hi" ? "स्टॉक अपडेट:" : "Stock Updated:"} {stockUpdatedDate}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleLargeText}
              aria-pressed={largeText}
              title="Toggle Senior Citizen Large Text"
              className={`px-2 py-0.5 rounded-sm text-xs font-bold border cursor-pointer transition-colors ${
                largeText
                  ? "bg-[#0d6e6e] border-teal-400 text-white"
                  : "bg-white/10 border-white/25 text-white hover:bg-white/20"
              }`}
            >
              {largeText ? "A+" : "A"}
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              title="Switch Language (English / Hindi)"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-xs font-bold border border-white/25 bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "हिन्दी" : "English"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
