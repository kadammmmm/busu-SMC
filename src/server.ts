/**
 * b+s SMC Backend Server
 *
 * Express server that:
 * 1. Serves the built SMC widget JS file (static)
 * 2. Handles OAuth2 flow for WxCC Configuration API auth
 * 3. Proxies API calls from the widget to WxCC with proper token
 *
 * Environment variables (set in Render dashboard):
 *   WXCC_CLIENT_ID       - From Webex Developer Portal integration
 *   WXCC_CLIENT_SECRET   - From Webex Developer Portal integration
 *   WXCC_REDIRECT_URI    - https://busu-smc.onrender.com/auth/callback
 *   WXCC_ORG_ID          - Your WxCC org ID (6399b5af-47ff-43a2-99ba-1f692e41984f)
 *   WXCC_API_BASE_URL    - https://api.wxcc-us1.cisco.com (default)
 *   PORT                 - Server port (default 3000, Render sets this automatically)
 */

import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./auth-routes.js";
import apiRoutes from "./api-routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || "3000", 10);

// ---- Middleware ----

// CORS: allow the WxCC desktop to call our API
app.use(
  cors({
    origin: [
      "https://desktop.wxcc-us1.cisco.com",
      "https://desktop.wxcc-eu1.cisco.com",
      "https://desktop.wxcc-eu2.cisco.com",
      "https://desktop.wxcc-anz1.cisco.com",
      "http://localhost:3000",
      "http://localhost:5000",
    ],
    credentials: true,
  })
);

// Parse JSON bodies for POST/PUT
app.use(express.json());

// ---- Static files ----
// Serve the built SMC widget from /public
// The widget JS file lives at /public/smc-widget.js
// The desktop layout points "script" to https://busu-smc.onrender.com/smc-widget.js
app.use(express.static(path.join(__dirname, "..", "public")));

// ---- Routes ----

// Auth routes (OAuth2 login + callback)
app.use("/auth", authRoutes);

// API proxy routes (widget calls these)
app.use("/api", apiRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "bs-smc-backend",
    version: "2.0.0",
    timestamp: new Date().toISOString(),
  });
});

// Root - show status page
app.get("/", (req, res) => {
  const { tokenManager } = require("./token-manager.js") as any;
  const isAuth = tokenManager?.isAuthenticated || false;

  res.send(`
    <!DOCTYPE html>
    <html>
    <head><title>b+s SMC Backend</title></head>
    <body style="font-family: system-ui; padding: 40px; background: #0a0e17; color: #e8edf5; max-width: 600px;">
      <h1 style="font-size: 20px;"><span style="color: #3b82f6;">b+s</span> SMC Backend</h1>
      <p style="color: #8899b4;">Service Management Console - API Proxy</p>
      <hr style="border: 1px solid #1e3a5f; margin: 20px 0;" />

      <div style="background: ${isAuth ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)"}; border-radius: 8px; padding: 16px; margin-bottom: 16px;">
        <strong style="color: ${isAuth ? "#10b981" : "#f59e0b"};">
          ${isAuth ? "Authenticated" : "Not Authenticated"}
        </strong>
        <p style="font-size: 13px; color: #8899b4; margin-top: 4px;">
          ${isAuth ? "Backend is connected to WxCC. The widget will load live data." : "Admin must authorize the backend before the widget can access live data."}
        </p>
        ${!isAuth ? '<a href="/auth/login" style="color: #3b82f6; font-weight: 600;">Authorize Now</a>' : ""}
      </div>

      <div style="font-size: 12px; color: #5a6b85; line-height: 2;">
        <div>Widget JS: <a href="/smc-widget.js" style="color: #3b82f6;">/smc-widget.js</a></div>
        <div>API Status: <a href="/api/status" style="color: #3b82f6;">/api/status</a></div>
        <div>Auth Status: <a href="/auth/status" style="color: #3b82f6;">/auth/status</a></div>
        <div>Health: <a href="/health" style="color: #3b82f6;">/health</a></div>
      </div>
    </body>
    </html>
  `);
});

// ---- Start ----
app.listen(PORT, () => {
  console.info(`[SMC Backend] Server running on port ${PORT}`);
  console.info(`[SMC Backend] Widget JS: http://localhost:${PORT}/smc-widget.js`);
  console.info(`[SMC Backend] Auth login: http://localhost:${PORT}/auth/login`);
  console.info(`[SMC Backend] API base:   http://localhost:${PORT}/api/`);

  if (!process.env.WXCC_CLIENT_ID) {
    console.warn("[SMC Backend] WARNING: WXCC_CLIENT_ID not set. Set environment variables before authorizing.");
  }
});

export default app;
