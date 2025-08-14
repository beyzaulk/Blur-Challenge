import { useEffect, useState } from "react";
import { requestSampleRequest } from "./requests/sample-requests";
import { Toaster } from "react-hot-toast";

function App({ children }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    requestSampleRequest({ message: "Ping" })
      .then((data) => {
        console.log(data.user_message);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error(error.status, error.message);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 shadow-xl"></div>
      </div>
    );
  }

  return (
    <>
      {children}
      <Toaster position="top-right" />
    </>
  );
}

export default App;

// Ana sayfa bileşeni
export function HomePage({ navigate }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white p-6 sm:p-12">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-8 sm:p-12 flex flex-col items-center gap-10 border border-gray-100">
        {/* Başlık */}
        <h1 className="text-5xl font-extrabold text-gray-800 pb-4 mb-6 text-center w-full border-b-4 border-blue-600 shadow-md rounded-b-lg">
          Şirket Yönetim Paneli
        </h1>

        {/* Açıklama */}
        <p className="text-lg sm:text-xl text-gray-600 max-w-xl text-center italic tracking-wide">
          Yeni şirketler ekleyin, durumlarını yönetin ve detaylarını
          görüntüleyin.
        </p>

        {/* Buton */}
        <div className="w-full flex justify-center mt-6">
          <button
            onClick={() => navigate("/enterprises")}
            className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold rounded-2xl shadow-2xl transform transition hover:-translate-y-1 hover:scale-105 active:scale-95 duration-300"
          >
            <span className="mr-2 text-xl">🚀</span> Şirketler Sayfasına Git
          </button>
        </div>
      </div>
    </div>
  );
}
