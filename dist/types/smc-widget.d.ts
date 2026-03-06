/**
 * b+s SMC Widget - Service Management Console
 * WxCC Desktop Web Component (LitElement)
 *
 * Entry point: registers <bs-smc-widget> custom element.
 *
 * Authentication:
 *   When embedded in WxCC Desktop, the widget calls
 *   window.Desktop.actions.getToken() via the Desktop SDK
 *   to get the supervisor's access token. No OAuth2 flow,
 *   no Client ID/Secret, no login screen.
 *
 *   When running standalone (outside the desktop), it falls
 *   back to demo mode with mock data.
 *
 * Build:
 *   Rollup bundles this as IIFE format.
 *   The @wxcc-desktop/sdk is marked external (not bundled).
 *   At runtime, window.Desktop is provided by the parent desktop frame.
 *
 * Desktop Layout JSON:
 *   {
 *     "comp": "bs-smc-widget",
 *     "script": "https://your-render-url.onrender.com/smc-widget.js"
 *   }
 */
import { LitElement } from "lit";
export { authService } from "./auth-service.js";
export { wxccApi } from "./wxcc-api.js";
/**
 * <bs-smc-widget>
 *
 * Main Service Management Console widget.
 * Self-contained LitElement web component for the WxCC Supervisor Desktop.
 */
export declare class SmcWidget extends LitElement {
    static styles: import("lit").CSSResult;
    /**
     * These properties are passed from the desktop layout JSON via $STORE bindings.
     *
     * Layout JSON "properties" block:
     *   "properties": {
     *     "accessToken": "$STORE.auth.accessToken",
     *     "orgId": "$STORE.agent.orgId",
     *     "dataCenter": "$STORE.app.datacenter"
     *   }
     *
     * The desktop resolves $STORE references at runtime and passes the actual
     * values as properties on the custom element. This is the standard pattern
     * used by all WxCC widgets (analyzer-widget, cherry-picker, agent-summary, etc.)
     * and avoids the need to import the Desktop SDK directly.
     */
    accessToken: string;
    orgId: string;
    dataCenter: string;
    private _view;
    private _auth;
    private _queues;
    private _variables;
    private _toasts;
    private _confirmModal;
    private _varFilter;
    private _editingVarId;
    private _editValue;
    private _setupTab;
    private _bulkQueueName;
    private _bulkSelections;
    private _showBulkPreview;
    private _singleName;
    private _singleType;
    private _singleDefault;
    private _singleDesc;
    private _singlePrefix;
    private _singleReportable;
    private _toastId;
    private _unsubAuth?;
    connectedCallback(): Promise<void>;
    disconnectedCallback(): void;
    private _loadLiveData;
    private _toast;
    private _updateVariable;
    private _createVariables;
    render(): import("lit-html").TemplateResult<1>;
    private _navItem;
    private _renderCockpit;
    private _renderVariables;
    private _renderVarRow;
    private _handleToggle;
    private _renderEmergency;
    private _renderSetup;
    private _renderSettings;
}
declare global {
    interface HTMLElementTagNameMap {
        "bs-smc-widget": SmcWidget;
    }
}
