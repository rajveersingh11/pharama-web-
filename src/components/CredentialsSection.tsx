import { useEffect, useState } from "react";
import { BadgeCheck, FileText, Snowflake, X } from "lucide-react";
import { TRANSLATIONS } from "../data/i18n";
import type { Language, PharmacyConfig } from "../types/pharmacy";
import { CopyButton } from "./CopyButton";

interface CredentialsSectionProps {
  config: PharmacyConfig;
  lang: Language;
}

type CertificateModalData = {
  title: string;
  number: string;
  imageUrl: string;
};

export function CredentialsSection({ config, lang }: CredentialsSectionProps) {
  const { licenses, pharmacists, certificates } = config;
  const t = TRANSLATIONS[lang].credentials;
  const [modalCert, setModalCert] = useState<CertificateModalData | null>(null);

  useEffect(() => {
    if (!modalCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalCert]);

  const licenseRows = [
    {
      form: "Form 20",
      scope: "Retail — General Allopathic Drugs",
      number: licenses.form20,
      certUrl: certificates.form20,
      modalTitle: "UPFSDA Retail Drug License — Form 20",
    },
    {
      form: "Form 21",
      scope: "Retail — Schedule C & C(1) Biologicals",
      number: licenses.form21,
      certUrl: certificates.form21,
      modalTitle: "UPFSDA Schedule C/C1 License — Form 21",
    },
    {
      form: "Form 20B",
      scope: "Wholesale — General Drugs",
      number: licenses.form20B,
      certUrl: "",
      modalTitle: "UPFSDA Wholesale License — Form 20B",
    },
    {
      form: "Form 21B",
      scope: "Wholesale — Schedule C & C(1)",
      number: licenses.form21B,
      certUrl: "",
      modalTitle: "UPFSDA Wholesale License — Form 21B",
    },
  ];

  return (
    <section id="credentials" className="no-print py-8">
      <div className="max-w-6xl mx-auto px-4 space-y-6">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0d6e6e] mb-1">
            {t.eyebrow}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2942]">{t.title}</h1>
        </div>

        {/* Register A: Drug License Details */}
        <article className="bg-white border border-slate-300 rounded-md overflow-hidden">
          <div className="bg-[#0f2942] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white">
              {t.cardALabel}: {t.cardATitle}
            </h2>
            <span className="text-xs font-semibold bg-[#0d6e6e] text-white px-2.5 py-0.5 rounded-sm">
              {t.validActive}
            </span>
          </div>

          <div className="p-5 space-y-5">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base border-b border-slate-200 pb-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Pharmacy Name &amp; Registered Premises
                </dt>
                <dd className="mt-0.5 text-slate-800">
                  <strong className="text-[#0f2942]">{config.pharmacyName}</strong>
                  <br />
                  {config.address}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  License Holder&rsquo;s Name &amp; Address
                </dt>
                <dd className="mt-0.5 text-slate-800">
                  <strong className="text-[#0f2942]">{licenses.holderName}</strong>
                  <br />
                  {licenses.holderAddress}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  License Validity Period
                </dt>
                <dd className="mt-0.5 font-bold text-[#0f2942] tabular-nums">
                  {licenses.issueDate} &ndash; {licenses.validUpto}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  GSTIN Number
                </dt>
                <dd className="mt-0.5 font-bold text-[#0f2942] tabular-nums flex items-center gap-2">
                  <span>{licenses.gstin}</span>
                  <CopyButton value={licenses.gstin} />
                </dd>
              </div>
            </dl>

            <div className="overflow-x-auto border border-slate-200 rounded-sm">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#f8fafc] border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">License Form</th>
                    <th className="py-2.5 px-4 font-semibold">Authorized Scope</th>
                    <th className="py-2.5 px-4 font-semibold">License Number</th>
                    <th className="py-2.5 px-4 font-semibold text-right">Certificate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 tabular-nums">
                  {licenseRows.map((row) => (
                    <tr key={row.form} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-bold text-[#0f2942] whitespace-nowrap">
                        {row.form}
                      </td>
                      <td className="py-3 px-4 text-slate-700">{row.scope}</td>
                      <td className="py-3 px-4 font-semibold text-[#0f2942]">
                        <div className="inline-flex items-center gap-2">
                          <span>{row.number}</span>
                          <CopyButton value={row.number} />
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setModalCert({
                              title: row.modalTitle,
                              number: row.number,
                              imageUrl: row.certUrl,
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-slate-300 text-xs font-semibold text-[#0f2942] hover:bg-slate-100 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#0d6e6e]" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cold-Chain & Schedule Compliance Strip */}
            <div className="flex items-start gap-2.5 p-3.5 rounded-sm bg-[#e6f4f4] border border-teal-200 text-sm text-[#0f2942]">
              <Snowflake className="w-5 h-5 text-[#0d6e6e] shrink-0 mt-0.5" />
              <div>
                <strong>Cold-Chain &amp; Schedule Compliance:</strong> 2&ndash;8&deg;C Refrigerator active for Schedule C/C(1) vaccines &amp; insulin. Schedule H/H1/X drugs dispensed strictly against valid prescription.
              </div>
            </div>
          </div>
        </article>

        {/* Register B: Registered Pharmacist(s) Details */}
        <article className="bg-white border border-slate-300 rounded-md overflow-hidden">
          <div className="bg-[#0f2942] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white">
              {t.cardBLabel}: {t.cardBTitle} ({pharmacists.length})
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-semibold bg-[#0d6e6e] text-white px-2.5 py-0.5 rounded-sm">
              <BadgeCheck className="w-3.5 h-3.5" />
              {t.verifiedPharm}
            </span>
          </div>

          {pharmacists.length === 0 ? (
            <div className="p-6 text-center bg-amber-50 border-t border-amber-200 text-amber-900 text-sm">
              <strong>UPFSDA Compliance Notice:</strong> No Registered Pharmacist is currently assigned. Please add a UP-PC Registered Pharmacist in <strong>Owner Admin</strong>.
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {pharmacists.map((pharm, idx) => (
                <div
                  key={pharm.id || idx}
                  className="p-5 flex flex-col sm:flex-row items-start gap-6"
                >
                  <figure className="w-[148px] shrink-0 border border-slate-300 rounded-sm overflow-hidden bg-[#f8fafc] text-center">
                    {pharm.photoUrl ? (
                      <img
                        src={pharm.photoUrl}
                        alt={`Registered Pharmacist ${pharm.name}`}
                        className="w-[148px] h-[170px] object-cover block"
                      />
                    ) : (
                      <div className="w-[148px] h-[170px] flex items-center justify-center bg-slate-100">
                        <svg viewBox="0 0 120 140" className="w-full h-full" aria-hidden="true">
                          <rect width="120" height="140" fill="#f1f5f9" />
                          <circle cx="60" cy="48" r="24" fill="#cbd5e1" />
                          <path d="M22 126c0-21 17-36 38-36s38 15 38 36" fill="#cbd5e1" />
                          <rect x="48" y="96" width="24" height="8" rx="2" fill="#0d6e6e" />
                          <rect x="56" y="88" width="8" height="24" rx="2" fill="#0d6e6e" />
                        </svg>
                      </div>
                    )}
                    <figcaption className="text-[11px] font-bold uppercase tracking-wider py-1.5 bg-[#0f2942] text-white">
                      {pharm.isPrimary ? "Primary Pharmacist" : `Shift Pharmacist #${idx + 1}`}
                    </figcaption>
                  </figure>

                  <div className="flex-1 w-full space-y-4">
                    <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm sm:text-base">
                      <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1">
                        <dt className="font-semibold text-slate-500">Full Name</dt>
                        <dd className="font-bold text-[#0f2942]">{pharm.name}</dd>
                      </div>
                      <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1">
                        <dt className="font-semibold text-slate-500">
                          State Pharmacy Council Reg. No.
                        </dt>
                        <dd className="font-bold text-[#0d6e6e] tabular-nums flex items-center gap-2">
                          <span>{pharm.registrationNo}</span>
                          <CopyButton value={pharm.registrationNo} />
                        </dd>
                      </div>
                      <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1">
                        <dt className="font-semibold text-slate-500">Qualification</dt>
                        <dd className="font-medium text-slate-800">{pharm.qualification}</dd>
                      </div>
                      <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1">
                        <dt className="font-semibold text-slate-500">Supervised Duty Hours</dt>
                        <dd className="text-slate-800 tabular-nums">{pharm.dutyHours}</dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() =>
                        setModalCert({
                          title: `UP Pharmacy Council Certificate — ${pharm.name}`,
                          number: pharm.registrationNo,
                          imageUrl: pharm.certificateUrl || "",
                        })
                      }
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-md border border-[#0f2942] text-[#0f2942] hover:bg-slate-50 text-sm font-semibold cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-[#0d6e6e]" />
                      <span>{t.viewPharmCert}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </div>

      {/* Certificate Preview Modal */}
      {modalCert && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={modalCert.title}
          onClick={() => setModalCert(null)}
        >
          <div
            className="bg-white rounded-md border border-slate-300 shadow-lg max-w-lg w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0f2942] text-white px-5 py-3.5 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white">{modalCert.title}</h3>
                <p className="text-xs text-slate-300 tabular-nums">{modalCert.number}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalCert(null)}
                className="p-1.5 rounded-sm hover:bg-white/10 text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5">
              {modalCert.imageUrl ? (
                <img
                  src={modalCert.imageUrl}
                  alt={modalCert.title}
                  className="w-full max-h-[65vh] object-contain rounded-sm border border-slate-200"
                />
              ) : (
                <div className="border border-dashed border-slate-300 rounded-sm p-6 text-center bg-[#f8fafc] space-y-2">
                  <FileText className="w-10 h-10 text-[#0d6e6e] mx-auto" />
                  <p className="font-bold text-[#0f2942] tabular-nums">
                    Verified Record: {modalCert.number}
                  </p>
                  <p className="text-sm text-slate-600">
                    Scanned certificate image not uploaded yet. Upload the official Form 20 / Form 21 or UP-PC scan inside <strong>Owner Admin</strong>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
