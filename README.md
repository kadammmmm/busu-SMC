# b+s SMC - Service Management Console

One repo, one Render service. The Express server hosts both the LitElement widget JS and the API proxy that authenticates with the WxCC Configuration API.

## Architecture

```
WxCC Supervisor Desktop            Render.com (busu-smc)
+--------------------+             +----------------------------+
| bs-smc-widget      |             | Express Server             |
| (LitElement IIFE)  |             |                            |
|                    |   /api/*    | GET  /api/global-variables |
| Cockpit            | ----------> | POST /api/global-variables |
| Global Variables   |   REST      | PUT  /api/global-variables |
| Setup Mode         |             | GET  /api/queues           |
| Emergency / DR     |             | GET  /api/business-hours   |
+--------------------+             |                            |
        ^                          | Token Manager (OAuth2)     |
        |  loads script            | Client ID + Secret (env)   |
        +--------------------------|                            |
           /smc-widget.js          | /public/smc-widget.js      |
                                   +----------------------------+
                                            |
                                            | Bearer token
                                            | (cjp:config scope)
                                            v
                                   +----------------------------+
                                   | api.wxcc-us1.cisco.com     |
                                   | WxCC Configuration API     |
                                   +----------------------------+
```

## Project Structure

```
bs-smc/
  src/                      # Backend (Express)
    server.ts               # Express app, CORS, static serving
    token-manager.ts        # OAuth2 token lifecycle
    api-routes.ts           # /api/* proxy routes
    auth-routes.ts          # /auth/login + /auth/callback
  widget/                   # Frontend (LitElement IIFE)
    src/
      smc-widget.ts         # Main <bs-smc-widget> component
      smc-styles.ts         # CSS styles
      wxcc-api.ts           # REST client (calls /api/* on backend)
      auth-service.ts       # Desktop SDK detection + state
    package.json            # Widget build dependencies
    rollup.config.js        # IIFE bundle config
    tsconfig.json           # Widget TypeScript config
  public/                   # Static files served by Express
    smc-widget.js           # Built widget (populated by build)
  package.json              # Root: server deps + build orchestration
  tsconfig.json             # Server TypeScript config
  render.yaml               # Render deployment blueprint
  copy.env                  # Environment variable template
```

## Deployment (Step by Step)

### Step 1: Create the Webex Integration

1. Go to [developer.webex-cx.com](https://developer.webex-cx.com)
2. Sign in with your **WxCC admin account**
3. Profile > **Manage My Apps** > **Create a New App** > **Integration**
4. Fill in:
   - **Name:** `b+s SMC`
   - **Redirect URI:** `https://busu-smc.onrender.com/auth/callback`
   - **Scopes:** `cjp:config`, `cjp:config_read`, `cjp:config_write`
5. Save your **Client ID** and **Client Secret**

### Step 2: Create GitHub Repo and Push

```bash
# Create new repo on GitHub: kadammmmm/bs-smc
# Then:

git clone https://github.com/kadammmmm/bs-smc.git
cd bs-smc

# Copy all project files into the repo (everything from the download)
# Then:

git add .
git commit -m "SMC v2 - unified widget + backend"
git push origin main
```

### Step 3: Deploy to Render

1. Go to [dashboard.render.com](https://dashboard.render.com)
2. Click **New > Web Service**
3. Connect GitHub, select the `bs-smc` repo
4. Configure:
   - **Name:** `busu-smc`
   - **Runtime:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
5. Add **Environment Variables:**

   | Key | Value |
   |-----|-------|
   | `WXCC_CLIENT_ID` | *(from Step 1)* |
   | `WXCC_CLIENT_SECRET` | *(from Step 1)* |
   | `WXCC_REDIRECT_URI` | `https://busu-smc.onrender.com/auth/callback` |
   | `WXCC_ORG_ID` | `6399b5af-47ff-43a2-99ba-1f692e41984f` |
   | `WXCC_API_BASE_URL` | `https://api.wxcc-us1.cisco.com` |

6. Click **Create Web Service**

Render will run the build command which:
- Installs widget deps, runs Rollup, copies the IIFE bundle to `public/smc-widget.js`
- Compiles the server TypeScript to `dist/`

Then starts the Express server which serves both the widget JS and the API.

### Step 4: Authorize the Backend (One-Time)

1. Open **https://busu-smc.onrender.com/auth/login** in your browser
2. Sign in with your WxCC admin account
3. Approve the permissions
4. You'll see a success page confirming the backend is connected
5. Done. The token auto-refreshes every ~11 hours.

**Note on Render free tier:** Free services spin down after 15 min of inactivity. After a cold start, the in-memory token is lost and you'll need to re-visit `/auth/login`. For persistent operation, use a paid Render plan ($7/mo) which keeps the service running.

### Step 5: Update Desktop Layout

In your WxCC desktop layout JSON, the SMC widget entry in both the `supervisor` and `supervisorAgent` navigation sections should be:

```json
"smc-main": {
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
}
```

Also make sure each `nav` entry has `"align": "top"`.

### Step 6: Verify

1. Log into WxCC Supervisor Desktop
2. Navigate to the **Service Mgmt** tab
3. You should see the Cockpit with real queue data
4. Check Global Variables to see your org's actual variables
5. Use Setup Mode to create new variables

## How It Works

**Build flow:**
1. `npm run build:widget` runs Rollup in the `widget/` subdirectory, producing a single IIFE JS file
2. The IIFE bundle is copied to `public/smc-widget.js`
3. `npm run build:server` compiles the Express server TypeScript
4. Express serves `public/` as static files, so the widget JS is at `/smc-widget.js`

**Runtime flow:**
1. WxCC desktop loads `<bs-smc-widget>` and fetches the script from `https://busu-smc.onrender.com/smc-widget.js`
2. The widget renders the UI with mock data initially
3. On `connectedCallback`, the widget calls `https://busu-smc.onrender.com/api/status` to check if the backend is authorized
4. If authorized, it fetches `/api/global-variables` and `/api/queues`
5. The backend receives these requests, attaches its own OAuth2 Bearer token, and proxies them to `api.wxcc-us1.cisco.com`
6. Real data flows back through the backend to the widget

**Token lifecycle:**
- Access token: ~12 hours, auto-refreshed 10 minutes before expiry
- Refresh token: ~60 days
- If the server restarts, re-authorize via `/auth/login`

## Local Development

```bash
# Copy env template
cp copy.env .env
# Edit .env with your credentials
# Set WXCC_REDIRECT_URI=http://localhost:3000/auth/callback
# (also add this URI to your Webex integration's redirect URIs)

# Install server deps
npm install

# Build everything (widget + server)
npm run build

# Or for dev mode with hot reload (server only, widget needs manual rebuild)
npm run dev

# Authorize: http://localhost:3000/auth/login
# API status: http://localhost:3000/api/status
# Widget: http://localhost:3000/smc-widget.js
```

## API Reference

| Method | Path | Description |
|--------|------|-------------|
| GET | `/smc-widget.js` | Built widget JS (static) |
| GET | `/api/global-variables` | List all global variables |
| GET | `/api/global-variables/:id` | Get one variable |
| POST | `/api/global-variables` | Create a variable |
| PUT | `/api/global-variables/:id` | Update a variable |
| GET | `/api/queues` | List queues |
| GET | `/api/business-hours` | List business hours |
| GET | `/api/entry-points` | List entry points |
| GET | `/api/teams` | List teams |
| GET | `/api/status` | Backend auth status |
| GET | `/auth/login` | Start OAuth2 flow |
| GET | `/auth/callback` | OAuth2 callback |
| GET | `/health` | Health check |
