import { useState } from "react";
import {
  ArrowLeft,
  Building2,
  Download,
  FileSpreadsheet,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Star,
  Trash2,
  Upload,
  UserCheck,
} from "lucide-react";
import { generateSampleCsv } from "../data/defaultConfig";
import type { MedicineItem, PharmacistDetails, PharmacyConfig } from "../types/pharmacy";
import {
  applyColumnMapping,
  detectColumns,
  parseCsvRows,
  type CsvColumnMapping,
} from "../utils/csvParser";
import { formatIndianDate } from "../utils/storage";

interface AdminPortalProps {
  config: PharmacyConfig;
  medicines: MedicineItem[];
  isCustomStock: boolean;
  stockUpdatedAt: number | null;
  onSaveConfig: (next: PharmacyConfig) => void;
  onResetConfig: () => void;
  onUploadStock: (rows: MedicineItem[], updatedDate: string) => void;
  onResetStock: () => void;
  onExitAdmin: () => void;
}

type AdminTab = "stock" | "pharmacist" | "store";
const DEMO_PIN = "1234";

export function AdminPortal({
  config,
  medicines,
  isCustomStock,
  stockUpdatedAt,
  onSaveConfig,
  onResetConfig,
  onUploadStock,
  onResetStock,
  onExitAdmin,
}: AdminPortalProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("stock");
  const [draft, setDraft] = useState<PharmacyConfig>(config);
  const [pendingCsv, setPendingCsv] = useState<{
    fileName: string;
    rawRows: string[][];
    mapping: CsvColumnMapping;
  } | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (pinInput.trim() === DEMO_PIN) {
      setUnlocked(true);
      setPinError("");
    } else {
      setPinError("Incorrect PIN. Use 1234 for Phase 1 demo access.");
    }
  }

  function handleDownloadTemplate() {
    const csv = generateSampleCsv();
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "weekly-medicine-stock-template.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function handleCsvFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = String(ev.target?.result ?? "");
      const rawRows = parseCsvRows(text);
      if (rawRows.length < 2) {
        setStatusMessage({
          type: "error",
          text: "CSV must include a header row and at least one medicine row.",
        });
        return;
      }
      const mapping = detectColumns(rawRows[0]);
      setPendingCsv({ fileName: file.name, rawRows, mapping });
      setStatusMessage({
        type: "success",
        text: `Loaded "${file.name}" (${rawRows.length - 1} rows). Review column mapping below and click Publish Stock.`,
      });
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  function handlePublishMappedCsv() {
    if (!pendingCsv) return;
    const result = applyColumnMapping(pendingCsv.rawRows, pendingCsv.mapping);
    if (result.rows.length === 0) {
      setStatusMessage({
        type: "error",
        text: result.errors[0] || "Could not parse the mapped CSV rows.",
      });
      return;
    }
    const today = formatIndianDate();
    onUploadStock(result.rows, today);
    const skipped =
      result.errors.length > 0 ? ` (${result.errors.length} row(s) skipped)` : "";
    setStatusMessage({
      type: "success",
      text: `Published ${result.rows.length} medicines from "${pendingCsv.fileName}"${skipped}.`,
    });
    setPendingCsv(null);
  }

  function handleExportStockCsv() {
    const csv = generateSampleCsv(medicines);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "current-pharmacy-stock.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function handleExportJsonBackup() {
    const backup = {
      exportedAt: new Date().toISOString(),
      config: draft,
      medicines,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "upfsda-pharmacy-backup.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function handleAddPharmacist() {
    const newPharm: PharmacistDetails = {
      id: `pharm-${Date.now()}`,
      name: "",
      registrationNo: "UP-PC / ",
      qualification: "D.Pharm / B.Pharm",
      dutyHours: "9:00 AM – 6:00 PM",
      verified: true,
      isPrimary: draft.pharmacists.length === 0,
      photoUrl: "",
      certificateUrl: "",
    };
    setDraft({
      ...draft,
      pharmacists: [...draft.pharmacists, newPharm],
    });
    setStatusMessage({
      type: "success",
      text: "Added a new pharmacist slot. Fill in details and click Save Pharmacist Roster.",
    });
  }

  function handleUpdatePharmacist(
    id: string,
    patch: Partial<PharmacistDetails>,
    saveImmediately = false
  ) {
    const nextList = draft.pharmacists.map((p) =>
      p.id === id ? { ...p, ...patch } : p
    );
    const nextDraft = { ...draft, pharmacists: nextList };
    setDraft(nextDraft);
    if (saveImmediately) {
      onSaveConfig(nextDraft);
    }
  }

  function handleSetPrimaryPharmacist(id: string) {
    const nextList = draft.pharmacists.map((p) => ({
      ...p,
      isPrimary: p.id === id,
    }));
    const nextDraft = { ...draft, pharmacists: nextList };
    setDraft(nextDraft);
    onSaveConfig(nextDraft);
    setStatusMessage({
      type: "success",
      text: "Updated primary pharmacist.",
    });
  }

  function handleRemovePharmacist(id: string) {
    const remaining = draft.pharmacists.filter((p) => p.id !== id);
    if (remaining.length > 0 && !remaining.some((p) => p.isPrimary)) {
      remaining[0] = { ...remaining[0], isPrimary: true };
    }
    const nextDraft = { ...draft, pharmacists: remaining };
    setDraft(nextDraft);
    onSaveConfig(nextDraft);
    setStatusMessage({
      type: remaining.length === 0 ? "error" : "success",
      text:
        remaining.length === 0
          ? "Pharmacist removed. Under UPFSDA rules, add at least one Registered Pharmacist."
          : "Pharmacist removed from roster.",
    });
  }

  function handlePharmacistFileUpload(
    id: string,
    field: "photoUrl" | "certificateUrl",
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      setStatusMessage({
        type: "error",
        text: "Please choose an image smaller than 1.5 MB.",
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = String(ev.target?.result ?? "");
      handleUpdatePharmacist(id, { [field]: dataUrl }, true);
      setStatusMessage({
        type: "success",
        text:
          field === "photoUrl"
            ? "Pharmacist portrait photo saved."
            : "UP-PC certificate scan saved.",
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleLicenseCertUpload(
    key: "form20" | "form21",
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      setStatusMessage({
        type: "error",
        text: "Please choose a certificate image smaller than 1.5 MB.",
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = String(ev.target?.result ?? "");
      const next: PharmacyConfig = {
        ...draft,
        certificates: { ...draft.certificates, [key]: dataUrl },
      };
      setDraft(next);
      onSaveConfig(next);
      setStatusMessage({
        type: "success",
        text: `Uploaded ${key.toUpperCase()} certificate scan.`,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleSaveDraft(e: React.FormEvent) {
    e.preventDefault();
    onSaveConfig(draft);
    setStatusMessage({
      type: "success",
      text: "Changes saved to UPFSDA Public Disclosure Portal.",
    });
  }

  if (!unlocked) {
    return (
      <section className="py-12 px-4">
        <div className="max-w-md mx-auto bg-white border border-slate-300 rounded-md p-6 sm:p-8">
          <div className="w-11 h-11 rounded-md bg-[#e6f4f4] text-[#0d6e6e] flex items-center justify-center mb-4">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-bold text-[#0f2942] mb-1">
            Store Owner &amp; Pharmacist Admin
          </h1>
          <p className="text-sm text-slate-600 mb-5">
            Enter your 4-digit store PIN to upload weekly medicine stock, manage pharmacists, or edit drug license details.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label
                htmlFor="admin-pin-input"
                className="block text-sm font-semibold text-[#0f2942] mb-1"
              >
                Admin PIN <span className="text-slate-400 font-normal">(Demo PIN: 1234)</span>
              </label>
              <input
                id="admin-pin-input"
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter PIN (1234)"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-md border border-slate-300 bg-[#f8fafc] text-base tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0d6e6e]"
              />
            </div>

            {pinError && (
              <p className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                {pinError}
              </p>
            )}

            <div className="flex flex-wrap gap-2.5">
              <button
                type="submit"
                className="flex-1 min-h-[44px] px-4 py-2 rounded-md bg-[#0d6e6e] hover:bg-[#0a5858] text-white font-semibold cursor-pointer"
              >
                Unlock Admin Panel
              </button>
              <button
                type="button"
                onClick={onExitAdmin}
                className="min-h-[44px] px-4 py-2 rounded-md border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0d6e6e] mb-1">
              Store Management Console
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2942]">
              Owner &amp; Pharmacist Admin Portal
            </h1>
          </div>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-[#0f2942] text-[#0f2942] font-semibold hover:bg-slate-100 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View Public Portal</span>
          </button>
        </div>

        {statusMessage && (
          <div
            role="status"
            className={`mb-5 px-4 py-3 rounded-md border text-sm font-medium ${
              statusMessage.type === "success"
                ? "bg-green-50 text-green-900 border-green-200"
                : "bg-red-50 text-red-900 border-red-200"
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        {/* Admin Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-300 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("stock")}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-md text-sm font-semibold cursor-pointer ${
              activeTab === "stock"
                ? "bg-[#0f2942] text-white"
                : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Weekly Stock CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("pharmacist")}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-md text-sm font-semibold cursor-pointer ${
              activeTab === "pharmacist"
                ? "bg-[#0f2942] text-white"
                : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>Pharmacists ({draft.pharmacists.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("store")}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-md text-sm font-semibold cursor-pointer ${
              activeTab === "store"
                ? "bg-[#0f2942] text-white"
                : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Store &amp; Drug Licenses</span>
          </button>
        </div>

        {/* Tab 1: Weekly Stock CSV */}
        {activeTab === "stock" && (
          <div className="bg-white border border-slate-300 rounded-md p-6 space-y-5">
            {(() => {
              const daysAgo = stockUpdatedAt
                ? Math.floor((Date.now() - stockUpdatedAt) / (1000 * 60 * 60 * 24))
                : null;
              const needsUpdate = !isCustomStock || (daysAgo !== null && daysAgo >= 6);
              return (
                <div
                  className={`p-4 rounded-md border text-sm font-medium ${
                    needsUpdate
                      ? "bg-amber-50 border-amber-200 text-amber-900"
                      : "bg-green-50 border-green-200 text-green-900"
                  }`}
                >
                  {isCustomStock && daysAgo !== null ? (
                    daysAgo >= 6 ? (
                      <span>
                        <strong>UPFSDA 7-Day Reminder:</strong> Your last stock upload was{" "}
                        <strong className="tabular-nums">{daysAgo} day(s)</strong> ago. Please upload a fresh weekly CSV.
                      </span>
                    ) : (
                      <span>
                        <strong>7-Day Compliance Active:</strong> Stock was updated{" "}
                        <strong className="tabular-nums">{daysAgo} day(s)</strong> ago.
                      </span>
                    )
                  ) : (
                    <span>
                      <strong>Demo Sample Active:</strong> Upload your pharmacy&rsquo;s weekly CSV file below to replace the 15-medicine sample dataset.
                    </span>
                  )}
                </div>
              );
            })()}

            <div>
              <h2 className="text-xl font-bold text-[#0f2942] mb-1">
                Upload Weekly Medicine Stock (UPFSDA 7-Day Cycle)
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Currently publishing <strong className="tabular-nums">{medicines.length}</strong> medicines{" "}
                ({isCustomStock ? "Custom CSV uploaded" : "Default 15-medicine sample dataset"}).
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <label className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-md bg-[#0d6e6e] hover:bg-[#0a5858] text-white font-semibold cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>Upload Stock CSV (Marg / Busy / Vyapar / Standard)</span>
                <input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleCsvFile}
                  className="sr-only"
                />
              </label>

              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md border border-[#0f2942] text-[#0f2942] font-semibold hover:bg-slate-50 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Template</span>
              </button>

              <button
                type="button"
                onClick={handleExportStockCsv}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md border border-slate-300 text-[#0f2942] font-semibold hover:bg-slate-50 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Export Current CSV</span>
              </button>

              {isCustomStock && (
                <button
                  type="button"
                  onClick={() => {
                    onResetStock();
                    setPendingCsv(null);
                    setStatusMessage({
                      type: "success",
                      text: "Restored default 15-medicine sample dataset.",
                    });
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Sample</span>
                </button>
              )}
            </div>

            {pendingCsv && (
              <div className="p-4 rounded-md bg-[#f8fafc] border border-[#0d6e6e] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-[#0f2942]">
                    CSV Column Mapper &mdash; {pendingCsv.fileName}
                  </h3>
                  <span className="text-xs text-slate-600 tabular-nums">
                    {pendingCsv.rawRows.length - 1} data rows detected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                  {(
                    [
                      ["brandName", "Brand Name *"],
                      ["genericSalt", "Generic Salt *"],
                      ["manufacturer", "Manufacturer"],
                      ["packSize", "Pack Size"],
                      ["availability", "Availability / Qty"],
                      ["ptr", "PTR (₹)"],
                      ["ptc", "PTC / MRP (₹)"],
                    ] as Array<[keyof CsvColumnMapping, string]>
                  ).map(([field, label]) => (
                    <div key={field}>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {label}
                      </label>
                      <select
                        value={pendingCsv.mapping[field]}
                        onChange={(e) =>
                          setPendingCsv({
                            ...pendingCsv,
                            mapping: {
                              ...pendingCsv.mapping,
                              [field]: Number(e.target.value),
                            },
                          })
                        }
                        className="w-full min-h-[38px] px-2.5 py-1 rounded-sm border border-slate-300 bg-white text-sm"
                      >
                        <option value={-1}>-- Not Mapped --</option>
                        {pendingCsv.rawRows[0].map((h, idx) => (
                          <option key={`${h}-${idx}`} value={idx}>
                            {h || `Column ${idx + 1}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handlePublishMappedCsv}
                    className="min-h-[42px] px-4 py-2 rounded-md bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold cursor-pointer"
                  >
                    Publish Mapped Stock
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingCsv(null)}
                    className="min-h-[42px] px-4 py-2 rounded-md border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="p-4 rounded-md bg-[#f8fafc] border border-slate-200 text-sm text-slate-600">
              <strong>Required CSV Columns:</strong>{" "}
              <code>Brand Name, Generic Salt, Manufacturer, Pack Size, Availability, PTR, PTC / MRP</code>
            </div>
          </div>
        )}

        {/* Tab 2: Multi-Pharmacist Roster Manager */}
        {activeTab === "pharmacist" && (
          <form onSubmit={handleSaveDraft} className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-300 rounded-md p-4">
              <div>
                <h2 className="text-lg font-bold text-[#0f2942]">
                  Registered Pharmacist Roster ({draft.pharmacists.length})
                </h2>
                <p className="text-sm text-slate-600">
                  Add multiple shift pharmacists, set the primary pharmacist, or remove former staff.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddPharmacist}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-md bg-[#0d6e6e] hover:bg-[#0a5858] text-white text-sm font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Pharmacist</span>
              </button>
            </div>

            {draft.pharmacists.length === 0 ? (
              <div className="bg-amber-50 border border-amber-200 rounded-md p-6 text-center text-amber-900 text-sm">
                No pharmacists in roster. Click <strong>Add Pharmacist</strong> above to assign a UP-PC Registered Pharmacist.
              </div>
            ) : (
              draft.pharmacists.map((pharm, idx) => (
                <div
                  key={pharm.id}
                  className="bg-white border border-slate-300 rounded-md overflow-hidden"
                >
                  <div className="bg-[#f8fafc] border-b border-slate-200 px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#0f2942]">
                        Pharmacist #{idx + 1}
                      </span>
                      {pharm.isPrimary && (
                        <span className="text-xs font-bold bg-[#0d6e6e] text-white px-2 py-0.5 rounded-sm">
                          Primary
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {!pharm.isPrimary && (
                        <button
                          type="button"
                          onClick={() => handleSetPrimaryPharmacist(pharm.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0f2942] cursor-pointer"
                        >
                          <Star className="w-3.5 h-3.5 text-[#0d6e6e]" />
                          <span>Set Primary</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemovePharmacist(pharm.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col sm:flex-row items-start gap-6">
                    <div className="w-[150px] shrink-0">
                      <div className="w-[150px] h-[170px] border border-slate-300 rounded-sm overflow-hidden bg-slate-100 flex items-center justify-center mb-2">
                        {pharm.photoUrl ? (
                          <img
                            src={pharm.photoUrl}
                            alt={`Pharmacist ${pharm.name || idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xs text-slate-500 px-3 text-center">
                            No photo uploaded
                          </span>
                        )}
                      </div>
                      <label className="w-full inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1 rounded-sm bg-[#0d6e6e] hover:bg-[#0a5858] text-white text-xs font-semibold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handlePharmacistFileUpload(pharm.id, "photoUrl", e)
                          }
                          className="sr-only"
                        />
                      </label>
                      {pharm.photoUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdatePharmacist(pharm.id, { photoUrl: "" }, true)
                          }
                          className="mt-1.5 w-full text-xs text-red-700 hover:underline cursor-pointer"
                        >
                          Remove Photo
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 w-full">
                      <div>
                        <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={pharm.name}
                          onChange={(e) =>
                            handleUpdatePharmacist(pharm.id, { name: e.target.value })
                          }
                          placeholder="e.g. Ananya Sharma"
                          className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                          UP-PC Registration Number
                        </label>
                        <input
                          type="text"
                          required
                          value={pharm.registrationNo}
                          onChange={(e) =>
                            handleUpdatePharmacist(pharm.id, {
                              registrationNo: e.target.value,
                            })
                          }
                          className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc] tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                          Qualification
                        </label>
                        <input
                          type="text"
                          value={pharm.qualification}
                          onChange={(e) =>
                            handleUpdatePharmacist(pharm.id, {
                              qualification: e.target.value,
                            })
                          }
                          className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                          Duty / Shift Hours
                        </label>
                        <input
                          type="text"
                          value={pharm.dutyHours}
                          onChange={(e) =>
                            handleUpdatePharmacist(pharm.id, {
                              dutyHours: e.target.value,
                            })
                          }
                          className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc]"
                        />
                      </div>
                      <div className="sm:col-span-2 pt-1">
                        <label className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-md border border-slate-300 bg-[#f8fafc] hover:bg-slate-100 text-xs sm:text-sm font-semibold text-[#0f2942] cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-[#0d6e6e]" />
                          <span>
                            {pharm.certificateUrl
                              ? "Replace UP-PC Certificate Scan"
                              : "Upload UP-PC Certificate Scan"}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handlePharmacistFileUpload(pharm.id, "certificateUrl", e)
                            }
                            className="sr-only"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Pharmacist Roster</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 3: Store & Drug Licenses */}
        {activeTab === "store" && (
          <form
            onSubmit={handleSaveDraft}
            className="bg-white border border-slate-300 rounded-md p-6 space-y-5"
          >
            {(() => {
              const expiryTime = Date.parse(draft.licenses.validUpto);
              if (!Number.isFinite(expiryTime)) return null;
              const daysLeft = Math.ceil(
                (expiryTime - Date.now()) / (1000 * 60 * 60 * 24)
              );
              if (daysLeft > 90) return null;
              return (
                <div className="p-3.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-sm font-medium">
                  <strong>License Renewal Alert:</strong>{" "}
                  {daysLeft <= 0
                    ? "Your Drug License validity date has expired. Please renew immediately on statedrugs.gov.in."
                    : `Your Drug License expires in ${daysLeft} day(s) (${draft.licenses.validUpto}).`}
                </div>
              );
            })()}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                  Pharmacy Name
                </label>
                <input
                  type="text"
                  value={draft.pharmacyName}
                  onChange={(e) => setDraft({ ...draft, pharmacyName: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                  City Badge
                </label>
                <input
                  type="text"
                  value={draft.cityBadge}
                  onChange={(e) => setDraft({ ...draft, cityBadge: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                  Registered Shop Address
                </label>
                <input
                  type="text"
                  value={draft.address}
                  onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                  Form 20 (Retail)
                </label>
                <input
                  type="text"
                  value={draft.licenses.form20}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      licenses: { ...draft.licenses, form20: e.target.value },
                    })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                  Form 21 (Schedule C/C1)
                </label>
                <input
                  type="text"
                  value={draft.licenses.form21}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      licenses: { ...draft.licenses, form21: e.target.value },
                    })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                  GSTIN Number
                </label>
                <input
                  type="text"
                  value={draft.licenses.gstin}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      licenses: { ...draft.licenses, gstin: e.target.value },
                    })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                  Emergency Phone
                </label>
                <input
                  type="text"
                  value={draft.emergencyPhone}
                  onChange={(e) => setDraft({ ...draft, emergencyPhone: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                  WhatsApp Number (digits with 91)
                </label>
                <input
                  type="text"
                  value={draft.whatsappNumber}
                  onChange={(e) => setDraft({ ...draft, whatsappNumber: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0f2942] mb-1">
                  Counter QR Portal URL (optional override)
                </label>
                <input
                  type="url"
                  value={draft.qrPortalUrl}
                  placeholder="https://your-pharmacy-portal.in"
                  onChange={(e) => setDraft({ ...draft, qrPortalUrl: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 rounded-md border border-slate-300 bg-[#f8fafc]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2 border-t border-slate-200">
              <label className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-md border border-slate-300 bg-[#f8fafc] hover:bg-slate-100 text-xs sm:text-sm font-semibold text-[#0f2942] cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#0d6e6e]" />
                <span>
                  {draft.certificates.form20 ? "Replace Form 20 Scan" : "Upload Form 20 Scan"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleLicenseCertUpload("form20", e)}
                  className="sr-only"
                />
              </label>

              <label className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-md border border-slate-300 bg-[#f8fafc] hover:bg-slate-100 text-xs sm:text-sm font-semibold text-[#0f2942] cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#0d6e6e]" />
                <span>
                  {draft.certificates.form21 ? "Replace Form 21 Scan" : "Upload Form 21 Scan"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleLicenseCertUpload("form21", e)}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetConfig();
                    setStatusMessage({
                      type: "success",
                      text: "Restored default store & license configuration.",
                    });
                  }}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Defaults</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportJsonBackup}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-[#0f2942] text-[#0f2942] font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Backup (JSON)</span>
                </button>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Store &amp; License Details</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
