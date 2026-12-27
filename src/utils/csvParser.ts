import type { AvailabilityStatus, MedicineItem } from "../types/pharmacy";

export interface CsvParseResult {
  rows: MedicineItem[];
  errors: string[];
}

export interface CsvColumnMapping {
  brandName: number;
  genericSalt: number;
  manufacturer: number;
  packSize: number;
  availability: number;
  ptr: number;
  ptc: number;
}

export function parseCsvRows(text: string): string[][] {
  const clean = String(text || "").replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        currentRow.push(currentField.trim());
        currentField = "";
      } else if (ch === "\r" && next === "\n") {
        currentRow.push(currentField.trim());
        rows.push(currentRow);
        currentRow = [];
        currentField = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        currentRow.push(currentField.trim());
        rows.push(currentRow);
        currentRow = [];
        currentField = "";
      } else {
        currentField += ch;
      }
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    rows.push(currentRow);
  }

  return rows.filter((r) => r.some((cell) => cell !== ""));
}

function normalizeHeader(header: string): string {
  return String(header || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

export function detectColumns(headers: string[]): CsvColumnMapping {
  const normalized = headers.map(normalizeHeader);
  const findIndex = (candidates: string[]) => {
    for (const candidate of candidates) {
      const idx = normalized.indexOf(candidate);
      if (idx !== -1) return idx;
    }
    return -1;
  };

  return {
    brandName: findIndex([
      "brandname",
      "medicinebrandname",
      "brand",
      "medicinename",
      "medicine",
      "itemname",
      "productname",
      "particulars",
      "name",
    ]),
    genericSalt: findIndex([
      "genericsalt",
      "genericsaltname",
      "generic",
      "salt",
      "saltname",
      "composition",
      "molecule",
    ]),
    manufacturer: findIndex([
      "manufacturer",
      "manufacturercompany",
      "company",
      "companyname",
      "mfg",
      "mfr",
      "make",
    ]),
    packSize: findIndex(["packsize", "pack", "packing", "unit", "uom"]),
    availability: findIndex([
      "availability",
      "status",
      "stock",
      "stockstatus",
      "qty",
      "quantity",
      "closingstock",
    ]),
    ptr: findIndex(["ptr", "purchaserate", "purchaseprice", "prate", "cost"]),
    ptc: findIndex([
      "ptcmrp",
      "ptc",
      "mrp",
      "patientrate",
      "patientprice",
      "salerate",
      "rate",
    ]),
  };
}

export function normalizeAvailability(raw: string): AvailabilityStatus {
  const val = String(raw || "").trim().toLowerCase();
  if (!val) return "In Stock";
  if (val.includes("out") || val === "0" || val === "unavailable" || val === "no") {
    return "Out of Stock";
  }
  if (val.includes("low") || val.includes("limited") || val.includes("few")) {
    return "Low Stock";
  }
  const numericQty = Number(val);
  if (Number.isFinite(numericQty)) {
    if (numericQty <= 0) return "Out of Stock";
    if (numericQty <= 5) return "Low Stock";
    return "In Stock";
  }
  return "In Stock";
}

function formatPrice(raw: string): string {
  const cleaned = String(raw || "")
    .replace(/[₹,\s]/g, "")
    .trim();
  if (!cleaned) return "—";
  const num = Number(cleaned);
  if (Number.isFinite(num)) {
    return num.toFixed(2);
  }
  return String(raw).trim();
}

export function applyColumnMapping(
  rawRows: string[][],
  colMap: CsvColumnMapping
): CsvParseResult {
  if (rawRows.length < 2) {
    return {
      rows: [],
      errors: ["CSV must include a header row and at least one medicine row."],
    };
  }

  const errors: string[] = [];
  if (colMap.brandName === -1 || colMap.genericSalt === -1) {
    return {
      rows: [],
      errors: [
        'Missing required columns. Please map both "Brand Name" and "Generic Salt".',
      ],
    };
  }

  const parsed: MedicineItem[] = [];
  for (let i = 1; i < rawRows.length; i++) {
    const cells = rawRows[i];
    const brandName = cells[colMap.brandName] || "";
    const genericSalt = cells[colMap.genericSalt] || "";

    if (!brandName && !genericSalt) continue;
    if (!brandName) {
      errors.push(`Row ${i + 1}: Skipped because Brand Name is empty.`);
      continue;
    }

    parsed.push({
      brandName,
      genericSalt: genericSalt || "—",
      manufacturer:
        colMap.manufacturer !== -1 ? cells[colMap.manufacturer] || "—" : "—",
      packSize: colMap.packSize !== -1 ? cells[colMap.packSize] || "—" : "—",
      availability: normalizeAvailability(
        colMap.availability !== -1 ? cells[colMap.availability] : "In Stock"
      ),
      ptr: colMap.ptr !== -1 ? formatPrice(cells[colMap.ptr]) : "—",
      ptc: colMap.ptc !== -1 ? formatPrice(cells[colMap.ptc]) : "—",
    });
  }

  if (parsed.length === 0 && errors.length === 0) {
    errors.push("No valid medicine rows were found in the CSV file.");
  }

  return { rows: parsed, errors };
}

export function parseStockCsv(csvText: string): CsvParseResult {
  const rawRows = parseCsvRows(csvText);
  if (rawRows.length < 2) {
    return {
      rows: [],
      errors: ["CSV must include a header row and at least one medicine row."],
    };
  }
  const colMap = detectColumns(rawRows[0]);
  return applyColumnMapping(rawRows, colMap);
}
