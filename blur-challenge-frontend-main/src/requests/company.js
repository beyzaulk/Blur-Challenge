// src/requests/company.js
import { simpleAPICall } from "../utils/requesting";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5153/api";

// Tüm şirketleri getir
export const getCompanies = () =>
  simpleAPICall({
    endpoint: `${API_BASE_URL}/Enterprise`,
    method: "GET",
  });

// Yeni şirket oluştur
export const createCompany = (data) =>
  simpleAPICall({
    endpoint: `${API_BASE_URL}/Enterprise`,
    method: "POST",
    body: data,
  });

// Şirket durumunu değiştir (Disabled toggle)
export const toggleCompanyStatus = (id) =>
  simpleAPICall({
    endpoint: `${API_BASE_URL}/Enterprise/${id}/status`, // toggle değil status
    method: "PATCH",
  });

// Şirket sil
export const deleteCompany = (id) =>
  simpleAPICall({
    endpoint: `${API_BASE_URL}/Enterprise/${id}`,
    method: "DELETE",
  });
