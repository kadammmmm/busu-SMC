# b+s SMC Widget - Service Management Console

A LitElement web component for the Webex Contact Center (WxCC) Supervisor Desktop. Handles authentication seamlessly via the Desktop SDK -- supervisors see their live data the moment they open the tab. No OAuth2 redirect, no Client ID/Secret, no login screen.

## How Authentication Works

```
Supervisor logs into WxCC Desktop
         |
         v
Desktop session holds OAuth2 token
         |
         v
SMC widget loads inside desktop
         |
         v
widget calls Desktop.actions.getToken()
         |
         v
Token returned instantly from desktop store
         |
         v
SMC makes API calls with Bearer token
```

The Desktop SDK (`@wxcc-desktop/sdk`) provides `Desktop.actions.getToken()` which returns the supervisor's current access token from the desktop session. The desktop manages the entire OAuth2 lifecycle (initial auth, token refresh) internally. The widget just asks for the current token whenever it needs to make an API call.

The token auto-refreshes in the background. The widget re-fetches it every 10 minutes as a safety net, but the desktop typically keeps it valid for the duration of the session.

When running outside the desktop (standalone browser for development), the widget detects that `window.Desktop` is undefined and falls back to demo mode with mock data.

## Project Structure

```
bs-smc-widget/
  src/
    smc-widget.ts      # Main LitElement component (<bs-smc-widget>)
    smc-styles.ts      # All CSS as a Lit css tagged template
    auth-service.ts    # Desktop SDK token management + API fetch wrapper
    wxcc-api.ts        # WxCC Configuration API endpoints
  dist/
    smc-widget.js      # Built IIFE bundle (deploy this file)
  rollup.config.js     # IIFE build config, Desktop SDK marked external
  tsconfig.json
  package.json
```

## Build

```bash
npm install
npm run build
```

This produces `dist/smc-widget.js` -- a single IIFE bundle containing Lit + the SMC component. The `@wxcc-desktop/sdk` is **not** bundled (marked as external in Rollup). At runtime, the widget accesses the SDK via `window.Desktop` which the parent desktop frame provides.

## Deploy

Host `dist/smc-widget.js` on any static host accessible by the desktop. Options:

**Render.com (Static Site)**
1. Push to GitHub
2. Create a Static Site on Render
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`
5. Your file will be at `https://your-app.onrender.com/smc-widget.js`

**GitHub Pages**
1. Build locally: `npm run build`
2. Commit `dist/smc-widget.js` to a `gh-pages` branch
3. Your file will be at `https://kadammmmm.github.io/bs-smc-widget/smc-widget.js`

## WxCC Desktop Layout

Add this to your supervisor desktop layout JSON to load SMC as a navigation page:

```json
{
  "nav": {
    "label": "Service Mgmt",
    "icon": "dashboard",
    "iconType": "momentum",
    "navigateTo": "bs-smc",
    "isDefaultLandingPage": false
  },
  "page": {
    "id": "bs-smc",
    "widgets": {
      "smc-main": {
        "comp": "bs-smc-widget",
        "script": "https://your-host.onrender.com/smc-widget.js",
        "wrapper": {
          "title": "Service Management",
          "maximizeAreaName": "app-maximize-area"
        }
      }
    },
    "layout": {
      "areas": [["smc-main"]],
      "size": { "cols": [1], "rows": [1] }
    }
  }
}
```

The `"script"` attribute tells the desktop to load your JS bundle. The `"comp"` attribute matches the custom element name registered by the widget (`bs-smc-widget`). The desktop loads the script, registers the element, and renders it in the layout area.

## Features

**Operations (Supervisor)**
- Cockpit: Real-time queue stats across all queues
- Global Variables: Toggle/edit variables by category (DR, Feature, Message, Routing)
- Emergency / DR: Activate failover with confirmation modals, edit emergency messages

**Administration (Architect/Admin)**
- Setup Mode - Bulk Create: Enter a queue name, generate 8 standard variables in one click
- Setup Mode - Single Create: Add individual variables with prefix selector, type picker, reportable flag
- Settings: Auth status, desktop layout embed code, naming convention reference

## Token Scope

The supervisor's desktop token carries the scopes assigned to their Webex user role. For read/write access to global variables (including Setup Mode create), the supervisor needs admin-level access or a role that includes `cjp:config` and `cjp:config_write` scopes. Read-only supervisors will be able to view but not toggle or create variables.

If you need non-admin supervisors to have write access, you have two options:
1. Assign the appropriate admin role in Control Hub for supervisors who need SMC write access
2. Add a backend proxy service that uses a service account token for write operations

## Local Development

```bash
npm install
npm run build
npm run dev    # serves dist/ on localhost:3000
```

Open `http://localhost:3000` and add the following to your HTML test page:

```html
<script src="http://localhost:3000/smc-widget.js"></script>
<bs-smc-widget style="height: 100vh; width: 100%;"></bs-smc-widget>
```

The widget will detect that Desktop SDK is not available and run in demo mode.
