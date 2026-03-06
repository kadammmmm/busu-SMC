/**
 * SMC Auth Service
 *
 * When running inside the WxCC Desktop, we grab the token from the Desktop SDK
 * via window.Desktop (exposed globally by the parent frame).
 *
 * When running standalone (dev/demo), we fall back to mock mode.
 *
 * IMPORTANT: The Desktop SDK is NOT bundled. Rollup marks it as external.
 * At runtime inside the desktop, window.Desktop is available globally.
 */

// Type shim for the Desktop SDK global
declare global {
  interface Window {
    Desktop?: {
      config: {
        init(opts: { widgetName: string; widgetProvider: string }): void;
      };
      actions: {
        getToken(): Promise<string>;
        getTaskMap(): Promise<any>;
        getMediaTypeQueue(type: string): Promise<any>;
        getIdleCodes(): Promise<any>;
        getWrapUpCodes(): Promise<any>;
      };
      agentStateInfo: {
        stateChange(opts: any): Promise<any>;
        addEventListener(event: string, cb: (data: any) => void): void;
        removeEventListener(event: string, cb: (data: any) => void): void;
      };
    };
  }
}

export interface AuthState {
  isAuthenticated: boolean;
  isDesktopEmbedded: boolean;
  token: string | null;
  orgId: string | null;
  dataCenter: string;
  error: string | null;
}

class AuthService {
  private _state: AuthState = {
    isAuthenticated: false,
    isDesktopEmbedded: false,
    token: null,
    orgId: null,
    dataCenter: "us1",
    error: null,
  };

  private _listeners: Array<(state: AuthState) => void> = [];
  private _refreshInterval: ReturnType<typeof setInterval> | null = null;

  get state(): AuthState {
    return { ...this._state };
  }

  get baseUrl(): string {
    // $STORE.app.datacenter returns values like "produs1", "prodeu1", "prodeu2", "prodanz1"
    // We need to map these to the API base URLs
    const dc = (this._state.dataCenter || "").toLowerCase();
    const urls: Record<string, string> = {
      // Standard short names
      us1: "https://api.wxcc-us1.cisco.com",
      eu1: "https://api.wxcc-eu1.cisco.com",
      eu2: "https://api.wxcc-eu2.cisco.com",
      anz1: "https://api.wxcc-anz1.cisco.com",
      // $STORE.app.datacenter values (as returned by the desktop)
      produs1: "https://api.wxcc-us1.cisco.com",
      prodeu1: "https://api.wxcc-eu1.cisco.com",
      prodeu2: "https://api.wxcc-eu2.cisco.com",
      prodanz1: "https://api.wxcc-anz1.cisco.com",
    };
    const resolved = urls[dc] || urls.us1;
    console.info(`[SMC Auth] Data center "${dc}" resolved to ${resolved}`);
    return resolved;
  }

  subscribe(listener: (state: AuthState) => void): () => void {
    this._listeners.push(listener);
    return () => {
      this._listeners = this._listeners.filter((l) => l !== listener);
    };
  }

  private _notify() {
    const snapshot = this.state;
    this._listeners.forEach((l) => l(snapshot));
  }

  /**
   * Initialize auth. Call this from connectedCallback.
   *
   * Auth strategy (in priority order):
   *   1. $STORE token injection: The desktop layout passes the token as a
   *      property via "$STORE.auth.accessToken". This is the standard WxCC
   *      pattern and works reliably in IIFE bundles. No SDK import needed.
   *   2. Desktop SDK: If no token was injected, try window.Desktop.actions.getToken().
   *      This requires the SDK to be available in the global scope.
   *   3. Demo mode: If neither works, fall back to mock data.
   */
  async init(config?: { token?: string; orgId?: string; dataCenter?: string }): Promise<void> {
    if (config?.orgId) this._state.orgId = config.orgId;
    if (config?.dataCenter) this._state.dataCenter = config.dataCenter;

    console.info("[SMC Auth] Initializing...");

    // ---- Strategy 1: $STORE token injection (preferred) ----
    if (config?.token) {
      console.info("[SMC Auth] Token received via $STORE property injection");
      console.info("[SMC Auth] Token:", `${config.token.substring(0, 20)}... (${config.token.length} chars)`);
      console.info("[SMC Auth] orgId:", this._state.orgId || "(not set)");

      this._state.isAuthenticated = true;
      this._state.isDesktopEmbedded = true;
      this._state.token = config.token;
      this._state.error = null;

      // The desktop manages token refresh internally. The $STORE binding
      // is evaluated once at render time, so the token won't auto-update.
      // We still try to use Desktop SDK for refresh if available.
      this._startTokenRefresh();

      console.info("[SMC Auth] Authenticated via $STORE injection. Live mode active.");
      this._notify();
      return;
    }

    // ---- Strategy 2: Desktop SDK (fallback) ----
    console.info("[SMC Auth] No $STORE token, checking for Desktop SDK...");

    const desktop = await this._waitForDesktop(3000);

    if (desktop) {
      try {
        desktop.config.init({
          widgetName: "bs-smc-widget",
          widgetProvider: "bucher-suter",
        });

        const token = await desktop.actions.getToken();
        console.info("[SMC Auth] Desktop SDK token:", token ? `${token.substring(0, 20)}... (${token.length} chars)` : "EMPTY");

        if (token) {
          this._state.isAuthenticated = true;
          this._state.isDesktopEmbedded = true;
          this._state.token = token;
          this._state.error = null;
          this._startTokenRefresh();
          console.info("[SMC Auth] Authenticated via Desktop SDK. Live mode active.");
          this._notify();
          return;
        }
      } catch (err: any) {
        console.warn("[SMC Auth] Desktop SDK failed:", err.message || err);
      }
    }

    // ---- Strategy 3: Demo mode ----
    this._state.isDesktopEmbedded = false;
    this._state.isAuthenticated = false;
    this._state.error = null;
    console.info("[SMC Auth] No token available. Running in demo mode.");
    console.info("[SMC Auth] To fix: add to layout JSON:");
    console.info('[SMC Auth]   "properties": { "accessToken": "$STORE.auth.accessToken", "orgId": "$STORE.agent.orgId", "dataCenter": "$STORE.app.datacenter" }');

    this._notify();
  }

  /**
   * Poll for window.Desktop to become available.
   * The desktop may still be initializing when our widget mounts.
   */
  private _waitForDesktop(timeoutMs: number): Promise<Window["Desktop"] | null> {
    return new Promise((resolve) => {
      // Check immediately
      if (window.Desktop) {
        console.info("[SMC Auth] Desktop SDK found immediately");
        resolve(window.Desktop);
        return;
      }

      const startTime = Date.now();
      const interval = setInterval(() => {
        if (window.Desktop) {
          clearInterval(interval);
          const elapsed = Date.now() - startTime;
          console.info(`[SMC Auth] Desktop SDK found after ${elapsed}ms`);
          resolve(window.Desktop);
        } else if (Date.now() - startTime >= timeoutMs) {
          clearInterval(interval);
          console.warn(`[SMC Auth] Desktop SDK not found after ${timeoutMs}ms`);
          resolve(null);
        }
      }, 200); // Check every 200ms
    });
  }

  /**
   * Re-fetch the token from Desktop SDK every 10 minutes.
   * The desktop manages the OAuth refresh cycle internally,
   * so we just need to pick up the latest token.
   */
  private _startTokenRefresh() {
    if (this._refreshInterval) clearInterval(this._refreshInterval);

    this._refreshInterval = setInterval(async () => {
      if (!window.Desktop) return;

      try {
        const token = await window.Desktop.actions.getToken();
        if (token && token !== this._state.token) {
          this._state.token = token;
          this._notify();
        }
      } catch (err) {
        console.warn("[SMC Auth] Token refresh failed:", err);
      }
    }, 10 * 60 * 1000); // 10 minutes
  }

  /**
   * Make an authenticated API call to the WxCC Configuration API.
   */
  async apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
    if (!this._state.token) {
      throw new Error("Not authenticated - no token available");
    }

    const url = `${this.baseUrl}${path}`;
    const resp = await fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${this._state.token}`,
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    if (resp.status === 401) {
      // Token expired, try to re-fetch from desktop
      if (window.Desktop) {
        const newToken = await window.Desktop.actions.getToken();
        if (newToken) {
          this._state.token = newToken;
          this._notify();
          // Retry the request with the new token
          const retry = await fetch(url, {
            ...options,
            headers: {
              Authorization: `Bearer ${newToken}`,
              "Content-Type": "application/json",
              ...(options.headers || {}),
            },
          });
          if (!retry.ok) throw new Error(`API error ${retry.status}`);
          return retry.json();
        }
      }
      throw new Error("Authentication failed - token expired");
    }

    if (!resp.ok) {
      const body = await resp.text();
      throw new Error(`WxCC API error ${resp.status}: ${body}`);
    }

    return resp.json();
  }

  destroy() {
    if (this._refreshInterval) {
      clearInterval(this._refreshInterval);
      this._refreshInterval = null;
    }
    this._listeners = [];
  }
}

// Singleton
export const authService = new AuthService();
