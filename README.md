# 🌍 AetherAI – AI-Powered Air Quality Intelligence

An intelligent air quality monitoring platform that provides real-time AQI information, pollutant insights, and air quality awareness through a clean, interactive dashboard.

## 🚀 Live Demo

**Website:** https://aether-ai-azure.vercel.app/

**Backend API:** https://aetherai-x0wi.onrender.com/

**API Documentation:** https://aetherai-x0wi.onrender.com/docs

## ✨ Features

- 🔍 **City-Based Search:** Search for a city to retrieve its air quality information.
- 🌫️ **Live AQI Monitoring:** Fetch real-time air quality data.
- 📊 **Interactive Dashboard:** View air quality indicators and pollutant information.
- 🧪 **Pollutant Insights:** Explore available pollutant sub-indices.
- 📍 **Location Information:** Display the monitoring station and geographical details.
- 📱 **Responsive Interface:** Access the dashboard across different screen sizes.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Python
- FastAPI
- REST APIs

### Data Source
- World Air Quality Index (WAQI) API

### Deployment
- Vercel – Frontend
- Render – Backend

## 🏗️ Architecture

```text
User
  |
  v
React Frontend (Vercel)
  |
  v
FastAPI Backend (Render)
  |
  v
WAQI API
  |
  v
Live Air Quality Data
  |
  v
Interactive Dashboard
```

## ⚙️ Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/spoorthireddyyalala-bit/AetherAI.git
cd AetherAI
```

### 2. Start the backend

```bash
cd Backend
pip install -r requirements.txt
```

Create a `.env` file and configure your WAQI API token:

```env
WAQI_TOKEN=your_waqi_token
```

Start the server:

```bash
uvicorn main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `WAQI_TOKEN` | API token required by the backend |

Keep API tokens private. Never commit your `.env` file.

## 🎯 Project Objective

AetherAI aims to make air quality information more accessible and understandable by presenting live AQI information through an intuitive dashboard.


---

⭐ If you find this project interesting, consider giving the repository a star!

