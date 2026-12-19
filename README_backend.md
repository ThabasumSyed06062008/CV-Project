# CV IntegrityGuard – Backend (Phase 2)

## Overview
This Flask application provides a lightweight REST API layer for the CV IntegrityGuard dashboard. It handles:
- User registration, login/logout (Flask‑Login + Werkzeug password hashing)
- CRUD for contributors, datasets, models
- Dashboard statistics aggregation
- Verification‑history tracking
- Activity logging

The frontend built in Phase 1 remains **unchanged** and continues to serve static files from the project root (`index.html`, `css/`, `js/`). The API is exposed under `http://localhost:5000/api/` and is CORS‑enabled for the frontend (`http://localhost:8000`).

## Quick Start
```bash
# 1. Clone / open the project directory
cd "C:/Users/nasri/OneDrive/Desktop/Asif"

# 2. Install Python dependencies
python -m pip install -r requirements.txt

# 3. Create a .env file (copy from .env.example) and optionally set a custom secret key.
cp .env.example .env
# Edit .env if you wish to change DATABASE_URL or CORS_ORIGINS.

# 4. Initialise the SQLite database (creates tables)
python -m backend.db_init

# 5. Run the Flask development server (backend on port 5000)
python -m backend.run
```
Leave the server running; the existing frontend can still be served separately (e.g., `python -m http.server 8000`).

## API Summary
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/register` | POST | Register a new user (username & password). |
| `/api/login` | POST | Log in a user; creates a Flask‑Login session. |
| `/api/logout` | POST | Log out the current session. |
| `/api/dashboard` | GET | Returns counts of users, datasets, models, contributors, etc. |
| `/api/datasets` | POST | Upload a dataset file (multipart). |
| `/api/datasets` | GET | List all datasets. |
| `/api/datasets/<id>/download` | GET | Download a stored dataset file. |
| `/api/models` | POST | Register a model (metadata only). |
| `/api/models` | GET | List registered models. |
| `/api/contributors` | GET/POST | List or create contributors. |
| `/api/contributors/<id>` | PUT/DELETE | Update or delete a contributor. |
| `/api/verification` | GET/POST | List or add verification‑history records. |
| `/api/audit` | GET | Returns activity‑log entries for the Audit History page. |
| `/api/health` | GET | Simple health‑check (returns `{"status":"ok"}`). |

All endpoints return JSON and appropriate HTTP status codes.

## Development Tips
- The `backend/test_api.py` script demonstrates basic usage of each endpoint. Run it after the server starts:
  ```bash
  python backend/test_api.py
  ```
- To add seed data (e.g., an admin user), edit `backend/db_init.py` or run the register endpoint manually.
- For production, replace the development server with a WSGI server (Gunicorn, uWSGI) and set a strong `SECRET_KEY`.

---
*This README is intended for developers extending Phase 2. The UI will be wired to these APIs in a future phase.*
