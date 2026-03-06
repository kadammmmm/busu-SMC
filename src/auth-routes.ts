/**
 * Auth Routes
 *
 * /auth/login    - Redirects admin to Webex OAuth2 consent page (one-time setup)
 * /auth/callback - Receives the authorization code and exchanges for tokens
 * /auth/status   - Returns current auth status
 */

import { Router, type Request, type Response } from "express";
import { tokenManager } from "./token-manager.js";

const router = Router();

/**
 * GET /auth/login
 * Redirects to Webex OAuth2 authorization page.
 * The admin visits this URL once to grant the backend access to the WxCC Configuration API.
 */
router.get("/login", (req: Request, res: Response) => {
  const authUrl = tokenManager.getAuthUrl();
  console.info("[Auth] Redirecting to Webex OAuth2:", authUrl.substring(0, 80) + "...");
  res.redirect(authUrl);
});

/**
 * GET /auth/callback
 * Webex redirects here after the admin approves.
 * Exchanges the authorization code for access + refresh tokens.
 */
router.get("/callback", async (req: Request, res: Response) => {
  const code = req.query.code as string;
  const error = req.query.error as string;

  if (error) {
    console.error("[Auth] OAuth2 error:", error, req.query.error_description);
    res.status(400).send(`
      <html>
      <body style="font-family: system-ui; padding: 40px; background: #0a0e17; color: #e8edf5;">
        <h2 style="color: #ef4444;">Authorization Failed</h2>
        <p>${error}: ${req.query.error_description || "Unknown error"}</p>
        <a href="/auth/login" style="color: #3b82f6;">Try again</a>
      </body>
      </html>
    `);
    return;
  }

  if (!code) {
    res.status(400).send("Missing authorization code");
    return;
  }

  try {
    await tokenManager.exchangeCode(code);
    res.send(`
      <html>
      <body style="font-family: system-ui; padding: 40px; background: #0a0e17; color: #e8edf5;">
        <h2 style="color: #10b981;">SMC Backend Authorized</h2>
        <p>The backend is now connected to your WxCC org. The SMC widget will load live data.</p>
        <p style="color: #8899b4;">You can close this tab. The token will auto-refresh in the background.</p>
        <br/>
        <p style="font-size: 12px; color: #5a6b85;">
          Org ID: ${tokenManager.orgId}<br/>
          Token expires: ${new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString()}
        </p>
      </body>
      </html>
    `);
  } catch (err: any) {
    console.error("[Auth] Token exchange error:", err.message);
    res.status(500).send(`
      <html>
      <body style="font-family: system-ui; padding: 40px; background: #0a0e17; color: #e8edf5;">
        <h2 style="color: #ef4444;">Token Exchange Failed</h2>
        <p>${err.message}</p>
        <a href="/auth/login" style="color: #3b82f6;">Try again</a>
      </body>
      </html>
    `);
  }
});

/**
 * GET /auth/status
 * Returns current authentication status.
 */
router.get("/status", (req: Request, res: Response) => {
  res.json({
    authenticated: tokenManager.isAuthenticated,
    orgId: tokenManager.orgId,
  });
});

export default router;
