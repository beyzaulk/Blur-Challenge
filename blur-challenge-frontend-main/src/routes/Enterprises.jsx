import { useState, useEffect } from "react";
import { useCompanyContext } from "../contexts/CompanyContext";
import CompanyTable from "../components/CompanyTable";
import CompanyModal from "../components/CompanyModal";
import { toast } from "react-hot-toast";

export default function Enterprises() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { companies, refreshCompanies, loading, error } = useCompanyContext();

  useEffect(() => {
    refreshCompanies();
  }, [refreshCompanies]);

  const handleSuccess = () => {
    setIsModalOpen(false);
    toast.success("Şirket başarıyla eklendi!");
    refreshCompanies();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl sm:text-4xl font-bold border-b-2 border-blue-300 pb-2 text-gray-900">
            Şirket Yönetimi
          </h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:scale-105 transition"
          >
            Yeni Şirket Ekle
          </button>
        </div>

        {loading && (
          <p className="text-gray-500 text-center mt-8 animate-pulse">
            Yükleniyor...
          </p>
        )}
        {error && (
          <p className="text-red-500 text-center mt-8 font-medium">{error}</p>
        )}

        {!loading && companies.length > 0 ? (
          <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
            <CompanyTable />
          </div>
        ) : (
          !loading && (
            <p className="text-gray-500 text-center mt-8">
              Henüz şirket bulunmuyor.
            </p>
          )
        )}

        {isModalOpen && (
          <CompanyModal
            onClose={() => setIsModalOpen(false)}
            onSuccess={handleSuccess}
          />
        )}
      </div>
    </div>
  );
}
