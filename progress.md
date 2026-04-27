# Instagram Sales Agent — Progress Tracker

---

## Phase 0 — Setup (Foundation) ✅ COMPLETE

**Date:** 2026-04-27

### Goal
Project runs locally with clean folder structure, Express server, and health check route.

### What was built
- Initialized Node.js project with ES modules (`"type": "module"`)
- Installed dependencies: `express`, `dotenv`
- Created full folder structure:

```
src/
  app.js                          # Express app setup
  index.js                        # Server entry point
  config/
    env.js                        # Environment config
  routes/
    webhook.route.js              # Webhook route
  controllers/
    webhook.controller.js         # Webhook handler (static reply)
  middleware/
    error.middleware.js            # Global error handler
  core/
    logger.js                     # Basic logger utility
  services/                       # (Phase 2+)
  providers/                      # (Phase 2+)
  repositories/                   # (Phase 6+)
  utils/                          # (Phase 3+)
```

- Added `.env` and `.gitignore`

### Endpoints working
| Endpoint         | Method | Status | Response                        |
| ---------------- | ------ | ------ | ------------------------------- |
| `/health`        | GET    | ✅ 200 | `{ status: "ok", timestamp }` |
| `/webhook`       | POST   | ✅ 200 | Static reply with received msg  |

### Test results
- Server starts on port 3000
- Health check returns `{ status: "ok" }`
- Webhook returns static reply for any message
- Error handler catches and responds gracefully

### Scripts
- `npm start` — run server
- `npm run dev` — run with `--watch` for auto-restart

---

## Phase 1 — Basic Webhook API ✅ COMPLETE

**Date:** 2026-04-27

### Goal
Receive real ManyChat payloads, validate input, return ManyChat-compatible response format.

### What was built
- **Input validation** (`src/utils/validate.js`)
  - Validates `message` (required, string, max 2000 chars)
  - Validates `userId` (required, string)
  - Optional `clientId` (defaults to `"default"`)
  - Sanitizes input (trims whitespace)
- **Updated controller** for ManyChat payload format (`message`, `userId`, `clientId`)
- **ManyChat-compatible response format:**
  ```json
  {
    "version": "v1",
    "content": {
      "messages": [{ "type": "text", "text": "..." }]
    }
  }
  ```
- **Error handler** also returns ManyChat-compatible format
- **Logging** of incoming requests per client/user

### Endpoints working
| Endpoint         | Method | Status | Response                              |
| ---------------- | ------ | ------ | ------------------------------------- |
| `/health`        | GET    | ✅ 200 | `{ status: "ok", timestamp }`       |
| `/webhook`       | POST   | ✅ 200 | ManyChat v1 format with static reply  |
| `/webhook` (bad) | POST   | ✅ 400 | Validation errors array               |

### Test results
- Valid payload → ManyChat v1 response
- Missing `userId` → 400 with specific error
- Missing `message` → 400 with specific error
- Empty body → 400 with errors

### What's needed to connect ManyChat
1. Deploy to Railway/Render (ManyChat can't reach localhost)
2. Set ManyChat "External Request" to `POST https://your-domain/webhook`
3. Map ManyChat fields: `message` → user's DM text, `userId` → subscriber ID

---

## Phase 2 — Add AI (Gemini) ⬜ NOT STARTED

**Goal:** Replace static reply with Gemini AI responses

---

## Phase 3 — Prompt Control ⬜ NOT STARTED

**Goal:** Build prompt system to make AI behave like a sales agent

---

## Phase 4 — Multi-Client ⬜ NOT STARTED

**Goal:** Support multiple businesses with client-specific configs

---

## Phase 5 — Memory ⬜ NOT STARTED

**Goal:** Add conversation context for human-like replies

---

## Phase 6 — Database (Supabase) ⬜ NOT STARTED

**Goal:** Persist clients + leads data

---

## Phase 7 — Production Hardening ⬜ NOT STARTED

**Goal:** Rate limiting, logging, error handling, queue
