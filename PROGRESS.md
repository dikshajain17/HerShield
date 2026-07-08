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


Done so far


Backend server (server/index.js) running on port 5000, connected to
MongoDB Atlas
.env set up for secrets (Mongo URI), not pushed to GitHub
models/User.js — schema: name, email, password, emergencyContacts[]
routes/auth.js — signup route working (tested via Thunder Client,
password hashed with bcrypt, user saved to DB — confirmed in Atlas)
Fixed MongoDB Network Access issue (whitelisted 0.0.0.0/0)
Git initialized, .gitignore added (excludes node_modules, .env)


Next steps


Finish Git setup — first commit, create GitHub repo, push
Build login route (POST /api/auth/login) — returns JWT
JWT middleware to protect routes
Trip model + create-trip route
node-cron for missed check-ins
Twilio SMS alerts