import { useState } from "react";
import { ArrowRight, BadgeCheck, MessageCircle, Search, UserCheck } from "lucide-react";
import { TRANSLATIONS, translateAvailability } from "../data/i18n";
import type { Language, MedicineItem, PageRoute, PharmacyConfig, StoreMode } from "../types/pharmacy";
import { FaqSection } from "./FaqSection";

interface HeroOverviewProps {
  config: PharmacyConfig;
  storeMode: StoreMode;
  onChangeStoreMode: (mode: StoreMode) => void;
  stockUpdatedDate: string;
  medicineCount: number;
  medicines: MedicineItem[];
  lang: Language;
  onNavigate: (route: PageRoute) => void;
  onQuickSearch: (query: string) => void;
}

function DosageFormIcon({ packSize }: { packSize: string }) {
  const lower = packSize.toLowerCase();
  if (lower.includes("iv fluid") || lower.includes("500ml") || lower.includes("bottle")) {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0d6e6e] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M9 3h6M10 3v3l-3 4v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9l-3-4V3" />
        <path d="M7 14h10" />
      </svg>
    );
  }
  if (lower.includes("tablet") || lower.includes("tab")) {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0d6e6e] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <circle cx="9" cy="9" r="1.2" fill="currentColor" />
        <circle cx="15" cy="9" r="1.2" fill="currentColor" />
        <circle cx="9" cy="15" r="1.2" fill="currentColor" />
        <circle cx="15" cy="15" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0d6e6e] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M10.5 20.5 19 12a4.95 4.95 0 1 0-7-7L3.5 13.5a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  );
}

export function HeroOverview({
  config,
  storeMode,
  onChangeStoreMode,
  stockUpdatedDate,
  medicineCount,
  medicines,
  lang,
  onNavigate,
  onQuickSearch,
}: HeroOverviewProps) {
  const [quickQuery, setQuickQuery] = useState("");
  const telHref = `tel:${config.emergencyPhone.replace(/\s+/g, "")}`;
  const t = TRANSLATIONS[lang].hero;
  const featuredMedicines = medicines.slice(0, 3);
  const isHospitalView = storeMode === "hospital";

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    onQuickSearch(quickQuery);
  }

  return (
    <section id="home" className="no-print py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 space-y-12">
        {/* Search-First Medicine Lookup Bar (Tata 1mg / Jan Aushadhi pattern) */}
        <div className="bg-white border border-slate-300 rounded-md p-4 sm:p-5">
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col sm:flex-row gap-2.5"
            role="search"
            aria-label="Quick Medicine Search"
          >
            <div className="relative flex-1">
              <Search
                className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder={
                  lang === "hi"
                    ? "दवा का नाम, जेनेरिक साल्ट या कंपनी खोजें (जैसे Dolo-650, Paracetamol)..."
                    : "Search weekly medicine stock by Brand, Generic Salt, or Company (e.g. Dolo-650, Paracetamol)..."
                }
                className="w-full min-h-[46px] pl-11 pr-4 py-2 rounded-md border border-slate-300 bg-[#f8fafc] text-base text-[#1e293b] focus:outline-none focus:ring-2 focus:ring-[#0d6e6e]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2 rounded-md bg-[#0d6e6e] hover:bg-[#0a5858] text-white font-semibold cursor-pointer whitespace-nowrap"
            >
              <span>{lang === "hi" ? "स्टॉक खोजें" : "Search Stock"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Two-Column Official Store Record & Ruled Compliance Register */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
          {/* Left: Official Pharmacy Record */}
          <div className="bg-white border border-slate-300 rounded-md overflow-hidden">
            <div className="bg-[#0f2942] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                {lang === "hi" ? "पंजीकृत मेडिकल स्टोर विवरण" : "Official Store Record"}
              </span>
              <div
                className="inline-flex bg-white/10 p-0.5 rounded-sm border border-white/20"
                role="group"
                aria-label="Pharmacy Store Type"
              >
                <button
                  type="button"
                  onClick={() => onChangeStoreMode("retail")}
                  className={`px-2.5 py-1 rounded-xs text-xs font-semibold cursor-pointer transition-colors ${
                    storeMode === "retail"
                      ? "bg-[#0d6e6e] text-white"
                      : "text-slate-200 hover:text-white"
                  }`}
                >
                  {t.retail}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeStoreMode("hospital")}
                  className={`px-2.5 py-1 rounded-xs text-xs font-semibold cursor-pointer transition-colors ${
                    storeMode === "hospital"
                      ? "bg-[#0d6e6e] text-white"
                      : "text-slate-200 hover:text-white"
                  }`}
                >
                  {t.hospital}
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="rounded-md overflow-hidden border border-slate-200 bg-slate-100 h-40 sm:h-48">
                <img
                  src="/images/store-banner.jpg"
                  alt={`${config.pharmacyName} — Licensed Pharmacy Counter in ${config.cityBadge}`}
                  className="w-full h-full object-cover block"
                />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2942] mb-1">
                  {config.pharmacyName}
                </h1>
                <p className="text-slate-600 text-sm sm:text-base">{t.subtitle}</p>
              </div>

              <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm sm:text-base">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1">
                  <dt className="font-semibold text-slate-500">{t.addressLabel}</dt>
                  <dd className="text-[#0f2942] font-medium">{config.address}</dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1">
                  <dt className="font-semibold text-slate-500">{t.hoursLabel}</dt>
                  <dd className="text-[#0f2942] font-medium tabular-nums">
                    {config.storeHours}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1">
                  <dt className="font-semibold text-slate-500">{t.phoneLabel}</dt>
                  <dd>
                    <a
                      href={telHref}
                      className="font-bold text-[#16a34a] hover:underline tabular-nums"
                    >
                      {config.emergencyPhone}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate("stock")}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-[#0d6e6e] hover:bg-[#0a5858] text-white text-sm sm:text-base font-semibold cursor-pointer"
                >
                  <span>{t.viewStock}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("license")}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-white border border-[#0f2942] text-[#0f2942] hover:bg-slate-50 text-sm sm:text-base font-semibold cursor-pointer"
                >
                  <span>{t.verifyLicense}</span>
                </button>
                <a
                  href={`https://wa.me/${config.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
                    "Namaste, I am sending my doctor's prescription photo to check medicine availability before visiting."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-[#16a34a] hover:bg-[#15803d] text-white text-sm sm:text-base font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === "hi" ? "व्हाट्सएप पर पर्चा भेजें" : "Send Rx on WhatsApp"}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Ruled UPFSDA Compliance Register Table */}
          <div className="bg-white border border-slate-300 rounded-md overflow-hidden">
            <div className="bg-[#f8fafc] border-b border-slate-300 px-5 py-3.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0f2942]">
                {t.snapshotTitle}
              </h2>
              <span className="text-xs font-semibold text-[#0d6e6e] tabular-nums">
                {config.circularRef}
              </span>
            </div>

            <table className="w-full border-collapse text-sm">
              <tbody className="divide-y divide-slate-200 tabular-nums">
                <tr className="hover:bg-slate-50">
                  <th scope="row" className="py-3 px-4 text-left font-semibold text-slate-600">
                    Drug License (Form 20)
                  </th>
                  <td className="py-3 px-4 font-bold text-[#0f2942]">
                    {config.licenses.form20}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate("license")}
                      className="text-xs font-semibold text-[#0d6e6e] hover:underline cursor-pointer"
                    >
                      Verify
                    </button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <th scope="row" className="py-3 px-4 text-left font-semibold text-slate-600">
                    Schedule C/C1 (Form 21)
                  </th>
                  <td className="py-3 px-4 font-bold text-[#0f2942]">
                    {config.licenses.form21}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate("license")}
                      className="text-xs font-semibold text-[#0d6e6e] hover:underline cursor-pointer"
                    >
                      Verify
                    </button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <th scope="row" className="py-3 px-4 text-left font-semibold text-slate-600">
                    Registered Pharmacist
                  </th>
                  <td className="py-3 px-4 text-[#0f2942]">
                    {(() => {
                      const primary =
                        config.pharmacists.find((p) => p.isPrimary) || config.pharmacists[0];
                      const extraCount = Math.max(0, config.pharmacists.length - 1);
                      if (!primary) {
                        return (
                          <div className="text-xs font-semibold text-amber-700">
                            Pending Assignment
                          </div>
                        );
                      }
                      return (
                        <>
                          <div className="font-bold">
                            {primary.name}
                            {extraCount > 0 && (
                              <span className="ml-1.5 text-xs font-semibold text-[#0d6e6e]">
                                (+{extraCount} more)
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500">
                            {primary.registrationNo}
                          </div>
                        </>
                      );
                    })()}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate("license")}
                      className="text-xs font-semibold text-[#0d6e6e] hover:underline cursor-pointer"
                    >
                      Profile
                    </button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <th scope="row" className="py-3 px-4 text-left font-semibold text-slate-600">
                    Weekly Medicine Stock
                  </th>
                  <td className="py-3 px-4 text-[#0f2942]">
                    <div className="font-bold">{medicineCount} Listed</div>
                    <div className="text-xs text-[#16a34a] font-medium">
                      {stockUpdatedDate}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate("stock")}
                      className="text-xs font-semibold text-[#0d6e6e] hover:underline cursor-pointer"
                    >
                      Open
                    </button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <th scope="row" className="py-3 px-4 text-left font-semibold text-slate-600">
                    Counter QR Placard
                  </th>
                  <td className="py-3 px-4 font-semibold text-[#16a34a]">
                    A4 Print Ready
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate("qr")}
                      className="text-xs font-semibold text-[#0d6e6e] hover:underline cursor-pointer"
                    >
                      Print
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Featured Medicine Stock Preview (3 Cards, Unboxed) */}
        <section aria-labelledby="featured-stock-heading" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0d6e6e] mb-1">
                {t.featuredEyebrow}
              </span>
              <h2 id="featured-stock-heading" className="text-xl sm:text-2xl font-bold text-[#0f2942]">
                {t.featuredTitle}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">{t.featuredSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("stock")}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-2 rounded-md border border-[#0d6e6e] text-[#0d6e6e] hover:bg-[#0d6e6e] hover:text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.viewAllStock}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredMedicines.map((item) => {
              const statusBadge =
                item.availability === "Low Stock"
                  ? "bg-amber-100 text-amber-900"
                  : item.availability === "Out of Stock"
                    ? "bg-red-100 text-red-900"
                    : "bg-emerald-100 text-emerald-900";
              return (
                <article
                  key={item.brandName}
                  className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 uppercase tracking-wide">
                        <DosageFormIcon packSize={item.packSize} />
                        <span>{item.packSize}</span>
                      </span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-sm ${statusBadge}`}>
                        {translateAvailability(item.availability, lang)}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0f2942]">{item.brandName}</h3>
                    <p className="text-xs text-slate-600 mt-1">{item.genericSalt}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 tabular-nums">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        {t.retailPriceLabel}
                      </div>
                      <div className="text-lg font-bold text-[#0f2942]">&#8377;{item.ptc}</div>
                    </div>
                    {isHospitalView && (
                      <div className="text-right">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          {t.ptrPriceLabel}
                        </div>
                        <div className="text-sm font-bold text-[#0d6e6e]">&#8377;{item.ptr}</div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Qualified Registered Pharmacists (Minimal Profile Cards) */}
        <section aria-labelledby="team-heading" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0d6e6e] mb-1">
                {t.teamEyebrow}
              </span>
              <h2 id="team-heading" className="text-xl sm:text-2xl font-bold text-[#0f2942]">
                {t.teamTitle}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">{t.teamSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("license")}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-2 rounded-md border border-[#0f2942] text-[#0f2942] hover:bg-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.verifyLicense}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {config.pharmacists.map((pharm) => (
              <article
                key={pharm.id}
                className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-3.5 shadow-xs"
              >
                {pharm.photoUrl ? (
                  <img
                    src={pharm.photoUrl}
                    alt={pharm.name}
                    loading="lazy"
                    className="w-14 h-14 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <UserCheck className="w-6 h-6 text-[#0d6e6e]" aria-hidden="true" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-[#0f2942] truncate">
                      {pharm.name}
                    </h3>
                    {pharm.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-sm shrink-0">
                        <BadgeCheck className="w-3 h-3" aria-hidden="true" />
                        UP-PC
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 truncate">D. Pharma</p>
                  <p className="text-xs font-semibold text-[#0d6e6e] mt-0.5 tabular-nums truncate">
                    {pharm.registrationNo}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Single Accessible FAQ Accordion */}
        <FaqSection lang={lang} config={config} onNavigate={onNavigate} />
      </div>
    </section>
  );
}
