import { useState } from "react";
import { useCompanyContext } from "../contexts/CompanyContext";
import { toast } from "react-hot-toast";

export default function CompanyModal({ onClose, onSuccess }) {
  const { createCompany } = useCompanyContext();
  const [formData, setFormData] = useState({
    Title: "",
    Phone: "",
    Email: "",
    Balance: 0,
    Address: "",
    TaxNumber: "",
    TaxProvince: "",
    TaxDistrict: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.Title.trim()) newErrors.Title = "Şirket adı zorunludur";
    if (!/^90\d{10}$/.test(formData.Phone))
      newErrors.Phone = "Geçerli bir telefon numarası girin (90XXXXXXXXXX)";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.Email))
      newErrors.Email = "Geçerli bir e-posta adresi girin";
    if (formData.Balance < 0) newErrors.Balance = "Bakiye negatif olamaz";
    if (!/^\d{10}$/.test(formData.TaxNumber))
      newErrors.TaxNumber = "Vergi numarası 10 haneli olmalıdır";
    if (!formData.Address.trim()) newErrors.Address = "Adres zorunludur";
    if (!formData.TaxProvince.trim())
      newErrors.TaxProvince = "Vergi dairesi ili zorunludur";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Lütfen formdaki hataları düzeltin");
      return;
    }
    setIsSubmitting(true);
    try {
      const success = await createCompany(formData);
      if (success) {
        toast.success("Şirket başarıyla eklendi!");
        if (onSuccess) onSuccess();
        onClose();
      }
    } catch (error) {
      toast.error("Şirket eklenirken hata oluştu: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "Balance" ? parseFloat(value) || 0 : value,
    }));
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

        <h3 className="font-bold text-2xl mb-5 text-center sm:text-left border-b border-blue-200 pb-2">
          Yeni Şirket Ekle
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Şirket Adı */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Şirket Adı*</span>
              </label>
              <input
                type="text"
                name="Title"
                className={`input input-bordered w-full ${
                  errors.Title
                    ? "input-error"
                    : "border-gray-300 focus:border-blue-400 focus:ring-0"
                }`}
                value={formData.Title}
                onChange={handleChange}
              />
              {errors.Title && (
                <span className="text-error text-sm">{errors.Title}</span>
              )}
            </div>

            {/* Telefon */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Telefon* (90XXXXXXXXXX)
                </span>
              </label>
              <input
                type="tel"
                name="Phone"
                placeholder="905551234567"
                className={`input input-bordered w-full ${
                  errors.Phone
                    ? "input-error"
                    : "border-gray-300 focus:border-blue-400 focus:ring-0"
                }`}
                value={formData.Phone}
                onChange={handleChange}
              />
              {errors.Phone && (
                <span className="text-error text-sm">{errors.Phone}</span>
              )}
            </div>

            {/* E-posta */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">E-posta*</span>
              </label>
              <input
                type="email"
                name="Email"
                className={`input input-bordered w-full ${
                  errors.Email
                    ? "input-error"
                    : "border-gray-300 focus:border-blue-400 focus:ring-0"
                }`}
                value={formData.Email}
                onChange={handleChange}
              />
              {errors.Email && (
                <span className="text-error text-sm">{errors.Email}</span>
              )}
            </div>

            {/* Bakiye */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Bakiye (₺)*</span>
              </label>
              <input
                type="number"
                name="Balance"
                step="0.01"
                className={`input input-bordered w-full ${
                  errors.Balance
                    ? "input-error"
                    : "border-gray-300 focus:border-blue-400 focus:ring-0"
                }`}
                value={formData.Balance}
                onChange={handleChange}
              />
              {errors.Balance && (
                <span className="text-error text-sm">{errors.Balance}</span>
              )}
            </div>

            {/* Vergi No */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Vergi No* (10 haneli)
                </span>
              </label>
              <input
                type="text"
                name="TaxNumber"
                maxLength="10"
                className={`input input-bordered w-full ${
                  errors.TaxNumber
                    ? "input-error"
                    : "border-gray-300 focus:border-blue-400 focus:ring-0"
                }`}
                value={formData.TaxNumber}
                onChange={handleChange}
              />
              {errors.TaxNumber && (
                <span className="text-error text-sm">{errors.TaxNumber}</span>
              )}
            </div>

            {/* Vergi Dairesi İli */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Vergi Dairesi İli*
                </span>
              </label>
              <input
                type="text"
                name="TaxProvince"
                className={`input input-bordered w-full ${
                  errors.TaxProvince
                    ? "input-error"
                    : "border-gray-300 focus:border-blue-400 focus:ring-0"
                }`}
                value={formData.TaxProvince}
                onChange={handleChange}
              />
              {errors.TaxProvince && (
                <span className="text-error text-sm">{errors.TaxProvince}</span>
              )}
            </div>

            {/* Vergi Dairesi İlçesi */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Vergi Dairesi İlçesi
                </span>
              </label>
              <input
                type="text"
                name="TaxDistrict"
                className="input input-bordered w-full border-gray-300 focus:border-blue-400 focus:ring-0"
                value={formData.TaxDistrict}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Adres */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Adres*</span>
            </label>
            <textarea
              name="Address"
              className="textarea textarea-bordered h-24 border-gray-300 focus:border-blue-400 focus:ring-0"
              value={formData.Address}
              onChange={handleChange}
            />
            {errors.Address && (
              <span className="text-error text-sm">{errors.Address}</span>
            )}
          </div>

          {/* Modal Actions */}
          <div className="flex justify-center sm:justify-end gap-3 mt-3 flex-wrap">
            <button
              type="button"
              className="btn btn-outline px-5 py-1.5 rounded-lg"
              onClick={onClose}
              disabled={isSubmitting}
            >
              İptal
            </button>
            <button
              type="submit"
              className="btn bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-1.5 rounded-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="loading loading-spinner"></span>
              ) : (
                "Kaydet"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
