/**
 * WxCC Configuration API Routes
 *
 * These routes proxy requests from the SMC widget to the WxCC Configuration API,
 * using the backend's OAuth2 token (cjp:config scope) instead of the desktop's CI token.
 *
 * The widget calls:  POST https://your-backend.onrender.com/api/global-variables
 * The backend calls: GET  https://api.wxcc-us1.cisco.com/organization/{orgId}/global-variable
 */

import { Router, type Request, type Response } from "express";
import { tokenManager } from "./token-manager.js";

const router = Router();

// Middleware: check that backend is authenticated
function requireAuth(req: Request, res: Response, next: Function) {
  if (!tokenManager.isAuthenticated) {
    res.status(503).json({
      error: "Backend not authenticated with WxCC. Admin must visit /auth/login to authorize.",
      authUrl: "/auth/login",
    });
    return;
  }
  next();
}

router.use(requireAuth);

const orgId = () => tokenManager.orgId;

// ============================================================
// GLOBAL VARIABLES
// ============================================================

// List all global variables
router.get("/global-variables", async (req: Request, res: Response) => {
  try {
    const resp = await tokenManager.apiFetch(
      `/organization/${orgId()}/global-variable`
    );
    const data = await resp.json();
    if (!resp.ok) {
      console.error("[API] List global variables failed:", resp.status, data);
      res.status(resp.status).json(data);
      return;
    }
    res.json(data);
  } catch (err: any) {
    console.error("[API] List global variables error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// Get a single global variable
router.get("/global-variables/:id", async (req: Request, res: Response) => {
  try {
    const resp = await tokenManager.apiFetch(
      `/organization/${orgId()}/global-variable/${req.params.id}`
    );
    const data = await resp.json();
    if (!resp.ok) {
      res.status(resp.status).json(data);
      return;
    }
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new global variable
router.post("/global-variables", async (req: Request, res: Response) => {
  try {
    const resp = await tokenManager.apiFetch(
      `/organization/${orgId()}/global-variable`,
      {
        method: "POST",
        body: JSON.stringify(req.body),
      }
    );
    const data = await resp.json();
    if (!resp.ok) {
      console.error("[API] Create global variable failed:", resp.status, data);
      res.status(resp.status).json(data);
      return;
    }
    res.status(201).json(data);
  } catch (err: any) {
    console.error("[API] Create global variable error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// Update a global variable
router.put("/global-variables/:id", async (req: Request, res: Response) => {
  try {
    const resp = await tokenManager.apiFetch(
      `/organization/${orgId()}/global-variable/${req.params.id}`,
      {
        method: "PUT",
        body: JSON.stringify(req.body),
      }
    );
    const data = await resp.json();
    if (!resp.ok) {
      console.error("[API] Update global variable failed:", resp.status, data);
      res.status(resp.status).json(data);
      return;
    }
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// QUEUES
// ============================================================

router.get("/queues", async (req: Request, res: Response) => {
  try {
    const resp = await tokenManager.apiFetch(
      `/organization/${orgId()}/queue`
    );
    const data = await resp.json();
    if (!resp.ok) {
      res.status(resp.status).json(data);
      return;
    }
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// BUSINESS HOURS
// ============================================================

router.get("/business-hours", async (req: Request, res: Response) => {
  try {
    const resp = await tokenManager.apiFetch(
      `/organization/${orgId()}/business-hours`
    );
    const data = await resp.json();
    if (!resp.ok) {
      res.status(resp.status).json(data);
      return;
    }
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// ENTRY POINTS
// ============================================================

router.get("/entry-points", async (req: Request, res: Response) => {
  try {
    const resp = await tokenManager.apiFetch(
      `/organization/${orgId()}/entry-point`
    );
    const data = await resp.json();
    if (!resp.ok) {
      res.status(resp.status).json(data);
      return;
    }
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// TEAMS
// ============================================================

router.get("/teams", async (req: Request, res: Response) => {
  try {
    const resp = await tokenManager.apiFetch(
      `/organization/${orgId()}/team`
    );
    const data = await resp.json();
    if (!resp.ok) {
      res.status(resp.status).json(data);
      return;
    }
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// HEALTH / STATUS
// ============================================================

router.get("/status", (req: Request, res: Response) => {
  res.json({
    authenticated: tokenManager.isAuthenticated,
    orgId: tokenManager.orgId,
    timestamp: new Date().toISOString(),
  });
});

export default router;
