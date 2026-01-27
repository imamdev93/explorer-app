import { useToast } from "../composables/useToast";

const { showToast } = useToast();

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

interface RequestOptions extends RequestInit {
  skipErrorHandling?: boolean;
}

async function request<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  try {
    const response = await fetch(url, { ...options, headers });

    // Handle non-2xx responses
    if (!response.ok) {
      let errorMessage = "An unexpected error occurred.";
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorMessage;
      } catch {
        // Cannot parse JSON, use status text
      }

      switch (response.status) {
        case 400:
          errorMessage = errorMessage || "Bad Request";
          break;
        case 401:
          errorMessage = errorMessage || "Unauthorized";
          break;
        case 403:
          errorMessage = errorMessage || "Access Denied";
          break;
        case 404:
          errorMessage = errorMessage || "Resource Not Found";
          break;
        case 500:
          errorMessage = "Internal Server Error";
          break;
      }

      if (!options.skipErrorHandling) {
        showToast(errorMessage, "error");
      }

      throw new Error(errorMessage);
    }

    // Success response
    // For 204 No Content
    if (response.status === 204) {
      return {} as T;
    }

    return await response.json();
  } catch (error: any) {
    if (!options.skipErrorHandling) {
      // Network errors or other fetch issues
      // If it was already handled above (response !ok), we might show it twice if we don't check
      // but here we just catch network errors mainly
      if (error.name === "TypeError" && error.message === "Failed to fetch") {
        showToast("Network Error: Unable to connect to server.", "error");
      } else if (!error.message) {
        showToast("An unexpected error occurred.", "error");
      }
    }
    throw error;
  }
}

export const api = {
  get: <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: "GET" }),
  post: <T>(endpoint: string, body: any, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(body),
    }),
  put: <T>(endpoint: string, body: any, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(body),
    }),
  delete: <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: "DELETE" }),
};
