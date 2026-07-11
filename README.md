# AetherAI – Air Quality Monitoring

## OVERVIEW
AetherAI is a project to monitor and visualize **Air Quality Index (AQI)** data in India.  
It has:
- **Backend (FastAPI + SQLite)** for storing AQI data and generating alerts.  
- **Frontend (React + Leaflet)** for interactive maps and dashboards.  

---

## PROJECT VIEW
```plaintext
AetherAI/
  backend/
    main.py
    routes/
    db/
    models/
    services/
    requirements.txt
  frontend/
    src/
    public/
    package.json


# BASIC INSTALLATIONS:

BACKEND:
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

FRONTEND:
cd frontend
npm install
npm run dev

