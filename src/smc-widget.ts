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

import { LitElement, html, nothing } from "lit";
import { customElement, state, property } from "lit/decorators.js";
import { smcStyles } from "./smc-styles.js";
import { authService, type AuthState } from "./auth-service.js";
import { wxccApi, type GlobalVariable } from "./wxcc-api.js";

// Re-export for consumers
export { authService } from "./auth-service.js";
export { wxccApi } from "./wxcc-api.js";

// ============================================================
// MOCK DATA (used in demo mode when Desktop SDK is not present)
// ============================================================
const MOCK_QUEUES = [
  { id: "q1", name: "Sales_Inbound", channelType: "TELEPHONY", stats: { contactsInQueue: 4, agentsLoggedIn: 12, agentsAvailable: 7, agentsOnCall: 5, avgWaitTime: 45, serviceLevelPct: 87, contactsHandled: 142, contactsAbandoned: 8 } },
  { id: "q2", name: "Support_Tier1", channelType: "TELEPHONY", stats: { contactsInQueue: 11, agentsLoggedIn: 8, agentsAvailable: 2, agentsOnCall: 6, avgWaitTime: 128, serviceLevelPct: 62, contactsHandled: 89, contactsAbandoned: 14 } },
  { id: "q3", name: "Support_Tier2", channelType: "TELEPHONY", stats: { contactsInQueue: 2, agentsLoggedIn: 5, agentsAvailable: 3, agentsOnCall: 2, avgWaitTime: 22, serviceLevelPct: 94, contactsHandled: 34, contactsAbandoned: 1 } },
  { id: "q4", name: "Billing_General", channelType: "TELEPHONY", stats: { contactsInQueue: 7, agentsLoggedIn: 6, agentsAvailable: 1, agentsOnCall: 5, avgWaitTime: 95, serviceLevelPct: 71, contactsHandled: 67, contactsAbandoned: 9 } },
  { id: "q5", name: "Chat_Support", channelType: "CHAT", stats: { contactsInQueue: 3, agentsLoggedIn: 4, agentsAvailable: 2, agentsOnCall: 2, avgWaitTime: 15, serviceLevelPct: 96, contactsHandled: 55, contactsAbandoned: 2 } },
  { id: "q6", name: "Email_Inquiries", channelType: "EMAIL", stats: { contactsInQueue: 18, agentsLoggedIn: 3, agentsAvailable: 1, agentsOnCall: 2, avgWaitTime: 0, serviceLevelPct: 82, contactsHandled: 28, contactsAbandoned: 0 } },
];

const MOCK_VARIABLES: any[] = [
  { id: "gv1", name: "DR_Sales_Enabled", variableType: "BOOLEAN", defaultValue: "false", description: "Enable DR failover for Sales queue", active: true, reportable: true },
  { id: "gv2", name: "DR_Sales_Target", variableType: "STRING", defaultValue: "+18005551234", description: "DR failover target for Sales", active: true, reportable: false },
  { id: "gv3", name: "DR_Support_Enabled", variableType: "BOOLEAN", defaultValue: "false", description: "Enable DR failover for Support queues", active: true, reportable: true },
  { id: "gv4", name: "FEAT_Sales_Callback", variableType: "BOOLEAN", defaultValue: "true", description: "Enable callback option in Sales queue", active: true, reportable: true },
  { id: "gv5", name: "FEAT_Sales_Survey", variableType: "BOOLEAN", defaultValue: "true", description: "Enable post-call survey for Sales", active: true, reportable: true },
  { id: "gv6", name: "FEAT_Support_Callback", variableType: "BOOLEAN", defaultValue: "false", description: "Enable callback option in Support", active: true, reportable: true },
  { id: "gv7", name: "FEAT_Support_VirtualAgent", variableType: "BOOLEAN", defaultValue: "true", description: "Enable virtual agent for Support", active: true, reportable: true },
  { id: "gv8", name: "MSG_Sales_Emergency", variableType: "STRING", defaultValue: "We are currently experiencing high call volumes.", description: "Emergency message for Sales", active: true, reportable: false },
  { id: "gv9", name: "MSG_Support_Emergency", variableType: "STRING", defaultValue: "", description: "Emergency message for Support", active: true, reportable: false },
  { id: "gv10", name: "MSG_Billing_Closure", variableType: "STRING", defaultValue: "Billing is currently closed. Mon-Fri 8am-5pm ET.", description: "Closure message for Billing", active: true, reportable: false },
  { id: "gv11", name: "ROUTE_Support_Overflow", variableType: "STRING", defaultValue: "Support_Tier2", description: "Overflow target for Support Tier1", active: true, reportable: false },
  { id: "gv12", name: "ROUTE_Billing_Overflow", variableType: "STRING", defaultValue: "+18005559999", description: "Overflow target for Billing", active: true, reportable: false },
];

// Bulk create templates
const BULK_TEMPLATES = [
  { suffix: "Enabled", prefix: "DR_", variableType: "BOOLEAN", defaultValue: "false", descTpl: "Enable DR failover for {q}", reportable: true },
  { suffix: "Target", prefix: "DR_", variableType: "STRING", defaultValue: "", descTpl: "DR failover target for {q}", reportable: false },
  { suffix: "Emergency", prefix: "MSG_", variableType: "STRING", defaultValue: "", descTpl: "Emergency message for {q}", reportable: false },
  { suffix: "Closure", prefix: "MSG_", variableType: "STRING", defaultValue: "", descTpl: "Closure message for {q}", reportable: false },
  { suffix: "Callback", prefix: "FEAT_", variableType: "BOOLEAN", defaultValue: "false", descTpl: "Enable callback for {q}", reportable: true },
  { suffix: "Survey", prefix: "FEAT_", variableType: "BOOLEAN", defaultValue: "false", descTpl: "Enable survey for {q}", reportable: true },
  { suffix: "VirtualAgent", prefix: "FEAT_", variableType: "BOOLEAN", defaultValue: "false", descTpl: "Enable virtual agent for {q}", reportable: true },
  { suffix: "Overflow", prefix: "ROUTE_", variableType: "STRING", defaultValue: "", descTpl: "Overflow target for {q}", reportable: false },
];

// Utility
function parseVar(gv: any) {
  const pf: Record<string, string> = { DR_: "DR", FEAT_: "FEATURE", MSG_: "MSG", ROUTE_: "ROUTING" };
  for (const [p, c] of Object.entries(pf)) {
    if (gv.name.startsWith(p)) {
      const r = gv.name.slice(p.length).split("_");
      return { ...gv, category: c, queueHint: r[0], displayName: r[0] + " - " + r.slice(1).join(" ") };
    }
  }
  return { ...gv, category: "CUSTOM", displayName: gv.name, queueHint: "Global" };
}

function fmtSec(s: number) {
  if (s < 60) return s + "s";
  const m = Math.floor(s / 60);
  return m + "m";
}

function slColor(p: number) {
  return p >= 85 ? "#10b981" : p >= 70 ? "#f59e0b" : "#ef4444";
}

let _nid = 100;
function genId() { return "gv_" + (++_nid); }

/**
 * <bs-smc-widget>
 *
 * Main Service Management Console widget.
 * Self-contained LitElement web component for the WxCC Supervisor Desktop.
 */
@customElement("bs-smc-widget")
export class SmcWidget extends LitElement {
  static override styles = smcStyles;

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
  @property({ type: String }) accessToken = "";
  @property({ type: String }) orgId = "";
  @property({ type: String }) dataCenter = "us1";

  @state() private _view = "cockpit";
  @state() private _auth: AuthState = authService.state;
  @state() private _queues: any[] = MOCK_QUEUES;
  @state() private _variables: any[] = MOCK_VARIABLES;
  @state() private _toasts: Array<{ id: number; type: string; message: string }> = [];
  @state() private _confirmModal: any = null;
  @state() private _varFilter = "ALL";
  @state() private _editingVarId: string | null = null;
  @state() private _editValue = "";
  @state() private _setupTab = "bulk";
  @state() private _bulkQueueName = "";
  @state() private _bulkSelections: Record<string, boolean> = BULK_TEMPLATES.reduce((a, t) => ({ ...a, [t.prefix + t.suffix]: true }), {} as Record<string, boolean>);
  @state() private _showBulkPreview = false;
  @state() private _singleName = "";
  @state() private _singleType = "BOOLEAN";
  @state() private _singleDefault = "false";
  @state() private _singleDesc = "";
  @state() private _singlePrefix = "";
  @state() private _singleReportable = true;

  private _toastId = 0;
  private _unsubAuth?: () => void;

  override async connectedCallback() {
    super.connectedCallback();

    console.info("[SMC Widget] connectedCallback fired");
    console.info("[SMC Widget] accessToken:", this.accessToken ? `${this.accessToken.substring(0, 20)}... (${this.accessToken.length} chars)` : "(not set)");
    console.info("[SMC Widget] orgId:", this.orgId || "(not set)");
    console.info("[SMC Widget] dataCenter:", this.dataCenter || "(not set)");

    // Subscribe to auth state changes
    this._unsubAuth = authService.subscribe((state) => {
      this._auth = state;
    });

    // Initialize auth.
    // Primary path: $STORE token injection from layout properties (works in IIFE).
    // Fallback: Desktop SDK detection (works if SDK is available in scope).
    await authService.init({
      token: this.accessToken || undefined,
      orgId: this.orgId || undefined,
      dataCenter: this.dataCenter || undefined,
    });

    // If authenticated, load live data
    if (this._auth.isAuthenticated) {
      if (this._auth.orgId) {
        await this._loadLiveData();
      } else {
        console.warn("[SMC Widget] Authenticated but no orgId. Check layout properties.");
        this._toast("warning", "Connected but missing Org ID in layout properties.");
      }
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubAuth?.();
    authService.destroy();
  }

  private async _loadLiveData() {
    try {
      const orgId = this._auth.orgId!;
      const [variables, queues] = await Promise.all([
        wxccApi.listGlobalVariables(orgId),
        wxccApi.listQueues(orgId),
      ]);
      this._variables = variables;
      this._queues = queues;
      this._toast("success", "Connected to WxCC - live data loaded");
    } catch (err: any) {
      this._toast("error", `Failed to load data: ${err.message}`);
    }
  }

  private _toast(type: string, message: string) {
    const id = ++this._toastId;
    this._toasts = [...this._toasts, { id, type, message }];
    setTimeout(() => {
      this._toasts = this._toasts.filter((t) => t.id !== id);
    }, 3000);
  }

  private async _updateVariable(id: string, newValue: string) {
    // Update local state immediately
    this._variables = this._variables.map((v) =>
      v.id === id ? { ...v, defaultValue: newValue } : v
    );

    // If live, also push to API
    if (this._auth.isAuthenticated && this._auth.orgId) {
      try {
        await wxccApi.updateGlobalVariable(this._auth.orgId, id, newValue);
      } catch (err: any) {
        this._toast("error", `API update failed: ${err.message}`);
      }
    }
  }

  private async _createVariables(newVars: any[]) {
    // Add to local state
    this._variables = [...this._variables, ...newVars];

    // If live, push each to the API
    if (this._auth.isAuthenticated && this._auth.orgId) {
      for (const v of newVars) {
        try {
          await wxccApi.createGlobalVariable(this._auth.orgId, {
            name: v.name,
            variableType: v.variableType,
            defaultValue: v.defaultValue,
            description: v.description,
            reportable: v.reportable,
          });
        } catch (err: any) {
          this._toast("error", `Failed to create ${v.name}: ${err.message}`);
        }
      }
    }
  }

  // ============================================================
  // RENDER
  // ============================================================
  override render() {
    const drCt = this._variables.filter(
      (v) => v.name.startsWith("DR_") && v.name.endsWith("_Enabled") && v.defaultValue === "true"
    ).length;

    const viewTitles: Record<string, string> = {
      cockpit: "Cockpit",
      variables: "Global Variables",
      hours: "Business Hours",
      emergency: "Emergency & DR Failover",
      setup: "Setup Mode",
      settings: "Settings",
    };

    return html`
      <div class="app">
        <!-- Toasts -->
        <div class="tc">
          ${this._toasts.map(
            (t) => html`
              <div class="tt ${t.type === 'success' ? 's' : t.type === 'error' ? 'e' : 'w'}">
                ${t.message}
              </div>
            `
          )}
        </div>

        <!-- Confirm Modal -->
        ${this._confirmModal
          ? html`
              <div class="mo" @click=${() => (this._confirmModal = null)}>
                <div class="md" @click=${(e: Event) => e.stopPropagation()}>
                  <h3>${this._confirmModal.title}</h3>
                  <p>${this._confirmModal.message}</p>
                  <div class="ma">
                    <button class="btn bg" @click=${() => (this._confirmModal = null)}>Cancel</button>
                    <button
                      class="btn ${this._confirmModal.danger ? 'bd' : 'bp'}"
                      @click=${this._confirmModal.onConfirm}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            `
          : nothing}

        <!-- Sidebar -->
        <div class="sb">
          <div class="logo">
            <h1><span class="la">b+s</span> SMC</h1>
            <div class="ls">Service Management Console</div>
          </div>
          <div class="nav">
            <div class="nl">Operations</div>
            ${this._navItem("cockpit", "Cockpit", drCt)}
            ${this._navItem("variables", "Global Variables")}
            ${this._navItem("hours", "Business Hours")}
            ${this._navItem("emergency", "Emergency / DR", drCt > 0 ? drCt : 0)}
            <div class="nl">Administration</div>
            <div
              class="ni ${this._view === 'setup' ? 'ap' : ''}"
              @click=${() => (this._view = "setup")}
            >
              Setup Mode
              <span class="npb">admin</span>
            </div>
            <div
              class="ni ${this._view === 'settings' ? 'a' : ''}"
              @click=${() => (this._view = "settings")}
            >
              Settings
            </div>
          </div>
        </div>

        <!-- Main -->
        <div class="mn">
          <div class="conn-bar ${this._auth.isAuthenticated ? 'live' : 'demo'}">
            <span
              class="sd ${this._auth.isAuthenticated ? 'pulse' : ''}"
              style="background: ${this._auth.isAuthenticated ? 'var(--ok)' : 'var(--wn)'}"
            ></span>
            ${this._auth.isAuthenticated
              ? "Connected to WxCC via Desktop SDK"
              : "Demo Mode - embed in WxCC Desktop for live data"}
          </div>

          <div class="hd">
            <h2>${viewTitles[this._view] || ""}</h2>
            ${this._view !== "setup" && this._view !== "settings"
              ? html`
                  <button class="btn bg bs" @click=${() => this._toast("success", "Data refreshed")}>
                    Refresh
                  </button>
                `
              : nothing}
          </div>

          <div class="ct">
            ${this._view === "cockpit" ? this._renderCockpit() : nothing}
            ${this._view === "variables" ? this._renderVariables() : nothing}
            ${this._view === "emergency" ? this._renderEmergency() : nothing}
            ${this._view === "setup" ? this._renderSetup() : nothing}
            ${this._view === "settings" ? this._renderSettings() : nothing}
          </div>
        </div>
      </div>
    `;
  }

  private _navItem(id: string, label: string, badge = 0) {
    return html`
      <div class="ni ${this._view === id ? 'a' : ''}" @click=${() => (this._view = id)}>
        ${label}
        ${badge > 0 ? html`<span class="nb">${badge}</span>` : nothing}
      </div>
    `;
  }

  // ============================================================
  // COCKPIT
  // ============================================================
  private _renderCockpit() {
    const q = this._queues;
    const tiq = q.reduce((s: number, x: any) => s + (x.stats?.contactsInQueue || 0), 0);
    const ta = q.reduce((s: number, x: any) => s + (x.stats?.agentsLoggedIn || 0), 0);
    const tv = q.reduce((s: number, x: any) => s + (x.stats?.agentsAvailable || 0), 0);
    const th = q.reduce((s: number, x: any) => s + (x.stats?.contactsHandled || 0), 0);
    const tab = q.reduce((s: number, x: any) => s + (x.stats?.contactsAbandoned || 0), 0);
    const asl = q.length > 0 ? Math.round(q.reduce((s: number, x: any) => s + (x.stats?.serviceLevelPct || 0), 0) / q.length) : 0;

    return html`
      <div class="cs">
        <div class="cm"><div class="cmv" style="color:${tiq > 15 ? 'var(--ng)' : tiq > 8 ? 'var(--wn)' : 'var(--t1)'}">${tiq}</div><div class="cml">In Queue</div></div>
        <div class="cm"><div class="cmv">${ta}</div><div class="cml">Agents Logged In</div></div>
        <div class="cm"><div class="cmv" style="color:var(--ok)">${tv}</div><div class="cml">Available</div></div>
        <div class="cm"><div class="cmv">${th}</div><div class="cml">Handled Today</div></div>
        <div class="cm"><div class="cmv" style="color:${tab > 10 ? 'var(--ng)' : 'var(--t1)'}">${tab}</div><div class="cml">Abandoned</div></div>
        <div class="cm"><div class="cmv" style="color:${slColor(asl)}">${asl}%</div><div class="cml">Avg Service Level</div></div>
      </div>

      <div class="st2"><span class="sd pulse" style="background:var(--ok)"></span> Queue Overview</div>
      <div class="qg">
        ${q.filter((x: any) => x.stats).map(
          (x: any) => html`
            <div class="qc">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
                <div class="qn">${x.name.replace(/_/g, " ")}</div>
                <span class="qb">${x.channelType}</span>
              </div>
              <div class="sg">
                <div class="qs"><div class="qv" style="color:${x.stats.contactsInQueue > 8 ? 'var(--ng)' : 'var(--t1)'}">${x.stats.contactsInQueue}</div><div class="ql">In Queue</div></div>
                <div class="qs"><div class="qv">${fmtSec(x.stats.avgWaitTime)}</div><div class="ql">Avg Wait</div></div>
                <div class="qs"><div class="qv" style="color:${slColor(x.stats.serviceLevelPct)}">${x.stats.serviceLevelPct}%</div><div class="ql">SL %</div></div>
              </div>
              <div class="slc"><div class="sl" style="width:${x.stats.serviceLevelPct}%;background:${slColor(x.stats.serviceLevelPct)}"></div></div>
              <div class="qa">
                <div class="qas"><div class="qad" style="background:var(--ok)"></div>${x.stats.agentsAvailable} available</div>
                <div class="qas"><div class="qad" style="background:var(--ac)"></div>${x.stats.agentsOnCall} on call</div>
                <div class="qas"><div class="qad" style="background:var(--t3)"></div>${x.stats.agentsLoggedIn} total</div>
              </div>
            </div>
          `
        )}
      </div>
    `;
  }

  // ============================================================
  // GLOBAL VARIABLES
  // ============================================================
  private _renderVariables() {
    const cats = [
      { k: "ALL", l: "All" }, { k: "DR", l: "DR Failover" }, { k: "FEATURE", l: "Features" },
      { k: "MSG", l: "Messages" }, { k: "ROUTING", l: "Routing" }, { k: "CUSTOM", l: "Custom" },
    ];
    const parsed = this._variables.map(parseVar);
    const filtered = this._varFilter === "ALL" ? parsed : parsed.filter((v: any) => v.category === this._varFilter);

    return html`
      <div class="tb">
        ${cats.map((c) => html`
          <div class="ti ${this._varFilter === c.k ? 'a' : ''}" @click=${() => (this._varFilter = c.k)}>${c.l}</div>
        `)}
      </div>
      ${filtered.map((v: any) => this._renderVarRow(v))}
    `;
  }

  private _renderVarRow(v: any) {
    const isBool = v.variableType === "BOOLEAN" || v.defaultValue === "true" || v.defaultValue === "false";
    const isOn = v.defaultValue === "true";

    return html`
      <div class="vr">
        <div class="vi">
          <div class="vn">${v.name}</div>
          <div class="vd">${v.description || v.displayName}</div>
        </div>
        ${!isBool ? html`<div class="vv" title="${v.defaultValue}">${v.defaultValue || "(empty)"}</div>` : nothing}
        ${isBool
          ? html`
              <div
                class="ts ${isOn ? 'on' : 'off'} ${v.category === 'DR' && isOn ? 'dg' : ''}"
                @click=${() => this._handleToggle(v, !isOn)}
              >
                <div class="tk"></div>
              </div>
            `
          : html`
              <button class="btn bg bs" @click=${() => {
                this._editingVarId = this._editingVarId === v.id ? null : v.id;
                this._editValue = v.defaultValue;
              }}>Edit</button>
            `}
      </div>
      ${this._editingVarId === v.id
        ? html`
            <div style="background:var(--bg3);border:1px solid var(--bd);border-radius:var(--r);padding:16px;margin-top:4px;margin-bottom:8px">
              <label class="fl">Value</label>
              <input class="inp" .value=${this._editValue} @input=${(e: any) => (this._editValue = e.target.value)} />
              <div style="display:flex;gap:8px;margin-top:10px;justify-content:flex-end">
                <button class="btn bg bs" @click=${() => (this._editingVarId = null)}>Cancel</button>
                <button class="btn bp bs" @click=${() => {
                  this._updateVariable(v.id, this._editValue);
                  this._toast("success", `Updated ${v.name}`);
                  this._editingVarId = null;
                }}>Save</button>
              </div>
            </div>
          `
        : nothing}
    `;
  }

  private _handleToggle(v: any, newVal: boolean) {
    if (v.category === "DR") {
      this._confirmModal = {
        title: newVal ? "Enable DR Failover?" : "Disable DR Failover?",
        message: newVal
          ? `This will immediately route all calls for ${v.queueHint || "this queue"} to the failover target.`
          : `This will restore normal routing for ${v.queueHint || "this queue"}.`,
        danger: newVal,
        onConfirm: () => {
          this._updateVariable(v.id, newVal ? "true" : "false");
          this._toast("success", `${v.displayName} ${newVal ? "enabled" : "disabled"}`);
          this._confirmModal = null;
        },
      };
    } else {
      this._updateVariable(v.id, newVal ? "true" : "false");
      this._toast("success", `${v.displayName} ${newVal ? "enabled" : "disabled"}`);
    }
  }

  // ============================================================
  // EMERGENCY
  // ============================================================
  private _renderEmergency() {
    const drVars = this._variables.filter((v) => v.name.startsWith("DR_"));
    const msgVars = this._variables.filter((v) => v.name.startsWith("MSG_") && v.name.endsWith("_Emergency"));

    return html`
      <div class="cd" style="border-color:var(--ng)">
        <div class="ch">
          <div class="ct2" style="color:var(--ng)">Disaster Recovery Controls</div>
        </div>
        <p style="font-size:12px;color:var(--t3);margin-bottom:16px">
          Toggling DR failover immediately redirects all inbound calls. Use with caution.
        </p>
        ${drVars.map((v) => {
          const isBool = v.defaultValue === "true" || v.defaultValue === "false";
          const isOn = v.defaultValue === "true";
          const pv = parseVar(v);
          return html`
            <div class="vr" style="border-left:${isOn ? '3px solid var(--ng)' : '3px solid transparent'}">
              <div class="vi"><div class="vn">${pv.displayName}</div><div class="vd">${v.description}</div></div>
              ${isBool
                ? html`<div class="ts ${isOn ? 'on' : 'off'} ${isOn ? 'dg' : ''}" @click=${() => this._handleToggle(v, !isOn)}><div class="tk"></div></div>`
                : html`<div class="vv">${v.defaultValue}</div>`}
            </div>
          `;
        })}
      </div>

      <div class="cd">
        <div class="ch"><div class="ct2">Emergency Messages</div></div>
        ${msgVars.map((v) => {
          const pv = parseVar(v);
          return html`
            <div style="margin-bottom:16px">
              <label style="font-size:12px;font-weight:600;color:var(--t2);margin-bottom:6px;display:block">${pv.displayName}</label>
              <textarea
                class="inp"
                style="resize:vertical;min-height:80px"
                .value=${v.defaultValue}
                @blur=${(e: any) => {
                  if (e.target.value !== v.defaultValue) {
                    this._updateVariable(v.id, e.target.value);
                    this._toast("success", `Updated ${pv.displayName}`);
                  }
                }}
              ></textarea>
            </div>
          `;
        })}
      </div>
    `;
  }

  // ============================================================
  // SETUP MODE
  // ============================================================
  private _renderSetup() {
    const selT = BULK_TEMPLATES.filter((t) => this._bulkSelections[t.prefix + t.suffix]);
    const prev = this._bulkQueueName.trim()
      ? selT.map((t) => ({
          name: `${t.prefix}${this._bulkQueueName.trim()}_${t.suffix}`,
          variableType: t.variableType,
          defaultValue: t.defaultValue,
          description: t.descTpl.replace("{q}", this._bulkQueueName.trim()),
          reportable: t.reportable,
          prefix: t.prefix,
        }))
      : [];
    const exN = new Set(this._variables.map((v) => v.name));
    const newV = prev.filter((v) => !exN.has(v.name));
    const conf = prev.filter((v) => exN.has(v.name));

    return html`
      <div class="shb">
        <h3>Setup Mode</h3>
        <p>Create and configure global variables for your WxCC flows.${this._auth.isAuthenticated ? " Changes will be pushed to the live org via the Configuration API." : " Connect via Desktop SDK to push to a live org."}</p>
      </div>

      <div class="tb">
        <div class="ti ${this._setupTab === 'bulk' ? 'a' : ''}" @click=${() => (this._setupTab = "bulk")}>Bulk Create by Queue</div>
        <div class="ti ${this._setupTab === 'single' ? 'a' : ''}" @click=${() => (this._setupTab = "single")}>Add Single Variable</div>
      </div>

      ${this._setupTab === "bulk" ? html`
        <div class="cd">
          <div class="ch"><div class="ct2">Bulk Variable Generator</div></div>
          <p style="font-size:13px;color:var(--t2);margin-bottom:16px">Enter a queue name to generate all standard SMC variables at once.</p>

          <div style="margin-bottom:16px">
            <label class="fl">Queue Name</label>
            <input class="inp ip" placeholder="e.g. Sales, Support, Billing"
              .value=${this._bulkQueueName}
              @input=${(e: any) => { this._bulkQueueName = e.target.value.replace(/\s/g, ""); this._showBulkPreview = false; }}
            />
            <div class="fh">PascalCase, no spaces: DR_<strong>${this._bulkQueueName || "QueueName"}</strong>_Enabled</div>
          </div>

          <div style="margin-bottom:16px">
            <label class="fl">Variables to Create</label>
            ${BULK_TEMPLATES.map((t) => {
              const k = t.prefix + t.suffix;
              const pl = t.prefix.replace("_", "");
              return html`
                <div class="cb" @click=${() => { this._bulkSelections = { ...this._bulkSelections, [k]: !this._bulkSelections[k] }; }}>
                  <div class="cbx ${this._bulkSelections[k] ? 'ck' : ''}"></div>
                  <div>
                    <div class="cbl"><span class="bct ${pl}">${pl}</span> ${t.prefix}${this._bulkQueueName || "<Queue>"}_${t.suffix}</div>
                    <div class="cbs">${t.descTpl.replace("{q}", this._bulkQueueName || "<Queue>")} (${t.variableType})</div>
                  </div>
                </div>
              `;
            })}
          </div>

          <button class="btn bpp" ?disabled=${!this._bulkQueueName.trim() || !selT.length}
            style="opacity:${this._bulkQueueName.trim() && selT.length ? 1 : 0.5}"
            @click=${() => (this._showBulkPreview = true)}>
            Generate Variables
          </button>
        </div>

        ${this._showBulkPreview && this._bulkQueueName.trim() ? html`
          <div class="cd" style="border-color:rgba(139,92,246,.4)">
            <div class="ch">
              <div class="ct2">Preview: ${this._bulkQueueName}</div>
              <span style="font-size:12px;color:var(--t3)">${newV.length} new, ${conf.length} existing</span>
            </div>
            ${conf.length > 0 ? html`<div style="background:var(--wnb);border-radius:var(--r);padding:10px;margin-bottom:12px;font-size:12px;color:var(--wn)">${conf.length} variable(s) already exist and will be skipped</div>` : nothing}
            ${prev.map((v) => {
              const ic = exN.has(v.name);
              const pl = v.prefix.replace("_", "");
              return html`<div class="bpi" style="opacity:${ic ? 0.4 : 1}"><span class="bct ${pl}">${pl}</span><span class="bpn">${v.name}</span><span class="bpt ${v.variableType === 'BOOLEAN' ? 'bo' : 'st'}">${v.variableType}</span>${ic ? html`<span style="font-size:10px;color:var(--wn);font-weight:600">EXISTS</span>` : nothing}</div>`;
            })}
            <div style="display:flex;gap:8px;margin-top:16px;justify-content:flex-end">
              <button class="btn bg" @click=${() => (this._showBulkPreview = false)}>Cancel</button>
              <button class="btn bpp" ?disabled=${!newV.length} style="opacity:${newV.length ? 1 : 0.5}" @click=${() => {
                if (!newV.length) { this._toast("error", "All variables already exist"); return; }
                this._createVariables(newV.map((v) => ({ id: genId(), name: v.name, variableType: v.variableType, defaultValue: v.defaultValue, description: v.description, active: true, reportable: v.reportable })));
                this._toast("success", `Created ${newV.length} variables for ${this._bulkQueueName}`);
                this._bulkQueueName = "";
                this._showBulkPreview = false;
              }}>Create ${newV.length} Variable${newV.length !== 1 ? "s" : ""}</button>
            </div>
          </div>
        ` : nothing}
      ` : nothing}

      ${this._setupTab === "single" ? html`
        <div class="cd">
          <div class="ch"><div class="ct2">Create Single Variable</div></div>
          <div style="margin-bottom:16px"><label class="fl">Prefix</label><div style="display:flex;gap:6px;flex-wrap:wrap">${["", "DR_", "FEAT_", "MSG_", "ROUTE_"].map((p) => html`<button class="btn bs ${this._singlePrefix === p ? 'bpp' : 'bg'}" @click=${() => (this._singlePrefix = p)}>${p || "None"}</button>`)}</div></div>
          <div style="margin-bottom:16px"><label class="fl">Variable Name</label><div style="display:flex;align-items:center">${this._singlePrefix ? html`<span style="background:var(--bg2);border:1px solid var(--bds);border-right:none;border-radius:var(--r) 0 0 var(--r);padding:8px 10px;font-size:13px;font-family:var(--fm);font-weight:600;color:var(--pp);white-space:nowrap">${this._singlePrefix}</span>` : nothing}<input class="inp ip" style="${this._singlePrefix ? 'border-radius:0 var(--r) var(--r) 0' : ''}" placeholder="e.g. Sales_Callback" .value=${this._singleName} @input=${(e: any) => (this._singleName = e.target.value.replace(/\s/g, ""))} /></div><div class="fh">Full name: <strong style="font-family:var(--fm);color:var(--t2)">${this._singlePrefix}${this._singleName || "<name>"}</strong></div></div>
          <div style="margin-bottom:16px"><label class="fl">Type</label><div style="display:flex;gap:6px">${["BOOLEAN", "STRING", "INTEGER", "DECIMAL"].map((t) => html`<button class="btn bs ${this._singleType === t ? 'bpp' : 'bg'}" @click=${() => { this._singleType = t; this._singleDefault = t === "BOOLEAN" ? "false" : ""; }}>${t}</button>`)}</div></div>
          <div style="margin-bottom:16px"><label class="fl">Default Value</label>${this._singleType === "BOOLEAN" ? html`<div style="display:flex;gap:6px"><button class="btn bs ${this._singleDefault !== 'true' ? 'bpp' : 'bg'}" @click=${() => (this._singleDefault = "false")}>false</button><button class="btn bs ${this._singleDefault === 'true' ? 'bpp' : 'bg'}" @click=${() => (this._singleDefault = "true")}>true</button></div>` : html`<input class="inp ip" .value=${this._singleDefault} @input=${(e: any) => (this._singleDefault = e.target.value)} />`}</div>
          <div style="margin-bottom:16px"><label class="fl">Description</label><input class="inp ip" placeholder="What does this variable control?" .value=${this._singleDesc} @input=${(e: any) => (this._singleDesc = e.target.value)} /></div>
          <div class="cb" @click=${() => (this._singleReportable = !this._singleReportable)}><div class="cbx ${this._singleReportable ? 'ck' : ''}"></div><div><div class="cbl">Make Reportable</div><div class="cbs">Include in Analyzer reports (max 100 per org)</div></div></div>
          <div style="display:flex;gap:8px;margin-top:12px;justify-content:flex-end">
            <button class="btn bg" @click=${() => { this._singleName = ""; this._singleDefault = ""; this._singleDesc = ""; this._singlePrefix = ""; }}>Clear</button>
            <button class="btn bpp" ?disabled=${!this._singleName.trim()} style="opacity:${this._singleName.trim() ? 1 : 0.5}" @click=${() => {
              const fn = this._singlePrefix + this._singleName;
              if (!fn.trim()) { this._toast("error", "Name required"); return; }
              if (new Set(this._variables.map((v) => v.name)).has(fn)) { this._toast("error", `${fn} already exists`); return; }
              this._createVariables([{ id: genId(), name: fn, variableType: this._singleType, defaultValue: this._singleDefault || (this._singleType === "BOOLEAN" ? "false" : ""), description: this._singleDesc, active: true, reportable: this._singleReportable }]);
              this._toast("success", `Created ${fn}`);
              this._singleName = "";
              this._singleDefault = "";
              this._singleDesc = "";
            }}>Create Variable</button>
          </div>
        </div>
      ` : nothing}

      <!-- Existing variables summary -->
      <div class="cd" style="margin-top:20px">
        <div class="ch"><div class="ct2">Existing Variables (${this._variables.length})</div></div>
        <div style="font-size:12px;color:var(--t3);margin-bottom:12px">
          ${this._variables.filter((v) => v.name.startsWith("DR_")).length} DR &middot;
          ${this._variables.filter((v) => v.name.startsWith("FEAT_")).length} Feature &middot;
          ${this._variables.filter((v) => v.name.startsWith("MSG_")).length} Message &middot;
          ${this._variables.filter((v) => v.name.startsWith("ROUTE_")).length} Routing &middot;
          ${this._variables.filter((v) => !["DR_", "FEAT_", "MSG_", "ROUTE_"].some((p) => v.name.startsWith(p))).length} Custom
        </div>
        ${this._variables.slice(-5).reverse().map((v) => {
          const pv = parseVar(v);
          const pl = pv.category === "DR" ? "DR" : pv.category === "FEATURE" ? "FEAT" : pv.category === "MSG" ? "MSG" : pv.category === "ROUTING" ? "ROUTE" : "";
          return html`<div class="bpi">${pl ? html`<span class="bct ${pl}">${pl}</span>` : nothing}<span class="bpn">${v.name}</span><span class="bpt ${v.variableType === 'BOOLEAN' ? 'bo' : 'st'}">${v.variableType}</span></div>`;
        })}
      </div>
    `;
  }

  // ============================================================
  // SETTINGS
  // ============================================================
  private _renderSettings() {
    return html`
      <div class="cd">
        <div class="ch"><div class="ct2">Authentication</div></div>
        ${this._auth.isDesktopEmbedded
          ? html`
              <div style="background:var(--okb);border-radius:var(--r);padding:16px;margin-bottom:12px">
                <div style="font-size:14px;font-weight:600;color:var(--ok);margin-bottom:4px">Authenticated via Desktop SDK</div>
                <div style="font-size:12px;color:var(--t2)">
                  Token obtained from <code style="font-family:var(--fm);background:var(--bg3);padding:2px 6px;border-radius:4px">Desktop.actions.getToken()</code>.
                  Auto-refreshes every 10 minutes. No Client ID/Secret needed.
                </div>
              </div>
            `
          : html`
              <div style="background:var(--wnb);border-radius:var(--r);padding:16px;margin-bottom:12px">
                <div style="font-size:14px;font-weight:600;color:var(--wn);margin-bottom:4px">Running in Demo Mode</div>
                <div style="font-size:12px;color:var(--t2)">
                  Embed this widget in the WxCC Supervisor Desktop to authenticate automatically.
                  The Desktop SDK provides the supervisor's access token with no additional login required.
                </div>
              </div>
            `}
      </div>

      <div class="cd">
        <div class="ch"><div class="ct2">Desktop Layout JSON</div></div>
        <p style="font-size:13px;color:var(--t2);margin-bottom:12px">
          Add this to your WxCC supervisor desktop layout to load SMC as a web component widget:
        </p>
        <pre style="font-family:var(--fm);font-size:11px;color:var(--t2);background:var(--bg3);padding:16px;border-radius:var(--r);overflow:auto;white-space:pre-wrap">{
  "comp": "bs-smc-widget",
  "script": "https://busu-smc.onrender.com/smc-widget.js",
  "properties": {
    "accessToken": "$STORE.auth.accessToken",
    "orgId": "$STORE.agent.orgId",
    "dataCenter": "$STORE.app.datacenter"
  },
  "wrapper": {
    "title": "Service Management",
    "maximizeAreaName": "app-maximize-area"
  }
}</pre>
      </div>

      <div class="cd">
        <div class="ch"><div class="ct2">Variable Naming Convention</div></div>
        <div style="font-family:var(--fm);font-size:12px;color:var(--t2);line-height:2;background:var(--bg3);padding:16px;border-radius:var(--r)">
          <div><span style="color:var(--ng)">DR_</span>&lt;Queue&gt;_Enabled / Target</div>
          <div><span style="color:var(--ok)">FEAT_</span>&lt;Queue&gt;_&lt;Feature&gt;</div>
          <div><span style="color:var(--wn)">MSG_</span>&lt;Queue&gt;_&lt;Type&gt;</div>
          <div><span style="color:var(--ac)">ROUTE_</span>&lt;Queue&gt;_&lt;Type&gt;</div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "bs-smc-widget": SmcWidget;
  }
}
