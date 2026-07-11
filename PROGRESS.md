HerShield — Progress Tracker

What it is

A safety app — start a "trip" (cab, walking alone, etc.), set expected duration.
If you don't confirm you're safe when time's up, it auto-alerts 3 emergency
contacts via SMS with your location.

Phase 1: check-in/timer version. Phase 2 (later): route-deviation detection
using Google Maps API.

Tech stack


Frontend: React.js (not started)
Backend: Node.js + Express
Database: MongoDB Atlas
Auth: JWT + bcryptjs
Real-time popup: Socket.io (not set up yet)
SMS alerts: Twilio (not set up yet)
Scheduled checks: node-cron (not set up yet)



# HerShield — Progress Log

## ✅ Completed

### Backend Foundation
- Express server set up (`index.js`), connected to MongoDB Atlas
- Git/GitHub configured, pushed to github.com/dikshajain17/HerShield

### Auth
- `models/user.js` — User schema
- `routes/auth.js`
  - `POST /api/auth/signup` — bcrypt password hashing, tested
  - `POST /api/auth/login` — returns JWT token, tested
- `middleware/auth.js` — JWT verification middleware
  - Sets `req.userId` from decoded token payload (`{ userId: user._id }`)
  - Tested: no token → 401, invalid token → 401, valid token → passes through

### Trips
- `models/trip.js` — Trip schema (`user`, `destination`, `expectedDuration`, `startTime`, `status`, timestamps)
- `routes/trips.js`
  - `POST /api/trips/create` — protected via `authMiddleware`
  - Tested all 4 cases: no token (401), invalid token (401), valid token (201, trip saved correctly), missing fields (400)
- Wired into `index.js` via `app.use('/api/trips', tripRoutes)`

## 🔜 Next Steps (in order)
1. **node-cron job** — periodically scan trips where `expectedDuration` has elapsed past `startTime` without a check-in → flip `status` to `'missed'`
2. **Check-in route** — `POST /api/trips/:id/checkin` (or similar) to mark a trip `'completed'` before the cron job would mark it missed
3. **Twilio SMS alerts** — trigger SMS to emergency contact(s) when a trip is marked `'missed'`
4. **React frontend** — build once backend check-in/alert loop is solid

## 🗒 Notes / Gotchas Learned
- `routes/` files: plural naming (`trips.js`) since they hold multiple endpoints for a resource
- `models/` files: singular naming (`trip.js`) since each describes one document shape
- PowerShell's `curl` is aliased to `Invoke-WebRequest` — use `Invoke-RestMethod` with `-Headers @{}` syntax instead, not real curl syntax
- Windows filesystem is case-insensitive — mismatched `require()` casing (e.g. `Trip` vs `trip`) will silently work locally but break on Linux/Mac — worth double-checking require paths against actual filenames
## ✅ Completed
- node-cron job (`cron/missedCheckIn.js`) — flips active trips to 'missed' after expectedDuration elapses
- Check-in route (`PATCH /api/trips/:id/checkin`) — sets status to 'checked-in', stamps lastCheckIn
- Tested end-to-end: missed detection ✅, check-in prevents missed flag ✅

## 🔜 Next Steps
1. Twilio SMS integration for missed check-in alerts
2. Add emergencyContacts field to User model (max 3, min 1)
3. React frontend