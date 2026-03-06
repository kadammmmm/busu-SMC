/**
 * WxCC OAuth2 Token Manager
 *
 * Manages the Configuration API token lifecycle:
 * 1. Initial auth: redirect user to Webex OAuth2 for authorization code
 * 2. Token exchange: swap code for access_token + refresh_token
 * 3. Auto-refresh: refresh the access_token before it expires
 *
 * The token is stored in memory. On server restart, you'll need to
 * re-authorize via the /auth/login endpoint (one-time setup).
 *
 * For production, persist tokens to a database or encrypted file.
 */

const WEBEX_AUTH_URL = "https://webexapis.com/v1/authorize";
const WEBEX_TOKEN_URL = "https://webexapis.com/v1/access_token";

interface TokenData {
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // epoch ms
  orgId: string;
}

class TokenManager {
  private _token: TokenData | null = null;
  private _refreshTimer: ReturnType<typeof setTimeout> | null = null;

  private get _clientId(): string {
    return process.env.WXCC_CLIENT_ID || "";
  }
  private get _clientSecret(): string {
    return process.env.WXCC_CLIENT_SECRET || "";
  }
  private get _redirectUri(): string {
    return process.env.WXCC_REDIRECT_URI || "";
  }
  private get _orgId(): string {
    return process.env.WXCC_ORG_ID || "";
  }

  get isAuthenticated(): boolean {
    return !!this._token && Date.now() < this._token.expiresAt;
  }

  get accessToken(): string | null {
    return this._token?.accessToken || null;
  }

  get orgId(): string {
    return this._token?.orgId || this._orgId;
  }

  /**
   * Build the Webex OAuth2 authorization URL.
   * Redirect the admin here for initial setup.
   */
  getAuthUrl(state?: string): string {
    const params = new URLSearchParams({
      response_type: "code",
      client_id: this._clientId,
      redirect_uri: this._redirectUri,
      scope: "cjp:config cjp:config_read cjp:config_write",
      state: state || "smc-setup",
    });
    return `${WEBEX_AUTH_URL}?${params.toString()}`;
  }

  /**
   * Exchange the authorization code for tokens.
   * Called from the OAuth2 callback route.
   */
  async exchangeCode(code: string): Promise<void> {
    console.info("[TokenManager] Exchanging authorization code for tokens...");

    const body = new URLSearchParams({
      grant_type: "authorization_code",
      client_id: this._clientId,
      client_secret: this._clientSecret,
      code,
      redirect_uri: this._redirectUri,
    });

    const resp = await fetch(WEBEX_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });

    if (!resp.ok) {
      const err = await resp.text();
      throw new Error(`Token exchange failed (${resp.status}): ${err}`);
    }

    const data = await resp.json();
    this._setToken(data);
    console.info("[TokenManager] Token exchange successful. Access token obtained.");
  }

  /**
   * Refresh the access token using the refresh token.
   */
  async refresh(): Promise<void> {
    if (!this._token?.refreshToken) {
      throw new Error("No refresh token available. Re-authorize via /auth/login.");
    }

    console.info("[TokenManager] Refreshing access token...");

    const body = new URLSearchParams({
      grant_type: "refresh_token",
      client_id: this._clientId,
      client_secret: this._clientSecret,
      refresh_token: this._token.refreshToken,
    });

    const resp = await fetch(WEBEX_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });

    if (!resp.ok) {
      const err = await resp.text();
      console.error(`[TokenManager] Refresh failed (${resp.status}): ${err}`);
      this._token = null;
      throw new Error(`Token refresh failed: ${err}`);
    }

    const data = await resp.json();
    this._setToken(data);
    console.info("[TokenManager] Token refreshed successfully.");
  }

  /**
   * Store token data and schedule auto-refresh.
   */
  private _setToken(data: any) {
    this._token = {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: Date.now() + data.expires_in * 1000,
      orgId: this._orgId,
    };

    // Schedule refresh 10 minutes before expiry
    if (this._refreshTimer) clearTimeout(this._refreshTimer);
    const refreshIn = Math.max((data.expires_in - 600) * 1000, 60000); // at least 1 min
    this._refreshTimer = setTimeout(() => {
      this.refresh().catch((err) =>
        console.error("[TokenManager] Auto-refresh failed:", err.message)
      );
    }, refreshIn);

    console.info(
      `[TokenManager] Token stored. Expires in ${Math.round(data.expires_in / 3600)}h. ` +
      `Auto-refresh scheduled in ${Math.round(refreshIn / 60000)}min.`
    );
  }

  /**
   * Make an authenticated request to the WxCC Configuration API.
   */
  async apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
    if (!this.isAuthenticated) {
      // Try to refresh
      if (this._token?.refreshToken) {
        await this.refresh();
      } else {
        throw new Error("Not authenticated. Visit /auth/login to authorize.");
      }
    }

    const baseUrl = process.env.WXCC_API_BASE_URL || "https://api.wxcc-us1.cisco.com";
    const url = `${baseUrl}${path}`;

    console.info(`[TokenManager] API request: ${options.method || "GET"} ${url}`);

    const resp = await fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${this._token!.accessToken}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(options.headers as Record<string, string> || {}),
      },
    });

    // If 401, try refresh and retry once
    if (resp.status === 401 && this._token?.refreshToken) {
      console.warn("[TokenManager] Got 401, attempting token refresh...");
      await this.refresh();
      return fetch(url, {
        ...options,
        headers: {
          Authorization: `Bearer ${this._token!.accessToken}`,
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(options.headers as Record<string, string> || {}),
        },
      });
    }

    return resp;
  }

  destroy() {
    if (this._refreshTimer) {
      clearTimeout(this._refreshTimer);
      this._refreshTimer = null;
    }
  }
}

export const tokenManager = new TokenManager();
