import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Language, PageRoute, PharmacyConfig } from "../types/pharmacy";

interface FaqSectionProps {
  lang: Language;
  config: PharmacyConfig;
  onNavigate: (route: PageRoute) => void;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  actionLabel?: string;
  actionRoute?: PageRoute;
}

export function FaqSection({ lang, config, onNavigate }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>("license");

  const items: FaqItem[] =
    lang === "hi"
      ? [
          {
            id: "license",
            question: `क्या ${config.pharmacyName} एक लाइसेंस प्राप्त फ़ार्मेसी है?`,
            answer: `हाँ। ${config.pharmacyName} के पास वैध Form 21 रिटेल ड्रग लाइसेंस (${config.licenses.form21}, जारी: ${config.licenses.issueDate}) है। आप लाइसेंस और फ़ार्मासिस्ट विवरण कभी भी देख सकते हैं।`,
            actionLabel: "लाइसेंस विवरण देखें →",
            actionRoute: "license",
          },
          {
            id: "pharmacists",
            question: "क्या दवाइयाँ पंजीकृत फ़ार्मासिस्ट द्वारा दी जाती हैं?",
            answer: `हाँ। हमारे स्टोर पर ${config.pharmacists.length} D. Pharma पंजीकृत फ़ार्मासिस्ट (${config.pharmacists.map((p) => p.name).join(", ")}) हैं जो सही खुराक और दवा जांच सुनिश्चित करते हैं।`,
            actionLabel: "फ़ार्मासिस्ट प्रोफ़ाइल देखें →",
            actionRoute: "license",
          },
          {
            id: "stock",
            question: "दवा स्टॉक और कीमतें कितनी बार अपडेट होती हैं?",
            answer: `साप्ताहिक दवा स्टॉक सूची हर ${config.stockUpdatedDay} को अपडेट की जाती है। आने से पहले आप ऑनलाइन स्टॉक खोज सकते हैं या व्हाट्सएप से पुष्टि कर सकते हैं।`,
            actionLabel: "साप्ताहिक स्टॉक खोलें →",
            actionRoute: "stock",
          },
          {
            id: "location",
            question: `${config.pharmacyName} कहाँ स्थित है और समय क्या है?`,
            answer: `हमारा पता ${config.address} है। स्टोर समय: ${config.storeHours}।`,
            actionLabel: "पता व दिशा-निर्देश देखें →",
            actionRoute: "contact",
          },
        ]
      : [
          {
            id: "license",
            question: `How can I verify that ${config.pharmacyName} is a licensed pharmacy?`,
            answer: `${config.pharmacyName} holds an active Form 21 retail Drug Licence (${config.licenses.form21}, issued ${config.licenses.issueDate}) under proprietor ${config.licenses.holderName}. You can inspect full license & UP-PC details on our Credentials page.`,
            actionLabel: "View License & Pharmacist Details →",
            actionRoute: "license",
          },
          {
            id: "pharmacists",
            question: "Are medicines dispensed by qualified registered pharmacists?",
            answer: `Yes. Prescriptions are verified and dispensed under the supervision of ${config.pharmacists.length} UP Pharmacy Council registered D. Pharma pharmacists: ${config.pharmacists.map((p) => p.name).join(", ")}.`,
            actionLabel: "View Registered Pharmacists →",
            actionRoute: "license",
          },
          {
            id: "stock",
            question: "How often are medicine stock and prices updated on the portal?",
            answer: `Our public medicine availability list is updated weekly every ${config.stockUpdatedDay}. You can search by brand name or generic salt online, or confirm instant availability via WhatsApp before visiting.`,
            actionLabel: "Search Weekly Medicine Stock →",
            actionRoute: "stock",
          },
          {
            id: "location",
            question: `Where is ${config.pharmacyName} located and what are the store hours?`,
            answer: `We are located at ${config.address}. Store hours: ${config.storeHours}.`,
            actionLabel: "Get Store Directions & Contact →",
            actionRoute: "contact",
          },
        ];

  return (
    <section aria-labelledby="faq-heading" className="space-y-4">
      <div>
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0d6e6e] mb-1">
          {lang === "hi" ? "त्वरित उत्तर" : "Quick Answers"}
        </span>
        <h2 id="faq-heading" className="text-xl sm:text-2xl font-bold text-[#0f2942]">
          {lang === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
        </h2>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 px-5 sm:px-6 shadow-xs">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="py-3">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full flex items-center justify-between gap-4 text-left py-1.5 font-semibold text-[#0f2942] hover:text-[#0d6e6e] cursor-pointer"
              >
                <span className="text-sm sm:text-base">{item.question}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-slate-500 transition-transform ${
                    isOpen ? "rotate-180 text-[#0d6e6e]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="pt-2 pb-1 text-sm text-slate-600 leading-relaxed space-y-2">
                  <p>{item.answer}</p>
                  {item.actionLabel && item.actionRoute && (
                    <button
                      type="button"
                      onClick={() => onNavigate(item.actionRoute!)}
                      className="text-xs font-semibold text-[#0d6e6e] hover:underline cursor-pointer"
                    >
                      {item.actionLabel}
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
