import { useState } from "react";
import { useCompanyContext } from "../contexts/CompanyContext";
import CompanyDetailModal from "../components/CompanyDetailModal";
import { toast } from "react-hot-toast";

export default function CompanyTable() {
  const { companies, loading, getCompanies, deleteCompany } =
    useCompanyContext();
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "desc",
  });

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedCompanies = [...companies].sort((a, b) => {
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const handleDelete = async (id) => {
    if (window.confirm("Bu şirketi silmek istediğinize emin misiniz?")) {
      const success = await deleteCompany(id);
      if (success) {
        toast.success("Şirket başarıyla silindi");
        getCompanies();
      } else {
        toast.error("Silme işlemi başarısız");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center my-12">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="bg-base-100 rounded-lg shadow-md p-4">
      {selectedCompany && (
        <CompanyDetailModal
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
          onDelete={handleDelete}
        />
      )}

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full text-gray-800">
          <thead>
            <tr>
              <th
                onClick={() => handleSort("title")}
                className="cursor-pointer hover:bg-base-200 text-gray-900"
              >
                Şirket Adı{" "}
                {sortConfig.key === "title" &&
                  (sortConfig.direction === "asc" ? "↑" : "↓")}
              </th>
              <th
                onClick={() => handleSort("balance")}
                className="cursor-pointer hover:bg-base-200 text-gray-900"
              >
                Bakiye{" "}
                {sortConfig.key === "balance" &&
                  (sortConfig.direction === "asc" ? "↑" : "↓")}
              </th>
              <th
                onClick={() => handleSort("createdAt")}
                className="cursor-pointer hover:bg-base-200 text-gray-900"
              >
                Oluşturulma Tarihi{" "}
                {sortConfig.key === "createdAt" &&
                  (sortConfig.direction === "asc" ? "↑" : "↓")}
              </th>
              <th className="text-gray-900">Doğrulandı</th>
              <th className="text-gray-900">Durum</th>
              <th className="text-gray-900">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {sortedCompanies.length > 0 ? (
              sortedCompanies.map((company) => (
                <tr
                  key={company.id}
                  onClick={() => setSelectedCompany(company)}
                  className="cursor-pointer"
                >
                  <td className="font-medium text-gray-800 hover:text-primary">
                    {company.title}
                  </td>
                  <td className="text-gray-800">
                    {company.balance?.toFixed(2)} ₺
                  </td>
                  <td className="text-gray-800">
                    {company.createdAt
                      ? new Date(company.createdAt).toLocaleString("tr-TR", {
                          hour: "2-digit",
                          minute: "2-digit",
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        })
                      : "-"}
                  </td>
                  <td>
                    {company.verified ? (
                      <span className="badge badge-success gap-2">Evet</span>
                    ) : (
                      <span className="badge badge-error gap-2">Hayır</span>
                    )}
                  </td>
                  <td>
                    {!company.disabled ? (
                      <span className="badge badge-success gap-2">Aktif</span>
                    ) : (
                      <span className="badge badge-error gap-2">Pasif</span>
                    )}
                  </td>
                  <td>
                    <button
                      className="btn btn-xs btn-error"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(company.id);
                      }}
                    >
                      Sil
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-8 text-gray-500">
                  Kayıtlı şirket bulunamadı
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
