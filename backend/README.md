## Backend Setup

1. Create a virtual environment:
   `python -m venv venv`

2. Activate it:
   `venv\Scripts\activate`

3. Install dependencies:
   `.\venv\Scripts\python.exe -m pip install -r requirements.txt`

4. Create `backend/.env` from `backend/.env.example`.

5. Restore the database:
   `psql -U postgres -d maqpoon -f ..\Database\database.sql`

6. Run the API:
   `.\venv\Scripts\python.exe -m uvicorn app.main:app --reload`

## PowerShell note

If `Activate.ps1` is blocked by execution policy, you can skip activation and run the venv Python directly for install and startup commands.

## Important Env Vars

- `DATABASE_URL`
- `SECRET_KEY`
- `ACCESS_TOKEN_EXPIRE_MINUTES`
- `CORS_ORIGINS`
- `AUTO_CREATE_TABLES`
