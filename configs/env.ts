import "dotenv";

export const ENV = {
  useSecure: Boolean(process.env?.USE_SECURE || true),
  baseUrl: String(process.env?.BASE_URL || "http://localhost:3000/api"),
  apiTimeout: Number(process.env?.API_TIMEOUT || 5000),
};
