/**
 * WxCC API Service - Backend Proxy Client
 *
 * Instead of calling the WxCC Configuration API directly (which requires
 * a cjp:config scoped OAuth2 token), the widget calls the SMC backend
 * which holds the proper credentials and proxies the requests.
 *
 * The backend URL is derived from the widget's script URL.
 * If the widget is loaded from https://busu-smc.onrender.com/smc-widget.js,
 * the backend API is at https://busu-smc.onrender.com/api/...
 */

export interface GlobalVariable {
  id: string;
  name: string;
  description?: string;
  variableType: "BOOLEAN" | "STRING" | "INTEGER" | "DECIMAL";
  defaultValue: string;
  reportable: boolean;
  active: boolean;
}

export interface WxCCQueue {
  id: string;
  name: string;
  description?: string;
  channelType: string;
}

export interface BusinessHours {
  id: string;
  name: string;
  description?: string;
  timezone: string;
}

/**
 * Detect the backend URL from the script that loaded this widget.
 * The widget JS and the backend API are served from the same origin.
 */
function getBackendUrl(): string {
  // Check for an explicit override (useful for local dev)
  if ((window as any).__SMC_BACKEND_URL__) {
    return (window as any).__SMC_BACKEND_URL__;
  }

  // Find our own script tag to determine the origin
  const scripts = document.querySelectorAll('script[src*="smc-widget"]');
  for (const s of scripts) {
    const src = s.getAttribute("src");
    if (src) {
      try {
        const url = new URL(src, window.location.origin);
        return url.origin;
      } catch {
        // ignore
      }
    }
  }

  // Fallback: same origin
  return window.location.origin;
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const baseUrl = getBackendUrl();
  const url = `${baseUrl}/api${path}`;

  console.info(`[SMC API] ${options.method || "GET"} ${url}`);

  const resp = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string> || {}),
    },
  });

  if (!resp.ok) {
    const body = await resp.text();
    console.error(`[SMC API] Error ${resp.status}:`, body);
    throw new Error(`API error ${resp.status}: ${body}`);
  }

  return resp.json();
}

export const wxccApi = {
  // --- Global Variables ---

  async listGlobalVariables(): Promise<GlobalVariable[]> {
    return apiFetch<GlobalVariable[]>("/global-variables");
  },

  async getGlobalVariable(id: string): Promise<GlobalVariable> {
    return apiFetch<GlobalVariable>(`/global-variables/${id}`);
  },

  async createGlobalVariable(variable: {
    name: string;
    variableType: string;
    defaultValue: string;
    description?: string;
    reportable?: boolean;
  }): Promise<GlobalVariable> {
    return apiFetch<GlobalVariable>("/global-variables", {
      method: "POST",
      body: JSON.stringify(variable),
    });
  },

  async updateGlobalVariable(id: string, value: string): Promise<GlobalVariable> {
    return apiFetch<GlobalVariable>(`/global-variables/${id}`, {
      method: "PUT",
      body: JSON.stringify({ defaultValue: value }),
    });
  },

  // --- Queues ---

  async listQueues(): Promise<WxCCQueue[]> {
    return apiFetch<WxCCQueue[]>("/queues");
  },

  // --- Business Hours ---

  async listBusinessHours(): Promise<BusinessHours[]> {
    return apiFetch<BusinessHours[]>("/business-hours");
  },

  // --- Backend Status ---

  async getStatus(): Promise<{ authenticated: boolean; orgId: string }> {
    return apiFetch<{ authenticated: boolean; orgId: string }>("/status");
  },
};
