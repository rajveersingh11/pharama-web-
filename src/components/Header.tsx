import { useMemo, useState } from "react";
import { Menu, MessageCircle, ShieldCheck, X } from "lucide-react";
import { TRANSLATIONS } from "../data/i18n";
import type { Language, PageRoute, PharmacyConfig } from "../types/pharmacy";

interface HeaderProps {
  config: PharmacyConfig;
  whatsappUrl: string;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  lang: Language;
}

function isStoreOpenNow(hoursStr: string): boolean {
  const match = hoursStr.match(
    /(\d{1,2}):(\d{2})\s*(AM|PM)\s*[–-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i
  );
  if (!match) return true;
  const toMinutes = (h: string, m: string, meridiem: string) => {
    let hour = Number(h) % 12;
    if (meridiem.toUpperCase() === "PM") hour += 12;
    return hour * 60 + Number(m);
  };
  const openMin = toMinutes(match[1], match[2], match[3]);
  const closeMin = toMinutes(match[4], match[5], match[6]);
  const now = new Date();
  const curMin = now.getHours() * 60 + now.getMinutes();
  return curMin >= openMin && curMin <= closeMin;
}

export function Header({
  config,
  whatsappUrl,
  currentRoute,
  onNavigate,
  lang,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;
  const isAdminView = currentRoute === "admin";
  const isOpen = useMemo(() => isStoreOpenNow(config.storeHours), [config.storeHours]);

  const navLinks: Array<{ route: PageRoute; label: string }> = [
    { route: "home", label: t.overview },
    { route: "license", label: t.credentials },
    { route: "stock", label: t.stock },
    { route: "qr", label: t.qr },
    { route: "contact", label: t.contact },
  ];

  return (
    <header className="no-print sticky top-0 z-50 bg-white border-b border-slate-300">
      {/* Brand Row */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigate("home");
          }}
          className="flex items-center gap-3 min-w-0 text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-md bg-[#0f2942] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
              <path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6V4z" />
            </svg>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-bold text-[#0f2942] text-base sm:text-lg truncate max-w-[210px] sm:max-w-[360px]">
              {config.pharmacyName}
            </span>
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="font-semibold text-[#0d6e6e]">{config.cityBadge}</span>
              <span aria-hidden="true">&bull;</span>
              <span
                className={`inline-flex items-center gap-1 font-semibold ${
                  isOpen ? "text-[#16a34a]" : "text-slate-500"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isOpen ? "bg-[#16a34a]" : "bg-slate-400"
                  }`}
                />
                {isOpen ? t.openNow : t.closedNow}
              </span>
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(isAdminView ? "home" : "admin")}
            className={`hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              isAdminView
                ? "bg-[#0f2942] text-white border-[#0f2942]"
                : "bg-white text-[#0f2942] border-slate-300 hover:bg-slate-50"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isAdminView ? t.backToPortal : t.admin}</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-md bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.whatsappCall}</span>
          </a>

          {!isAdminView && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-300 text-[#0f2942] cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>

      {/* Institutional Tab Navigation Bar (Desktop) */}
      {!isAdminView && (
        <div className="hidden lg:block bg-[#f8fafc] border-t border-slate-200">
          <nav
            className="max-w-6xl mx-auto px-4 flex items-center gap-1"
            aria-label="Primary Navigation"
          >
            {navLinks.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  aria-current={active ? "page" : undefined}
                  className={`px-4 py-2.5 text-sm whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                    active
                      ? "border-[#0d6e6e] text-[#0f2942] font-bold bg-white"
                      : "border-transparent font-medium text-slate-600 hover:text-[#0f2942] hover:border-slate-300"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {!isAdminView && mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1">
          {navLinks.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.route);
                }}
                className={`px-3 py-2.5 rounded-md text-left text-base cursor-pointer ${
                  active
                    ? "bg-[#e6f4f4] text-[#0f2942] font-bold border-l-4 border-[#0d6e6e]"
                    : "font-medium text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate("admin");
            }}
            className="mt-2 px-3 py-2.5 rounded-md text-center text-sm font-semibold text-white bg-[#0f2942]"
          >
            {t.admin}
          </button>
        </div>
      )}
    </header>
  );
}
