import { useState } from "react";
import { ArrowRight, MessageCircle, Search } from "lucide-react";
import { TRANSLATIONS } from "../data/i18n";
import type { Language, PageRoute, PharmacyConfig, StoreMode } from "../types/pharmacy";

interface HeroOverviewProps {
  config: PharmacyConfig;
  storeMode: StoreMode;
  onChangeStoreMode: (mode: StoreMode) => void;
  stockUpdatedDate: string;
  medicineCount: number;
  lang: Language;
  onNavigate: (route: PageRoute) => void;
  onQuickSearch: (query: string) => void;
}

export function HeroOverview({
  config,
  storeMode,
  onChangeStoreMode,
  stockUpdatedDate,
  medicineCount,
  lang,
  onNavigate,
  onQuickSearch,
}: HeroOverviewProps) {
  const [quickQuery, setQuickQuery] = useState("");
  const telHref = `tel:${config.emergencyPhone.replace(/\s+/g, "")}`;
  const t = TRANSLATIONS[lang].hero;

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    onQuickSearch(quickQuery);
  }

  return (
    <section id="home" className="no-print py-6 sm:py-8">
      <div className="max-w-6xl mx-auto px-4 space-y-6">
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

            <div className="p-5 sm:p-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2942] mb-1">
                {config.pharmacyName}
              </h1>
              <p className="text-slate-600 text-sm sm:text-base mb-5">{t.subtitle}</p>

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
      </div>
    </section>
  );
}
