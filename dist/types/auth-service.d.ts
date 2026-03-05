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
     * 1. Check if window.Desktop exists (we're inside the WxCC desktop)
     * 2. If yes, init the SDK and grab the token
     * 3. If no, fall back to demo mode
     */
    init(config?: {
        orgId?: string;
        dataCenter?: string;
    }): Promise<void>;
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
