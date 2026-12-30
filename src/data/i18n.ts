import type { AvailabilityStatus, Language } from "../types/pharmacy";

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      overview: string;
      credentials: string;
      stock: string;
      qr: string;
      contact: string;
      admin: string;
      backToPortal: string;
      whatsappCall: string;
      openNow: string;
      closedNow: string;
    };
    hero: {
      retail: string;
      hospital: string;
      subtitle: string;
      addressLabel: string;
      hoursLabel: string;
      phoneLabel: string;
      viewStock: string;
      verifyLicense: string;
      snapshotEyebrow: string;
      snapshotTitle: string;
      viewQrLink: string;
      featuredEyebrow: string;
      featuredTitle: string;
      featuredSubtitle: string;
      viewAllStock: string;
      teamEyebrow: string;
      teamTitle: string;
      teamSubtitle: string;
      retailPriceLabel: string;
      ptrPriceLabel: string;
    };
    checklist: {
      licenseTitle: string;
      licenseDesc: string;
      pharmTitle: string;
      pharmDesc: string;
      stockTitle: string;
      qrTitle: string;
      qrDesc: string;
    };
    credentials: {
      eyebrow: string;
      title: string;
      cardALabel: string;
      cardATitle: string;
      validActive: string;
      cardBLabel: string;
      cardBTitle: string;
      verifiedPharm: string;
      viewForm20: string;
      viewForm21: string;
      viewPharmCert: string;
    };
    stock: {
      eyebrow: string;
      title: string;
      searchPlaceholder: string;
      all: string;
      inStock: string;
      lowStock: string;
      outOfStock: string;
      hospitalToggle: string;
      colBrand: string;
      colSalt: string;
      colMfr: string;
      colPack: string;
      colStatus: string;
      colAction: string;
      askWhatsapp: string;
      disclaimerPrefix: string;
      disclaimerSuffix: string;
    };
    qr: {
      eyebrow: string;
      title: string;
      printBtn: string;
      scanHeading: string;
      step1: string;
      step2: string;
      step3: string;
      guideline: string;
    };
  }
> = {
  en: {
    nav: {
      overview: "Overview",
      credentials: "License & Pharmacist",
      stock: "Weekly Stock",
      qr: "Counter QR",
      contact: "Contact",
      admin: "Owner Admin",
      backToPortal: "Back to Public Portal",
      whatsappCall: "WhatsApp / Call",
      openNow: "Open Now",
      closedNow: "Closed",
    },
    hero: {
      retail: "Retail Pharmacy",
      hospital: "Hospital Pharmacy",
      subtitle: "Login-Free Public Compliance & Medicine Availability Portal — Uttar Pradesh",
      addressLabel: "Registered Shop Address",
      hoursLabel: "Store Timings",
      phoneLabel: "Emergency & Inquiry Phone",
      viewStock: "View Weekly Stock",
      verifyLicense: "Verify License & Pharmacist",
      snapshotEyebrow: "3-Second Verification",
      snapshotTitle: "UPFSDA Compliance Snapshot",
      viewQrLink: "View Counter QR Standee →",
      featuredEyebrow: "Available Medicines",
      featuredTitle: "Featured Medicine Stock",
      featuredSubtitle: "Verified stock preview. Switch to Hospital View for wholesale PTR.",
      viewAllStock: "View All Medicines →",
      teamEyebrow: "Our Team",
      teamTitle: "Qualified Registered Pharmacists",
      teamSubtitle: "UP Pharmacy Council registered professionals supervising every prescription.",
      retailPriceLabel: "Retail MRP",
      ptrPriceLabel: "PTR (Hospital)",
    },
    checklist: {
      licenseTitle: "Drug License Displayed",
      licenseDesc: "Form 20 / 21 & 20B / 21B",
      pharmTitle: "Pharmacist Verified",
      pharmDesc: "UP-PC Registered & On Duty",
      stockTitle: "Weekly Stock Published",
      qrTitle: "Counter QR Active",
      qrDesc: "A4 Printable Standee",
    },
    credentials: {
      eyebrow: "3-Second Inspection & Patient Verification",
      title: "License Holder & Registered Pharmacist Credentials",
      cardALabel: "Card A",
      cardATitle: "Drug License Details",
      validActive: "Valid & Active",
      cardBLabel: "Card B",
      cardBTitle: "Registered Pharmacist",
      verifiedPharm: "Verified Pharmacist",
      viewForm20: "View Form 20",
      viewForm21: "View Form 21",
      viewPharmCert: "View UP-PC Certificate",
    },
    stock: {
      eyebrow: "Live Weekly Inventory",
      title: "Weekly Medicine Stock List",
      searchPlaceholder: "Search by Brand Name, Generic Salt, or Manufacturer...",
      all: "All",
      inStock: "In Stock",
      lowStock: "Low Stock",
      outOfStock: "Out of Stock",
      hospitalToggle: "Hospital Pharmacy View (PTR / PTC)",
      colBrand: "Medicine Brand Name",
      colSalt: "Generic / Salt Name",
      colMfr: "Manufacturer / Company",
      colPack: "Pack Size",
      colStatus: "Availability",
      colAction: "Inquiry",
      askWhatsapp: "Ask",
      disclaimerPrefix: "Weekly stock list updated every",
      disclaimerSuffix: "Availability may change between updates—call or WhatsApp to confirm before visiting.",
    },
    qr: {
      eyebrow: "A4 Counter Display Placard",
      title: "Printable Billing Counter QR Code Sheet",
      printBtn: "Print Counter QR Sheet",
      scanHeading: "Scan to View License, Pharmacist Details & Weekly Medicine Stock",
      step1: "Scan QR",
      step2: "Verify License & Pharmacist",
      step3: "Check Weekly Stock",
      guideline: "Mandatory Counter Display • As per UPFSDA Public Disclosure Guidelines.",
    },
  },
  hi: {
    nav: {
      overview: "मुख्य पृष्ठ",
      credentials: "लाइसेंस व फार्मासिस्ट",
      stock: "साप्ताहिक स्टॉक",
      qr: "काउंटर QR",
      contact: "संपर्क",
      admin: "ओनर एडमिन",
      backToPortal: "पब्लिक पोर्टल पर लौटें",
      whatsappCall: "व्हाट्सएप / कॉल",
      openNow: "अभी खुला है",
      closedNow: "बंद है",
    },
    hero: {
      retail: "रिटेल फार्मेसी",
      hospital: "हॉस्पिटल फार्मेसी",
      subtitle: "बिना लॉगिन सार्वजनिक अनुपालन व दवा उपलब्धता पोर्टल — उत्तर प्रदेश",
      addressLabel: "पंजीकृत दुकान का पता",
      hoursLabel: "खुलने का समय",
      phoneLabel: "आपातकालीन व पूछताछ फ़ोन",
      viewStock: "साप्ताहिक स्टॉक देखें",
      verifyLicense: "लाइसेंस व फार्मासिस्ट जांचें",
      snapshotEyebrow: "3-सेकंड सत्यापन",
      snapshotTitle: "UPFSDA अनुपालन सारांश",
      viewQrLink: "काउंटर QR स्टैंडी देखें →",
      featuredEyebrow: "उपलब्ध दवाइयाँ",
      featuredTitle: "प्रमुख दवा स्टॉक",
      featuredSubtitle: "सत्यापित स्टॉक पूर्वावलोकन। थोक PTR देखने के लिए हॉस्पिटल व्यू चुनें।",
      viewAllStock: "सभी दवाइयाँ देखें →",
      teamEyebrow: "हमारी टीम",
      teamTitle: "पंजीकृत योग्य फ़ार्मासिस्ट",
      teamSubtitle: "UP फ़ार्मेसी काउंसिल में पंजीकृत विशेषज्ञ जो हर पर्चे की जांच करते हैं।",
      retailPriceLabel: "खुदरा मूल्य",
      ptrPriceLabel: "PTR (हॉस्पिटल)",
    },
    checklist: {
      licenseTitle: "ड्रग लाइसेंस प्रदर्शित",
      licenseDesc: "फॉर्म 20 / 21 व 20B / 21B",
      pharmTitle: "फार्मासिस्ट सत्यापित",
      pharmDesc: "UP-PC पंजीकृत व ड्यूटी पर",
      stockTitle: "साप्ताहिक स्टॉक प्रकाशित",
      qrTitle: "काउंटर QR सक्रिय",
      qrDesc: "A4 प्रिंट करने योग्य स्टैंडी",
    },
    credentials: {
      eyebrow: "निरीक्षण व मरीज़ सत्यापन",
      title: "लाइसेंस धारक व पंजीकृत फार्मासिस्ट विवरण",
      cardALabel: "कार्ड A",
      cardATitle: "ड्रग लाइसेंस विवरण",
      validActive: "वैध व सक्रिय",
      cardBLabel: "कार्ड B",
      cardBTitle: "पंजीकृत फार्मासिस्ट",
      verifiedPharm: "सत्यापित फार्मासिस्ट",
      viewForm20: "फॉर्म 20 देखें",
      viewForm21: "फॉर्म 21 देखें",
      viewPharmCert: "UP-PC प्रमाणपत्र देखें",
    },
    stock: {
      eyebrow: "साप्ताहिक दवा सूची",
      title: "साप्ताहिक दवा स्टॉक सूची",
      searchPlaceholder: "ब्रांड नाम, जेनेरिक साल्ट या कंपनी से खोजें...",
      all: "सभी",
      inStock: "उपलब्ध",
      lowStock: "कम स्टॉक",
      outOfStock: "स्टॉक समाप्त",
      hospitalToggle: "हॉस्पिटल फार्मेसी व्यू (PTR / PTC)",
      colBrand: "दवा का ब्रांड नाम",
      colSalt: "जेनेरिक / साल्ट नाम",
      colMfr: "निर्माता कंपनी",
      colPack: "पैक साइज़",
      colStatus: "उपलब्धता",
      colAction: "पूछताछ",
      askWhatsapp: "पूछें",
      disclaimerPrefix: "साप्ताहिक स्टॉक सूची हर",
      disclaimerSuffix: "को अपडेट की जाती है। आने से पहले कॉल या व्हाट्सएप से पुष्टि करें।",
    },
    qr: {
      eyebrow: "A4 काउंटर डिस्प्ले कार्ड",
      title: "प्रिंट करने योग्य बिलिंग काउंटर QR कोड शीट",
      printBtn: "काउंटर QR शीट प्रिंट करें",
      scanHeading: "लाइसेंस, फार्मासिस्ट विवरण और साप्ताहिक दवा स्टॉक देखने के लिए स्कैन करें",
      step1: "QR स्कैन करें",
      step2: "लाइसेंस व फार्मासिस्ट जांचें",
      step3: "दवा स्टॉक देखें",
      guideline: "अनिवार्य काउंटर डिस्प्ले • UPFSDA सार्वजनिक प्रकटीकरण दिशानिर्देशों के अनुसार।",
    },
  },
};

export function translateAvailability(status: AvailabilityStatus, lang: Language): string {
  const t = TRANSLATIONS[lang].stock;
  if (status === "Low Stock") return t.lowStock;
  if (status === "Out of Stock") return t.outOfStock;
  return t.inStock;
}
