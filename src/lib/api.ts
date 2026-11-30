import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is missing.");
}

type ApiRequestConfig = {
  auth?: "required" | "optional" | "none";
};

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  config: ApiRequestConfig = {},
): Promise<T> {
  const authMode = config.auth ?? "required";

  const headers = new Headers(options.headers);

  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  if (authMode !== "none") {
    try {
      const { data, error } = await authClient.token();

      if (data?.token) {
        headers.set("Authorization", `Bearer ${data.token}`);
      } else if (authMode === "required") {
        throw new Error(
          error?.message ||
            "Authentication token is missing. Please log in again.",
        );
      }
    } catch (error) {
      if (authMode === "required") {
        throw error instanceof Error
          ? error
          : new Error("Authentication required. Please log in again.");
      }
    }
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
    cache: options.cache ?? "no-store",
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      result?.message || `Request failed with status ${response.status}`,
    );
  }

  return result as T;
}
