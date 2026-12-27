import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { Language, PharmacyConfig } from "../types/pharmacy";
import { CopyButton } from "./CopyButton";

interface ContactPageProps {
  config: PharmacyConfig;
  whatsappUrl: string;
  lang: Language;
}

export function ContactPage({ config, whatsappUrl, lang }: ContactPageProps) {
  const telHref = `tel:${config.emergencyPhone.replace(/\s+/g, "")}`;
  const isHindi = lang === "hi";

  return (
    <section className="no-print py-9 sm:py-11">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0d6e6e] mb-1">
            {isHindi ? "दुकान का पता व संपर्क" : "Store Location & Patient Inquiry"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2942]">
            {isHindi ? "संपर्क और मानचित्र" : "Store Contact & Directions"}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6">
          {/* Left: Full Store Contact Details */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold text-[#0f2942] mb-4">
                {config.pharmacyName}
              </h2>

              <dl className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0d6e6e] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {isHindi ? "पंजीकृत पता" : "Registered Store Address"}
                    </dt>
                    <dd className="text-base text-slate-800 flex flex-wrap items-center gap-2">
                      <span>{config.address}</span>
                      <CopyButton value={config.address} />
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0d6e6e] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {isHindi ? "खुलने का समय" : "Store Timings"}
                    </dt>
                    <dd className="text-base text-slate-800 tabular-nums">
                      {config.storeHours}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#0d6e6e] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {isHindi ? "आपातकालीन फ़ोन" : "Emergency & Inquiry Phone"}
                    </dt>
                    <dd className="text-base font-bold text-[#0f2942] tabular-nums">
                      {config.emergencyPhone}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0d6e6e] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Email
                    </dt>
                    <dd className="text-base text-slate-800">{config.email}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
              <a
                href={telHref}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg border border-[#0f2942] text-[#0f2942] hover:bg-slate-50 font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>Call {config.emergencyPhone}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Inquiry</span>
              </a>
              <a
                href={`https://wa.me/${config.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
                  "Namaste, I am sending my doctor's prescription photo to check medicine availability before visiting."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#0d6e6e] hover:bg-[#0a5858] text-white font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isHindi ? "पर्चा भेजें (WhatsApp)" : "Send Rx on WhatsApp"}</span>
              </a>
            </div>
          </div>

          {/* Right: Google Maps Pin & Compliance Summary */}
          <div className="flex flex-col gap-5">
            <div className="bg-[#0f2942] text-white rounded-xl p-6 flex-1 flex flex-col items-center justify-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                <MapPin className="w-7 h-7 text-green-400" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Store Location Pin (Google Maps)
              </h3>
              <p className="text-sm text-slate-300 tabular-nums">
                {config.mapCoordinatesLabel}
              </p>
              <a
                href={config.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0d6e6e] hover:bg-[#0a5858] text-white text-sm font-semibold transition-colors"
              >
                Open Directions in Google Maps
              </a>
            </div>

            <div className="bg-[#e6f4f4] border border-teal-200 rounded-xl p-4 flex items-start gap-3 text-sm text-[#0f2942]">
              <ShieldCheck className="w-5 h-5 text-[#0d6e6e] shrink-0 mt-0.5" />
              <div>
                <strong>UPFSDA Inspection &amp; Verification:</strong> All records on this portal match Circular{" "}
                <strong className="tabular-nums">{config.circularRef}</strong>. No login or OTP is required to verify licenses or stock.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
