import { DEFAULT_PHARMACY_CONFIG, SAMPLE_MEDICINES } from "../data/defaultConfig";
import type { MedicineItem, PharmacyConfig } from "../types/pharmacy";

const KEYS = {
  config: "upfsda_pharmacy_config_v2",
  stock: "upfsda_pharmacy_stock_v2",
  stockUpdated: "upfsda_pharmacy_stock_updated_v2",
  stockUpdatedAt: "upfsda_pharmacy_stock_updated_at_v2",
};

export function loadPharmacyConfig(): PharmacyConfig {
  try {
    const raw = localStorage.getItem(KEYS.config);
    if (!raw) return DEFAULT_PHARMACY_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PharmacyConfig> & {
      pharmacist?: {
        name?: string;
        registrationNo?: string;
        qualification?: string;
        dutyHours?: string;
        verified?: boolean;
        photoUrl?: string;
      };
      certificates?: { form20?: string; form21?: string; pharmacist?: string };
    };

    let pharmacists = DEFAULT_PHARMACY_CONFIG.pharmacists;
    if (Array.isArray(parsed.pharmacists)) {
      pharmacists = parsed.pharmacists;
    } else if (parsed.pharmacist) {
      pharmacists = [
        {
          id: "pharm-1",
          name: parsed.pharmacist.name || "Registered Pharmacist",
          registrationNo: parsed.pharmacist.registrationNo || "",
          qualification: parsed.pharmacist.qualification || "",
          dutyHours: parsed.pharmacist.dutyHours || "",
          verified: parsed.pharmacist.verified ?? true,
          isPrimary: true,
          photoUrl: parsed.pharmacist.photoUrl || "",
          certificateUrl: parsed.certificates?.pharmacist || "",
        },
      ];
    }

    return {
      ...DEFAULT_PHARMACY_CONFIG,
      ...parsed,
      licenses: {
        ...DEFAULT_PHARMACY_CONFIG.licenses,
        ...(parsed.licenses ?? {}),
      },
      pharmacists,
      certificates: {
        form20: parsed.certificates?.form20 ?? "",
        form21: parsed.certificates?.form21 ?? "",
      },
    };
  } catch {
    return DEFAULT_PHARMACY_CONFIG;
  }
}

export function savePharmacyConfig(config: PharmacyConfig): void {
  localStorage.setItem(KEYS.config, JSON.stringify(config));
}

export function resetPharmacyConfig(): PharmacyConfig {
  localStorage.removeItem(KEYS.config);
  return DEFAULT_PHARMACY_CONFIG;
}

export function loadStockList(): {
  medicines: MedicineItem[];
  isCustom: boolean;
  updatedDate: string | null;
  updatedAt: number | null;
} {
  try {
    const raw = localStorage.getItem(KEYS.stock);
    const updatedDate = localStorage.getItem(KEYS.stockUpdated);
    const updatedAtRaw = localStorage.getItem(KEYS.stockUpdatedAt);
    const updatedAt = updatedAtRaw ? Number(updatedAtRaw) : null;
    if (raw) {
      const parsed = JSON.parse(raw) as MedicineItem[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return {
          medicines: parsed,
          isCustom: true,
          updatedDate,
          updatedAt: Number.isFinite(updatedAt) ? updatedAt : null,
        };
      }
    }
  } catch {
    // Fallback to sample data
  }
  return { medicines: SAMPLE_MEDICINES, isCustom: false, updatedDate: null, updatedAt: null };
}

export function saveStockList(medicines: MedicineItem[], updatedDate: string): void {
  localStorage.setItem(KEYS.stock, JSON.stringify(medicines));
  localStorage.setItem(KEYS.stockUpdated, updatedDate);
  localStorage.setItem(KEYS.stockUpdatedAt, String(Date.now()));
}

export function resetStockList(): MedicineItem[] {
  localStorage.removeItem(KEYS.stock);
  localStorage.removeItem(KEYS.stockUpdated);
  localStorage.removeItem(KEYS.stockUpdatedAt);
  return SAMPLE_MEDICINES;
}

export function formatIndianDate(date = new Date()): string {
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
