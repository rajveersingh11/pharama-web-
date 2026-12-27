import { MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { PharmacyConfig } from "../types/pharmacy";

interface FooterContactProps {
  config: PharmacyConfig;
  whatsappUrl: string;
  onOpenAdmin: () => void;
}

export function FooterContact({ config, whatsappUrl, onOpenAdmin }: FooterContactProps) {
  const telHref = `tel:${config.emergencyPhone.replace(/\s+/g, "")}`;

  return (
    <>
      <footer className="no-print bg-[#0f2942] text-[#f8fafc] py-6 pb-24 lg:pb-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-slate-300">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
            <span>
              <strong>Drug License:</strong> {config.licenses.form20}
            </span>
            <span aria-hidden="true">&bull;</span>
            <span>
              <strong>GSTIN:</strong> {config.licenses.gstin}
            </span>
            <span aria-hidden="true">&bull;</span>
            <span>
              <strong>Pharmacist Reg. No.:</strong>{" "}
              {(config.pharmacists.find((p) => p.isPrimary) || config.pharmacists[0])
                ?.registrationNo || "Pending Assignment"}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 w-fit px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Owner / Pharmacist Admin</span>
          </button>
        </div>
      </footer>

      {/* Sticky Mobile Action Bar */}
      <div
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 gap-2.5 px-3.5 py-2.5 bg-white/95 backdrop-blur border-t border-slate-200 shadow-[0_-4px_12px_rgba(15,41,66,0.08)]"
        role="region"
        aria-label="Quick Contact Actions"
      >
        <a
          href={telHref}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-lg border border-[#0f2942] text-[#0f2942] font-semibold text-sm tabular-nums"
        >
          <Phone className="w-4 h-4" />
          <span>Call Store</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-lg bg-[#16a34a] text-white font-semibold text-sm"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
