import type { MedicineItem, PharmacyConfig } from "../types/pharmacy";

export const DEFAULT_PHARMACY_CONFIG: PharmacyConfig = {
  pharmacyName: "Raghav Medical Store",
  cityBadge: "Moradabad, UP",
  defaultStoreMode: "retail",
  circularRef: "FSDA/OC/2026-27/3208",
  complianceBanner:
    "UPFSDA Public Disclosure Portal • Drug License UP21210000320 (Form 21) • 100% Genuine Medicines",
  stockUpdatedDay: "Sunday",
  stockUpdatedDate: "Sunday, Dec 27, 2026",
  storeHours: "9:00 AM – 10:00 PM (Open All 7 Days)",
  emergencyPhone: "+91 99170 03473",
  whatsappNumber: "919917003473",
  whatsappDefaultMessage:
    "Namaste, I am enquiring about medicine availability at Raghav Medical Store.",
  email: "arshhabib0786@gmail.com",
  address:
    "B-1/08, Ramganga Vihar Phase II, Moradabad, Uttar Pradesh - 244001",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=B-1%2F08+Ramganga+Vihar+Phase+II+Moradabad+Uttar+Pradesh+244001",
  mapCoordinatesLabel: "28.8386° N, 78.7733° E • Ramganga Vihar Phase II, Moradabad",
  qrPortalUrl: "https://raghavmedicalstore.com/",
  licenses: {
    form20: "Displayed at Store Counter",
    form21: "UP21210000320",
    form20B: "Retail Pharmacy Only",
    form21B: "Retail Pharmacy Only",
    issueDate: "18 Jan 2020",
    validUpto: "Active • Renewed",
    holderName: "Rajni Jain",
    holderAddress:
      "B-1/08, Ramganga Vihar Phase II, Moradabad, Uttar Pradesh - 244001",
    gstin: "Available on Tax Invoice",
  },
  pharmacists: [
    {
      id: "pharm-1",
      name: "Mohammad Arsh",
      registrationNo: "REG/250624/0122712",
      qualification: "D. Pharma (UP Pharmacy Council)",
      dutyHours: "9:00 AM – 9:30 PM (Full-Time Supervised)",
      verified: true,
      isPrimary: true,
      photoUrl: "/images/pharmacists/mohammad-arsh.jpeg",
      certificateUrl: "",
    },
    {
      id: "pharm-2",
      name: "Mohd Danish Khan",
      registrationNo: "REG/220825/0170631",
      qualification: "D. Pharma (UP Pharmacy Council)",
      dutyHours: "9:00 AM – 9:30 PM (Registered Pharmacist)",
      verified: true,
      isPrimary: false,
      photoUrl: "/images/pharmacists/danish-khan.jpeg",
      certificateUrl: "",
    },
    {
      id: "pharm-3",
      name: "Amit Kumar Jain",
      registrationNo: "REG/210324/0105156",
      qualification: "D. Pharma (UP Pharmacy Council)",
      dutyHours: "9:00 AM – 9:30 PM (Registered Pharmacist)",
      verified: true,
      isPrimary: false,
      photoUrl: "/images/pharmacists/amit-kumar-jain.jpeg",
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
    brandName: "Oflamaz OZ",
    genericSalt: "Ofloxacin 200mg + Ornidazole 500mg",
    manufacturer: "Authorized Distributor",
    packSize: "Tablet • 10 Tabs",
    availability: "In Stock",
    ptr: "128.00",
    ptc: "168.00",
  },
  {
    brandName: "Feedy FG-08",
    genericSalt: "Nutritional & Clinical Supplement",
    manufacturer: "Authorized Distributor",
    packSize: "Medical Supply • 1 Unit",
    availability: "In Stock",
    ptr: "8.00",
    ptc: "68.00",
  },
  {
    brandName: "RL 500ml",
    genericSalt: "Compound Sodium Lactate (Ringer Lactate) IP",
    manufacturer: "Authorized Distributor",
    packSize: "IV Fluid • 500ml Bottle",
    availability: "In Stock",
    ptr: "24.50",
    ptc: "69.39",
  },
  {
    brandName: "NS 500ml",
    genericSalt: "Sodium Chloride 0.9% w/v (Normal Saline) IP",
    manufacturer: "Authorized Distributor",
    packSize: "IV Fluid • 500ml Bottle",
    availability: "In Stock",
    ptr: "24.50",
    ptc: "94.55",
  },
  {
    brandName: "Histo-S",
    genericSalt: "Antihistamine & Supportive Formulation",
    manufacturer: "Authorized Distributor",
    packSize: "Specialty • 1 Unit",
    availability: "Low Stock",
    ptr: "176.27",
    ptc: "260.00",
  },
  {
    brandName: "Dolo-650",
    genericSalt: "Paracetamol IP 650mg",
    manufacturer: "Micro Labs Ltd",
    packSize: "Tablet • 15 Tabs",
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
