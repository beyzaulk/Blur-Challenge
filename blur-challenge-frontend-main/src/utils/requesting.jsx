export const simpleAPICall = async ({
  endpoint,
  body = {},
  method = "POST",
  options = {},
  verbose = false,
}) => {
  const config = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  };

  if (method !== "GET" && method !== "DELETE") {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(endpoint, config);

    // DELETE isteklerinde body olmayabilir
    const result = method === "DELETE" ? null : await response.json();

    if (!response.ok) {
      throw {
        status: response.status,
        message: result?.message || result?.detail || "Bir hata oluştu",
        data: result,
      };
    }

    if (verbose) console.log("API Success:", result);

    // Frontend tarafı için data key'i ile dön
    return result;
  } catch (error) {
    if (verbose) console.error("API Error:", error);
    throw error;
  }
};
