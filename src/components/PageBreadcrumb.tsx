import { ChevronRight } from "lucide-react";
import type { Language, PageRoute } from "../types/pharmacy";

interface PageBreadcrumbProps {
  route: PageRoute;
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

const ROUTE_LABELS: Record<PageRoute, { en: string; hi: string }> = {
  home: { en: "Overview", hi: "मुख्य पृष्ठ" },
  license: { en: "License & Pharmacist Register", hi: "लाइसेंस व फार्मासिस्ट रजिस्टर" },
  stock: { en: "Weekly Medicine Stock", hi: "साप्ताहिक दवा स्टॉक" },
  qr: { en: "Counter QR Standee", hi: "काउंटर QR स्टैंडी" },
  contact: { en: "Store Contact & Location", hi: "संपर्क और मानचित्र" },
  admin: { en: "Owner & Pharmacist Admin", hi: "ओनर एडमिन" },
};

export function PageBreadcrumb({ route, lang, onNavigate }: PageBreadcrumbProps) {
  if (route === "home") return null;
  const label = ROUTE_LABELS[route][lang];

  return (
    <nav
      aria-label="Breadcrumb"
      className="no-print bg-white border-b border-slate-200 py-2.5"
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center gap-1.5 text-sm text-slate-600">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="font-medium text-[#0d6e6e] hover:underline cursor-pointer"
        >
          {lang === "hi" ? "मुख्य पृष्ठ" : "Home"}
        </button>
        <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
        <span className="font-semibold text-[#0f2942]">{label}</span>
      </div>
    </nav>
  );
}
