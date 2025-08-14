import { useContext, useState } from "react";
import { CompanyContext } from "../contexts/CompanyContext";
import { toast } from "react-hot-toast";

export default function CompanyDetailModal({ company, onClose, onDelete }) {
  const { toggleCompanyStatus } = useContext(CompanyContext);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggleStatus = async () => {
    // Eksik bilgi kontrolü
    if (
      !company.phone ||
      !company.email ||
      !company.taxNumber ||
      !company.address
    ) {
      toast.error("Şirket bilgileri eksik, önce tamamlayın.");
      return;
    }

    setIsUpdating(true);
    try {
      await toggleCompanyStatus(company.id);
      toast.success(
        `Şirket başarıyla ${
          company.isActive ? "pasif" : "aktif"
        } hale getirildi`
      );
      onClose();
    } catch (error) {
      toast.error("Durum değiştirilemedi: " + error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="bg-gradient-to-br from-white to-blue-50 text-gray-900 w-full max-w-2xl rounded-xl shadow-lg p-5 sm:p-6 overflow-y-auto max-h-[85vh] relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 btn btn-sm btn-circle text-gray-900"
        >
          ✕
        </button>

        {/* Header */}
        <h3 className="font-bold text-2xl mb-5 text-center sm:text-left border-b border-blue-200 pb-2">
          {company.title} Detayları
        </h3>

        {/* Company Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Contact Info */}
          <div className="space-y-1">
            <h4 className="font-semibold text-gray-500">İletişim Bilgileri</h4>
            <div className="divider m-0"></div>
            <p>
              <span className="font-medium">Telefon:</span>{" "}
              {company.phone || "-"}
            </p>
            <p>
              <span className="font-medium">E-posta:</span>{" "}
              {company.email || "-"}
            </p>
            <p>
              <span className="font-medium">Bakiye:</span>{" "}
              {company.balance?.toFixed(2) || "0.00"} ₺
            </p>
          </div>

          {/* Tax Info */}
          <div className="space-y-1">
            <h4 className="font-semibold text-gray-500">Vergi Bilgileri</h4>
            <div className="divider m-0"></div>
            <p>
              <span className="font-medium">Vergi No:</span>{" "}
              {company.taxNumber || "-"}
            </p>
            <p>
              <span className="font-medium">Vergi Dairesi:</span>{" "}
              {company.taxDistrict || "-"} / {company.taxProvince || "-"}
            </p>
            <p>
              <span className="font-medium">Durum:</span>{" "}
              {company.isActive ? (
                <span className="badge badge-success ml-2">Aktif</span>
              ) : (
                <span className="badge badge-error ml-2">Pasif</span>
              )}
            </p>
          </div>

          {/* Address */}
          <div className="md:col-span-2 space-y-1">
            <h4 className="font-semibold text-gray-500">Adres</h4>
            <div className="divider m-0"></div>
            <p>{company.address || "-"}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-center sm:justify-end gap-3 mt-3 flex-wrap">
          <button
            className={`btn px-5 py-1.5 rounded-lg ${
              company.isActive
                ? "bg-red-500 text-white"
                : "bg-green-500 text-white"
            }`}
            onClick={handleToggleStatus}
            disabled={isUpdating}
          >
            {isUpdating ? (
              <span className="loading loading-spinner"></span>
            ) : company.isActive ? (
              "Pasif Yap"
            ) : (
              "Aktif Yap"
            )}
          </button>

          <button
            className="btn bg-gradient-to-r from-red-500 to-red-600 text-white px-5 py-1.5 rounded-lg"
            onClick={() => {
              onClose();
              onDelete(company.id);
            }}
          >
            Şirketi Sil
          </button>

          <button
            className="btn btn-ghost px-5 py-1.5 rounded-lg"
            onClick={onClose}
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
