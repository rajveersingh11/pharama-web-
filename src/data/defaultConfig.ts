import type { MedicineItem, PharmacyConfig } from "../types/pharmacy";

export const DEFAULT_PHARMACY_CONFIG: PharmacyConfig = {
  pharmacyName: "Arogya Seva Medical & Hospital Pharmacy",
  cityBadge: "Lucknow, UP",
  defaultStoreMode: "retail",
  circularRef: "FSDA/OC/2026-27/3208",
  complianceBanner:
    "Public Disclosure Portal • UPFSDA Circular FSDA/OC/2026-27/3208 • 100% Genuine Batch-Verified Stock",
  stockUpdatedDay: "Sunday",
  stockUpdatedDate: "Sunday, Dec 27, 2026",
  storeHours: "8:00 AM – 10:30 PM (Open All 7 Days)",
  emergencyPhone: "+91 98390 12345",
  whatsappNumber: "919839012345",
  whatsappDefaultMessage:
    "Namaste, I am enquiring about medicine availability from your UPFSDA Public Disclosure Portal.",
  email: "care@arogyasevapharma.in",
  address:
    "Shop No. 14, Ground Floor, Near Civil Hospital Gate No. 2, Hazratganj, Lucknow, Uttar Pradesh - 226001",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hazratganj+Lucknow+Uttar+Pradesh+226001",
  mapCoordinatesLabel: "26.8467° N, 80.9462° E • Hazratganj, Lucknow",
  qrPortalUrl: "",
  licenses: {
    form20: "UP/LKO/20/2024/004182",
    form21: "UP/LKO/21/2024/004183",
    form20B: "UP/LKO/20B/2024/001944",
    form21B: "UP/LKO/21B/2024/001945",
    issueDate: "01 Apr 2024",
    validUpto: "31 Mar 2029",
    holderName: "Shri Rajesh Kumar Verma",
    holderAddress:
      "B-42, Sector C, Aliganj, Lucknow, Uttar Pradesh - 226024",
    gstin: "09AABCU9603R1ZM",
  },
  pharmacists: [
    {
      id: "pharm-1",
      name: "Ananya Sharma",
      registrationNo: "UP-PC / 084521",
      qualification: "B.Pharm (AKTU, Lucknow)",
      dutyHours: "8:30 AM – 9:30 PM (Full-Time Supervised)",
      verified: true,
      isPrimary: true,
      photoUrl: "",
      certificateUrl: "",
    },
  ],
  certificates: {
    form20: "",
    form21: "",
  },
};

export const SAMPLE_MEDICINES: MedicineItem[] = [
  {
    brandName: "Dolo-650",
    genericSalt: "Paracetamol IP 650mg",
    manufacturer: "Micro Labs Ltd",
    packSize: "15 Tabs",
    availability: "In Stock",
    ptr: "24.50",
    ptc: "33.76",
  },
  {
    brandName: "Augmentin 625 Duo",
    genericSalt: "Amoxycillin 500mg + Clavulanic Acid 125mg",
    manufacturer: "GlaxoSmithKline",
    packSize: "10 Tabs",
    availability: "In Stock",
    ptr: "162.40",
    ptc: "223.17",
  },
  {
    brandName: "Pan-D",
    genericSalt: "Pantoprazole 40mg + Domperidone 30mg SR",
    manufacturer: "Alkem Laboratories",
    packSize: "15 Caps",
    availability: "In Stock",
    ptr: "148.00",
    ptc: "210.00",
  },
  {
    brandName: "Glycomet-GP 1",
    genericSalt: "Glimepiride 1mg + Metformin 500mg SR",
    manufacturer: "USV Pvt Ltd",
    packSize: "15 Tabs",
    availability: "In Stock",
    ptr: "98.50",
    ptc: "138.60",
  },
  {
    brandName: "Atorva 10",
    genericSalt: "Atorvastatin 10mg",
    manufacturer: "Zydus Lifesciences",
    packSize: "15 Tabs",
    availability: "In Stock",
    ptr: "52.00",
    ptc: "76.40",
  },
  {
    brandName: "Azithral 500",
    genericSalt: "Azithromycin IP 500mg",
    manufacturer: "Alembic Pharmaceuticals",
    packSize: "5 Tabs",
    availability: "Low Stock",
    ptr: "94.10",
    ptc: "131.94",
  },
  {
    brandName: "Telma 40",
    genericSalt: "Telmisartan IP 40mg",
    manufacturer: "Glenmark Pharmaceuticals",
    packSize: "15 Tabs",
    availability: "In Stock",
    ptr: "168.00",
    ptc: "234.50",
  },
  {
    brandName: "Ecosprin 75",
    genericSalt: "Aspirin IP 75mg",
    manufacturer: "USV Pvt Ltd",
    packSize: "14 Tabs",
    availability: "In Stock",
    ptr: "3.90",
    ptc: "5.48",
  },
  {
    brandName: "Lantus SoloStar",
    genericSalt: "Insulin Glargine 100 IU/ml",
    manufacturer: "Sanofi India",
    packSize: "3ml Pen",
    availability: "Low Stock",
    ptr: "465.00",
    ptc: "615.00",
  },
  {
    brandName: "Allegra 120",
    genericSalt: "Fexofenadine 120mg",
    manufacturer: "Sanofi India",
    packSize: "10 Tabs",
    availability: "In Stock",
    ptr: "158.00",
    ptc: "218.50",
  },
  {
    brandName: "Shelcal 500",
    genericSalt: "Calcium 500mg + Vitamin D3 250 IU",
    manufacturer: "Torrent Pharmaceuticals",
    packSize: "15 Tabs",
    availability: "In Stock",
    ptr: "104.00",
    ptc: "144.30",
  },
  {
    brandName: "Montair LC",
    genericSalt: "Montelukast 10mg + Levocetirizine 5mg",
    manufacturer: "Cipla Ltd",
    packSize: "15 Tabs",
    availability: "Low Stock",
    ptr: "235.00",
    ptc: "330.00",
  },
  {
    brandName: "Asthalin Inhaler",
    genericSalt: "Salbutamol 100mcg/dose",
    manufacturer: "Cipla Ltd",
    packSize: "200 MD",
    availability: "In Stock",
    ptr: "118.00",
    ptc: "162.80",
  },
  {
    brandName: "Thyronorm 50mcg",
    genericSalt: "Levothyroxine Sodium IP 50mcg",
    manufacturer: "Abbott India",
    packSize: "120 Tabs",
    availability: "In Stock",
    ptr: "146.00",
    ptc: "202.40",
  },
  {
    brandName: "Monocef 1g Injection",
    genericSalt: "Ceftriaxone Sodium IP 1000mg",
    manufacturer: "Aristo Pharmaceuticals",
    packSize: "1 Vial + WFI",
    availability: "Out of Stock",
    ptr: "48.20",
    ptc: "68.85",
  },
];

function escapeCsvCell(value: string): string {
  const str = String(value ?? "");
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function generateSampleCsv(rows: MedicineItem[] = SAMPLE_MEDICINES): string {
  const headers = [
    "Brand Name",
    "Generic Salt",
    "Manufacturer",
    "Pack Size",
    "Availability",
    "PTR",
    "PTC / MRP",
  ];
  const lines = [headers.map(escapeCsvCell).join(",")];
  for (const row of rows) {
    lines.push(
      [
        row.brandName,
        row.genericSalt,
        row.manufacturer,
        row.packSize,
        row.availability,
        row.ptr,
        row.ptc,
      ]
        .map(escapeCsvCell)
        .join(",")
    );
  }
  return lines.join("\r\n");
}
