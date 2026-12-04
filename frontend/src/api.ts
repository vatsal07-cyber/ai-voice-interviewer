
const BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");

const REQUEST_TIMEOUT_MS = 90000;

function token() {
  return localStorage.getItem("token") || "";
}

async function req(path: string, opts: RequestInit = {}) {
  const controller = new AbortController();

  const timeout = setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS
  );

  try {
    const headers = new Headers(opts.headers);

    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    const accessToken = token();

    if (accessToken && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${accessToken}`);
    }

    const res = await fetch(BASE + path, {
      ...opts,
      headers,
      signal: controller.signal,
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      const detail = body.detail;

      let message: string;

      if (res.status === 429) {
        message = "Too many requests. Please try again shortly.";
      } else if (res.status >= 500) {
        message =
          "The server is temporarily unavailable. Please try again later.";
      } else if (Array.isArray(detail)) {
        message = detail
          .map((item: any) => item.msg || JSON.stringify(item))
          .join("; ");
      } else if (typeof detail === "string") {
        message = detail;
      } else if (res.status === 401) {
        message =
          "Authentication failed. Please check your credentials or sign in again.";
      } else if (res.status === 403) {
        message =
          "You do not have permission to perform this action.";
      } else if (res.status === 404) {
        message = "The requested resource could not be found.";
      } else {
        message = res.statusText || "The request failed.";
      }

      throw new Error(message);
    }

    if (res.status === 204) {
      return null;
    }

    return await res.json();
  } catch (error: unknown) {
    if (controller.signal.aborted) {
      throw new Error(
        "The server took too long to respond. Please check your connection and try again."
      );
    }

    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to the server. Please check your internet connection or try again later."
      );
    }

    if (error instanceof SyntaxError) {
      throw new Error(
        "The server returned an unexpected response. Please try again later."
      );
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

/** Derive the WebSocket URL from the API configuration. */
export function wsBase(): string {
  if (BASE.startsWith("http")) {
    const url = new URL(BASE);
    const protocol = url.protocol === "https:" ? "wss:" : "ws:";

    return `${protocol}//${url.host}${url.pathname}`;
  }

  const protocol =
    window.location.protocol === "https:" ? "wss:" : "ws:";

  return `${protocol}//${window.location.host}${BASE}`;
}

export const api = {
  /** Register a new user */
  signup: (email: string, password: string, name?: string) =>
    req("/auth/signup", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
        name: name || "",
      }),
    }),

  /** Sign in with email and password */
  login: (email: string, password: string) =>
    req("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  createInterview: (b: any) =>
    req("/interviews", {
      method: "POST",
      body: JSON.stringify(b),
    }),

  complete: (id: string) =>
    req(`/interviews/${id}/complete`, {
      method: "POST",
    }),

  list: () => req("/interviews"),

  report: (id: string) =>
    req(`/interviews/${id}/report`),

  remove: (id: string) =>
    req(`/interviews/${id}`, {
      method: "DELETE",
    }),
};
