export const ENV = {
  useSecure: Boolean(process.env?.EXPO_PUBLIC_USE_SECURE || true),
  baseUrl: String(
    process.env?.EXPO_PUBLIC_BASE_URL || "http://localhost:8000/api"
  ),
  apiTimeout: Number(process.env?.EXPO_PUBLIC_API_TIMEOUT || 10000),
};
