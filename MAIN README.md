# Maqpoon Autos

Full-stack Web Technologies project for an auto spare-parts store and repair-booking system.

## Stack

- Frontend: React + Vite
- Backend: FastAPI + SQLAlchemy
- Database: PostgreSQL

## Features

- Customer registration and login
- Product browsing by category
- Persistent shopping cart
- Order placement with delivery details
- Repair/service booking creation
- Customer order and booking history
- Staff login and protected dashboard
- Staff product, order, and booking management

## Project Structure

- `frontend/` React application
- `backend/` FastAPI API
- `Database/database.sql` PostgreSQL schema + sample data

## Setup

### 1. Restore the database

Create a PostgreSQL database, then restore:

```powershell
psql -U postgres -d maqpoon -f Database/database.sql
```

### 2. Configure the backend

Copy `backend/.env.example` to `backend/.env` and update the values.

Start the backend:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\python.exe -m pip install -r requirements.txt
.\venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

Or on Windows:

```cmd
backend\start-backend.cmd
```

### 3. Configure the frontend

Copy `frontend/.env.example` to `frontend/.env`.

Start the frontend:

```powershell
cd frontend
npm install
npm.cmd run dev
```

Or on Windows:

```cmd
frontend\start-frontend.cmd
```

## Notes

- Product images used by the sample data are served from `frontend/public/products/`.
- Backend auth and database settings are now environment-driven instead of hardcoded.
- `frontend/.env` is pre-created for local development and points to `http://127.0.0.1:8000`.
- If PowerShell blocks `Activate.ps1`, use `.\venv\Scripts\python.exe ...` directly instead of activating the venv.
- The workspace currently is not an initialized Git repository, so you can `git init` and add your GitHub remote when you are ready to publish.
