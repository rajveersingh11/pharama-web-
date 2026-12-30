import { useEffect, useMemo, useState } from "react";
import { AdminPortal } from "./components/AdminPortal";
import { ContactPage } from "./components/ContactPage";
import { CounterQrSection } from "./components/CounterQrSection";
import { CredentialsSection } from "./components/CredentialsSection";
import { FooterContact } from "./components/FooterContact";
import { Header } from "./components/Header";
import { HeroOverview } from "./components/HeroOverview";
import { PageBreadcrumb } from "./components/PageBreadcrumb";
import { StockSection } from "./components/StockSection";
import { TopComplianceStrip } from "./components/TopComplianceStrip";
import { useRoute } from "./hooks/useRoute";
import type { Language, MedicineItem, PharmacyConfig, StoreMode } from "./types/pharmacy";
import {
  loadPharmacyConfig,
  loadStockList,
  resetPharmacyConfig,
  resetStockList,
  savePharmacyConfig,
  saveStockList,
} from "./utils/storage";

export function App() {
  const { route, navigate } = useRoute();
  const [config, setConfig] = useState<PharmacyConfig>(() => loadPharmacyConfig());
  const initialStock = useMemo(() => loadStockList(), []);
  const [medicines, setMedicines] = useState<MedicineItem[]>(initialStock.medicines);
  const [isCustomStock, setIsCustomStock] = useState<boolean>(initialStock.isCustom);
  const [stockUpdatedDate, setStockUpdatedDate] = useState<string>(
    initialStock.updatedDate || config.stockUpdatedDate
  );
  const [stockUpdatedAt, setStockUpdatedAt] = useState<number | null>(
    initialStock.updatedAt
  );
  const [storeMode, setStoreMode] = useState<StoreMode>(config.defaultStoreMode);
  const [lang, setLang] = useState<Language>("en");
  const [largeText, setLargeText] = useState(false);
  const [quickSearchQuery, setQuickSearchQuery] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("large-text-mode", largeText);
  }, [largeText]);

  const whatsappUrl = useMemo(() => {
    const phone = config.whatsappNumber.replace(/\D/g, "");
    const msg = encodeURIComponent(config.whatsappDefaultMessage);
    return `https://wa.me/${phone}?text=${msg}`;
  }, [config.whatsappNumber, config.whatsappDefaultMessage]);

  function handleSaveConfig(next: PharmacyConfig) {
    setConfig(next);
    savePharmacyConfig(next);
  }

  function handleResetConfig() {
    const fresh = resetPharmacyConfig();
    setConfig(fresh);
  }

  function handleUploadStock(rows: MedicineItem[], updatedDate: string) {
    setMedicines(rows);
    setIsCustomStock(true);
    setStockUpdatedDate(updatedDate);
    setStockUpdatedAt(Date.now());
    saveStockList(rows, updatedDate);
  }

  function handleResetStock() {
    const sample = resetStockList();
    setMedicines(sample);
    setIsCustomStock(false);
    setStockUpdatedDate(config.stockUpdatedDate);
    setStockUpdatedAt(null);
  }

  function handleQuickSearch(query: string) {
    setQuickSearchQuery(query);
    navigate("stock");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <TopComplianceStrip
        config={config}
        stockUpdatedDate={stockUpdatedDate}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "en" ? "hi" : "en"))}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((v) => !v)}
      />
      <Header
        config={config}
        whatsappUrl={whatsappUrl}
        currentRoute={route}
        onNavigate={navigate}
        lang={lang}
      />

      <PageBreadcrumb route={route} lang={lang} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {route === "admin" && (
          <AdminPortal
            config={config}
            medicines={medicines}
            isCustomStock={isCustomStock}
            stockUpdatedAt={stockUpdatedAt}
            onSaveConfig={handleSaveConfig}
            onResetConfig={handleResetConfig}
            onUploadStock={handleUploadStock}
            onResetStock={handleResetStock}
            onExitAdmin={() => navigate("home")}
          />
        )}

        {route === "home" && (
          <HeroOverview
            config={config}
            storeMode={storeMode}
            onChangeStoreMode={setStoreMode}
            stockUpdatedDate={stockUpdatedDate}
            medicineCount={medicines.length}
            medicines={medicines}
            lang={lang}
            onNavigate={navigate}
            onQuickSearch={handleQuickSearch}
          />
        )}

        {route === "license" && <CredentialsSection config={config} lang={lang} />}

        {route === "stock" && (
          <StockSection
            medicines={medicines}
            hospitalView={storeMode === "hospital"}
            onToggleHospitalView={(val) => setStoreMode(val ? "hospital" : "retail")}
            stockUpdatedDay={config.stockUpdatedDay}
            whatsappNumber={config.whatsappNumber}
            lang={lang}
            initialQuery={quickSearchQuery}
          />
        )}

        {route === "qr" && <CounterQrSection config={config} lang={lang} />}

        {route === "contact" && (
          <ContactPage config={config} whatsappUrl={whatsappUrl} lang={lang} />
        )}
      </main>

      <FooterContact
        config={config}
        whatsappUrl={whatsappUrl}
        onOpenAdmin={() => navigate("admin")}
      />
    </div>
  );
}

export default App;
