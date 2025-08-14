// src/context/CompanyContext.jsx
import { createContext, useState, useCallback, useContext } from "react";
import {
  getCompanies as fetchCompaniesAPI,
  createCompany as createCompanyAPI,
  toggleCompanyStatus as toggleCompanyStatusAPI,
  deleteCompany as deleteCompanyAPI,
} from "../requests/company";
import { toast } from "react-hot-toast";

export const CompanyContext = createContext();

export const useCompanyContext = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error("useCompanyContext must be used within a CompanyProvider");
  }
  return context;
};

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getCompanies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCompaniesAPI();
      setCompanies(data || []);
    } catch (err) {
      setError(err.message || "Şirketler yüklenirken hata oluştu");
      toast.error("Şirketler yüklenirken hata oluştu");
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createCompany = useCallback(
    async (companyData) => {
      setLoading(true);
      try {
        await createCompanyAPI(companyData);
        await getCompanies(); // ekleme sonrası listeyi yenile
        toast.success("Şirket başarıyla eklendi");
        return true;
      } catch (err) {
        toast.error(`Şirket eklenemedi: ${err.message}`);
        console.error("Create Error:", err);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [getCompanies]
  );

  const toggleCompanyStatus = useCallback(
    async (companyId) => {
      setLoading(true);
      try {
        await toggleCompanyStatusAPI(companyId);
        await getCompanies(); // güncelleme sonrası listeyi yenile
        toast.success("Durum güncellendi");
        return true;
      } catch (err) {
        toast.error(`Durum değiştirilemedi: ${err.message}`);
        console.error("Toggle Error:", err);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [getCompanies]
  );

  const deleteCompany = useCallback(
    async (companyId) => {
      setLoading(true);
      try {
        await deleteCompanyAPI(companyId);
        await getCompanies(); // silme sonrası listeyi yenile
        toast.success("Şirket silindi");
        return true;
      } catch (err) {
        toast.error(`Silme işlemi başarısız: ${err.message}`);
        console.error("Delete Error:", err);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [getCompanies]
  );

  return (
    <CompanyContext.Provider
      value={{
        companies,
        loading,
        error,
        getCompanies,
        createCompany,
        toggleCompanyStatus,
        deleteCompany,
        refreshCompanies: getCompanies,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
};
