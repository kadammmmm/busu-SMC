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
declare global {
    interface Window {
        Desktop?: {
            config: {
                init(opts: {
                    widgetName: string;
                    widgetProvider: string;
                }): void;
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
declare class AuthService {
    private _state;
    private _listeners;
    private _refreshInterval;
    get state(): AuthState;
    get baseUrl(): string;
    subscribe(listener: (state: AuthState) => void): () => void;
    private _notify;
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
    init(config?: {
        token?: string;
        orgId?: string;
        dataCenter?: string;
    }): Promise<void>;
    /**
     * Poll for window.Desktop to become available.
     * The desktop may still be initializing when our widget mounts.
     */
    private _waitForDesktop;
    /**
     * Re-fetch the token from Desktop SDK every 10 minutes.
     * The desktop manages the OAuth refresh cycle internally,
     * so we just need to pick up the latest token.
     */
    private _startTokenRefresh;
    /**
     * Make an authenticated API call to the WxCC Configuration API.
     */
    apiFetch<T>(path: string, options?: RequestInit): Promise<T>;
    destroy(): void;
}
export declare const authService: AuthService;
export {};
