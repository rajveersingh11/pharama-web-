import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpDown, Check, MessageCircle, Plus, Search, X } from "lucide-react";
import { TRANSLATIONS, translateAvailability } from "../data/i18n";
import type { AvailabilityStatus, Language, MedicineItem } from "../types/pharmacy";

interface StockSectionProps {
  medicines: MedicineItem[];
  hospitalView: boolean;
  onToggleHospitalView: (val: boolean) => void;
  stockUpdatedDay: string;
  whatsappNumber: string;
  lang: Language;
  initialQuery?: string;
}

type SortKey = "default" | "brand" | "status" | "ptc";

const PAGE_SIZE = 10;
const FILTERS: Array<"All" | AvailabilityStatus> = [
  "All",
  "In Stock",
  "Low Stock",
  "Out of Stock",
];

const STATUS_RANK: Record<AvailabilityStatus, number> = {
  "In Stock": 0,
  "Low Stock": 1,
  "Out of Stock": 2,
};

function badgeClasses(status: AvailabilityStatus): string {
  if (status === "Low Stock") return "bg-amber-100 text-amber-800";
  if (status === "Out of Stock") return "bg-red-100 text-red-800";
  return "bg-green-100 text-green-800";
}

function buildMedicineWhatsappUrl(whatsappNumber: string, item: MedicineItem): string {
  const phone = whatsappNumber.replace(/\D/g, "");
  const msg = encodeURIComponent(
    `Namaste, is ${item.brandName} (${item.packSize} - ${item.genericSalt}) currently available at your pharmacy?`
  );
  return `https://wa.me/${phone}?text=${msg}`;
}

function buildBatchWhatsappUrl(whatsappNumber: string, items: MedicineItem[]): string {
  const phone = whatsappNumber.replace(/\D/g, "");
  const lines = items.map(
    (item, i) => `${i + 1}. ${item.brandName} (${item.packSize}) — ${item.genericSalt}`
  );
  const msg = encodeURIComponent(
    `Namaste, please confirm current availability for these medicines:\n${lines.join("\n")}`
  );
  return `https://wa.me/${phone}?text=${msg}`;
}

export function StockSection({
  medicines,
  hospitalView,
  onToggleHospitalView,
  stockUpdatedDay,
  whatsappNumber,
  lang,
  initialQuery = "",
}: StockSectionProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [availabilityFilter, setAvailabilityFilter] = useState<"All" | AvailabilityStatus>("All");
  const [sortKey, setSortKey] = useState<SortKey>("default");
  const [sortAsc, setSortAsc] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);
  const t = TRANSLATIONS[lang].stock;

  useEffect(() => {
    setSearchQuery(initialQuery);
    setCurrentPage(1);
  }, [initialQuery]);

  // Press "/" to focus medicine search bar
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT";
      if (!isTyping && e.key === "/") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortAsc((v) => !v);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
    setCurrentPage(1);
  }

  function toggleSelectMedicine(brandName: string) {
    setSelectedBrands((prev) =>
      prev.includes(brandName)
        ? prev.filter((b) => b !== brandName)
        : [...prev, brandName]
    );
  }

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = medicines.filter((item) => {
      if (availabilityFilter !== "All" && item.availability !== availabilityFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.brandName.toLowerCase().includes(q) ||
        item.genericSalt.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q)
      );
    });

    if (sortKey === "default") return list;

    return [...list].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "brand") {
        cmp = a.brandName.localeCompare(b.brandName);
      } else if (sortKey === "status") {
        cmp = STATUS_RANK[a.availability] - STATUS_RANK[b.availability];
      } else if (sortKey === "ptc") {
        const numA = Number(a.ptc) || 0;
        const numB = Number(b.ptc) || 0;
        cmp = numA - numB;
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [medicines, searchQuery, availabilityFilter, sortKey, sortAsc]);

  const selectedItems = useMemo(
    () => medicines.filter((m) => selectedBrands.includes(m.brandName)),
    [medicines, selectedBrands]
  );

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(startIdx, startIdx + PAGE_SIZE);
  const endIdx = Math.min(startIdx + PAGE_SIZE, total);

  function filterLabel(filter: "All" | AvailabilityStatus): string {
    if (filter === "All") return t.all;
    return translateAvailability(filter, lang);
  }

  return (
    <section id="stock" className="no-print py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-5">
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0d6e6e] mb-1">
            {t.eyebrow} &bull; {stockUpdatedDay}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2942]">{t.title}</h1>
        </div>

        {/* Search, Filter & Hospital View Toolbar */}
        <div className="bg-white border border-slate-300 rounded-md p-4 mb-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="relative flex-1 min-w-[240px]">
            <Search
              className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchRef}
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={`${t.searchPlaceholder} (Press /)`}
              aria-label={t.searchPlaceholder}
              className="w-full min-h-[44px] pl-11 pr-4 py-2 rounded-md border border-slate-300 bg-[#f8fafc] text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0d6e6e]"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by Availability">
            {FILTERS.map((filter) => {
              const active = availabilityFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setAvailabilityFilter(filter);
                    setCurrentPage(1);
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-sm text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0d6e6e] text-white border-[#0d6e6e]"
                      : "bg-[#f8fafc] text-slate-600 border-slate-300 hover:border-slate-400"
                  }`}
                >
                  {filterLabel(filter)}
                </button>
              );
            })}
          </div>

          <label className="inline-flex items-center gap-2.5 cursor-pointer select-none min-h-[38px]">
            <input
              type="checkbox"
              checked={hospitalView}
              onChange={(e) => onToggleHospitalView(e.target.checked)}
              className="sr-only peer"
            />
            <span className="w-11 h-6 bg-slate-300 peer-checked:bg-[#0d6e6e] rounded-full relative transition-colors shrink-0 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow-xs after:transition-transform peer-checked:after:translate-x-5" />
            <span className="text-sm font-semibold text-[#0f2942]">{t.hospitalToggle}</span>
          </label>
        </div>

        {/* Active Filter Chip */}
        {(searchQuery.trim() || availabilityFilter !== "All") && (
          <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
            <span className="font-semibold text-slate-500">Active Filters:</span>
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#e6f4f4] text-[#0f2942] font-semibold border border-teal-200 cursor-pointer"
              >
                <span>Search: &ldquo;{searchQuery.trim()}&rdquo;</span>
                <X className="w-3.5 h-3.5 text-[#0d6e6e]" />
              </button>
            )}
            {availabilityFilter !== "All" && (
              <button
                type="button"
                onClick={() => {
                  setAvailabilityFilter("All");
                  setCurrentPage(1);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#e6f4f4] text-[#0f2942] font-semibold border border-teal-200 cursor-pointer"
              >
                <span>Status: {filterLabel(availabilityFilter)}</span>
                <X className="w-3.5 h-3.5 text-[#0d6e6e]" />
              </button>
            )}
          </div>
        )}

        {/* Combined Multi-Medicine WhatsApp Inquiry Bar */}
        {selectedItems.length > 0 && (
          <div className="mb-3 p-3.5 rounded-md bg-[#0f2942] text-white flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm">
              <strong className="tabular-nums">{selectedItems.length}</strong>{" "}
              {selectedItems.length === 1 ? "medicine" : "medicines"} selected for inquiry:{" "}
              <span className="text-slate-300">
                {selectedItems.map((i) => i.brandName).join(", ")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedBrands([])}
                className="px-3 py-1.5 rounded-sm border border-white/25 text-xs font-semibold hover:bg-white/10 cursor-pointer"
              >
                Clear
              </button>
              <a
                href={buildBatchWhatsappUrl(whatsappNumber, selectedItems)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#16a34a] hover:bg-[#15803d] text-white text-xs sm:text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Combined WhatsApp Inquiry</span>
              </a>
            </div>
          </div>
        )}

        {/* Stock Card Container */}
        <div className="bg-white border border-slate-300 rounded-md overflow-hidden">
          {total === 0 ? (
            <div className="py-10 px-5 text-center flex flex-col items-center gap-3 text-slate-600">
              <p>No medicines match your current search or availability filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setAvailabilityFilter("All");
                  setCurrentPage(1);
                }}
                className="min-h-[42px] px-4 py-2 rounded-md border border-[#0f2942] text-[#0f2942] font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Clear Search &amp; Filters
              </button>
            </div>
          ) : (
            <>
              {/* Mobile Stacked Medicine Cards (<640px) */}
              <div className="sm:hidden divide-y divide-slate-200" aria-label="Medicine Stock List">
                {pageRows.map((item, idx) => {
                  const isSelected = selectedBrands.includes(item.brandName);
                  return (
                    <article key={`${item.brandName}-${idx}`} className="p-4 flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-base text-[#0f2942]">{item.brandName}</h3>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-semibold shrink-0 ${badgeClasses(
                            item.availability
                          )}`}
                        >
                          {translateAvailability(item.availability, lang)}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700">
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery(item.genericSalt);
                            setCurrentPage(1);
                          }}
                          title="Find other brands with this exact salt"
                          className="text-left hover:text-[#0d6e6e] hover:underline cursor-pointer"
                        >
                          {item.genericSalt}
                        </button>
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 tabular-nums">
                          <span>Mfr: {item.manufacturer}</span>
                          <span>Pack: {item.packSize}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleSelectMedicine(item.brandName)}
                            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-sm border text-xs font-semibold cursor-pointer ${
                              isSelected
                                ? "bg-[#0f2942] text-white border-[#0f2942]"
                                : "bg-white text-[#0f2942] border-slate-300"
                            }`}
                          >
                            {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            <span>Slip</span>
                          </button>
                          <a
                            href={buildMedicineWhatsappUrl(whatsappNumber, item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-[#16a34a] text-white text-xs font-semibold"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>{t.askWhatsapp}</span>
                          </a>
                        </div>
                      </div>
                      {hospitalView && (
                        <div className="flex flex-wrap gap-4 pt-2 border-t border-dashed border-slate-200 text-sm font-semibold text-[#0f2942] tabular-nums">
                          <span>PTR: {item.ptr === "—" ? "—" : `₹${item.ptr}`}</span>
                          <span>PTC / MRP: {item.ptc === "—" ? "—" : `₹${item.ptc}`}</span>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {/* Desktop / Tablet Table (>=640px) */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead className="bg-[#0f2942] text-white">
                    <tr>
                      <th className="py-3.5 px-4 text-sm font-semibold whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleSort("brand")}
                          className="inline-flex items-center gap-1.5 hover:text-teal-300 cursor-pointer"
                        >
                          <span>{t.colBrand}</span>
                          <ArrowUpDown className="w-3.5 h-3.5 opacity-80" />
                        </button>
                      </th>
                      <th className="py-3.5 px-4 text-sm font-semibold whitespace-nowrap">
                        {t.colSalt}
                      </th>
                      <th className="py-3.5 px-4 text-sm font-semibold whitespace-nowrap">
                        {t.colMfr}
                      </th>
                      <th className="py-3.5 px-4 text-sm font-semibold whitespace-nowrap">
                        {t.colPack}
                      </th>
                      <th className="py-3.5 px-4 text-sm font-semibold whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleSort("status")}
                          className="inline-flex items-center gap-1.5 hover:text-teal-300 cursor-pointer"
                        >
                          <span>{t.colStatus}</span>
                          <ArrowUpDown className="w-3.5 h-3.5 opacity-80" />
                        </button>
                      </th>
                      {hospitalView && (
                        <>
                          <th className="py-3.5 px-4 text-sm font-semibold whitespace-nowrap tabular-nums">
                            PTR (&#8377;)
                          </th>
                          <th className="py-3.5 px-4 text-sm font-semibold whitespace-nowrap tabular-nums">
                            <button
                              type="button"
                              onClick={() => toggleSort("ptc")}
                              className="inline-flex items-center gap-1.5 hover:text-teal-300 cursor-pointer"
                            >
                              <span>PTC / MRP (&#8377;)</span>
                              <ArrowUpDown className="w-3.5 h-3.5 opacity-80" />
                            </button>
                          </th>
                        </>
                      )}
                      <th className="py-3.5 px-4 text-sm font-semibold whitespace-nowrap text-right">
                        {t.colAction}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {pageRows.map((item, idx) => {
                      const isSelected = selectedBrands.includes(item.brandName);
                      return (
                        <tr key={`${item.brandName}-${idx}`} className="hover:bg-slate-50">
                          <td className="py-3.5 px-4 font-semibold text-[#0f2942]">
                            {item.brandName}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery(item.genericSalt);
                                setCurrentPage(1);
                              }}
                              title="Click to compare all brands with this Generic Salt"
                              className="text-left hover:text-[#0d6e6e] hover:underline cursor-pointer"
                            >
                              {item.genericSalt}
                            </button>
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">{item.manufacturer}</td>
                          <td className="py-3.5 px-4 text-slate-700 tabular-nums whitespace-nowrap">
                            {item.packSize}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-sm text-xs sm:text-sm font-semibold whitespace-nowrap ${badgeClasses(
                                item.availability
                              )}`}
                            >
                              {translateAvailability(item.availability, lang)}
                            </span>
                          </td>
                          {hospitalView && (
                            <>
                              <td className="py-3.5 px-4 tabular-nums text-slate-800 whitespace-nowrap">
                                {item.ptr === "—" ? "—" : `₹${item.ptr}`}
                              </td>
                              <td className="py-3.5 px-4 tabular-nums font-medium text-[#0f2942] whitespace-nowrap">
                                {item.ptc === "—" ? "—" : `₹${item.ptc}`}
                              </td>
                            </>
                          )}
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => toggleSelectMedicine(item.brandName)}
                                title="Add to combined WhatsApp inquiry slip"
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm border text-xs font-semibold cursor-pointer ${
                                  isSelected
                                    ? "bg-[#0f2942] text-white border-[#0f2942]"
                                    : "bg-white hover:bg-slate-100 text-[#0f2942] border-slate-300"
                                }`}
                              >
                                {isSelected ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5" />
                                )}
                                <span>Slip</span>
                              </button>
                              <a
                                href={buildMedicineWhatsappUrl(whatsappNumber, item)}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Ask about ${item.brandName} on WhatsApp`}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-green-50 hover:bg-[#16a34a] text-[#15803d] hover:text-white border border-green-200 text-xs font-semibold transition-colors whitespace-nowrap"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>{t.askWhatsapp}</span>
                              </a>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 bg-[#f8fafc] border-t border-slate-200">
                <span className="text-sm text-slate-600 tabular-nums">
                  Showing {startIdx + 1}&ndash;{endIdx} of {total} medicines
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-sm bg-white border border-slate-300 text-sm font-semibold text-[#0f2942] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="text-sm font-semibold text-[#0f2942] tabular-nums">
                    Page {safePage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-sm bg-white border border-slate-300 text-sm font-semibold text-[#0f2942] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <p className="mt-3 text-sm text-slate-500 italic">
          {t.disclaimerPrefix} {stockUpdatedDay}. {t.disclaimerSuffix}
        </p>
      </div>
    </section>
  );
}
