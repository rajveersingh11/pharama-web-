export type StoreMode = "retail" | "hospital";

export type Language = "en" | "hi";

export type PageRoute = "home" | "license" | "stock" | "qr" | "contact" | "admin";

export type AvailabilityStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface MedicineItem {
  brandName: string;
  genericSalt: string;
  manufacturer: string;
  packSize: string;
  availability: AvailabilityStatus;
  ptr: string;
  ptc: string;
}

export interface DrugLicenseDetails {
  form20: string;
  form21: string;
  form20B: string;
  form21B: string;
  issueDate: string;
  validUpto: string;
  holderName: string;
  holderAddress: string;
  gstin: string;
}

export interface PharmacistDetails {
  id: string;
  name: string;
  registrationNo: string;
  qualification: string;
  dutyHours: string;
  verified: boolean;
  isPrimary?: boolean;
  photoUrl: string;
  certificateUrl?: string;
}

export interface CertificateUrls {
  form20: string;
  form21: string;
}

export interface PharmacyConfig {
  pharmacyName: string;
  cityBadge: string;
  defaultStoreMode: StoreMode;
  circularRef: string;
  complianceBanner: string;
  stockUpdatedDay: string;
  stockUpdatedDate: string;
  storeHours: string;
  emergencyPhone: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  address: string;
  mapDirectionsUrl: string;
  mapCoordinatesLabel: string;
  qrPortalUrl: string;
  licenses: DrugLicenseDetails;
  pharmacists: PharmacistDetails[];
  certificates: CertificateUrls;
}
