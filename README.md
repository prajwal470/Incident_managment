# 🚀 Incident Management System

A full-stack Incident Management System with AI-powered summary
generation and analytics dashboard.

# Issue 
![alt text](Issue.png)

# dashboard

![alt text](dashboard.png)

------------------------------------------------------------------------

## 🏗️ Tech Stack

### Backend

-   FastAPI
-   MySQL
-   SQLAlchemy
-   Celery (Async tasks)
-   Redis (Queue broker)
-   JWT Authentication
-   LLM Integration (AI summary & risk detection)

### Frontend

-   React
-   Material UI
-   React Router
-   Recharts (Dashboard analytics)
-   Axios

------------------------------------------------------------------------

# 📐 Architecture

![alt text](image-1.png)

# Updated Architecure

![alt text](architecture2.png)

# Terraform Deployment (Future)

    Client AWS Account
    │
    ├── VPC
    │   ├── Public Subnet
    │   │   └── ALB (Load Balancer)
    │   │
    │   ├── Private Subnet
    │   │   ├── ECS Service (FastAPI)
    │   │   ├── ECS Service (Celery Worker)
    │   │   ├── ECS Service (Ollama)
    │   │   ├── RDS (MySQL)
    │   │   └── ElastiCache (Redis)
    │
    ├── S3 (Frontend build)
    ├── CloudFront (CDN)
    ├── IAM Roles
    └── Security Groups

------------------------------------------------------------------------

# Dockerizeng


    Backend/Dockerfile
    Frontend/Dockerfile
    docker-compose.yml (for local test)


# Local Setup

# Ollama + Phi-3 Setup

## 1. Install Ollama

Download from: https://ollama.com

Verify installation:

``` bash
ollama --version
```

## 2. Pull Phi-3 Model

``` bash
ollama pull phi3
```

## 3. Run Phi-3 Locally

``` bash
ollama run phi3
```

Your backend should call Ollama via:

    http://localhost:11434/api/generate

Example curl:

``` bash
curl http://localhost:11434/api/generate -d '{
  "model": "phi3",
  "prompt": "Summarize this incident..."
}'
```

# ⚙️ Backend Setup

## 1️⃣ Create Virtual Environment

``` bash
cd Backend
python -m venv venv
venv\Scripts\activate   # Windows
```

## 2️⃣ Install Dependencies

``` bash
pip install fastapi uvicorn sqlalchemy pymysql python-jose passlib[bcrypt] celery redis
```

## 3️⃣ Create Database

``` sql
CREATE DATABASE incident_db;
```

## 4️⃣ Configure Environment (.env)

    DATABASE_URL=mysql+pymysql://root:password@localhost:3306/incident_db
    REDIS_URL=redis://localhost:6379/0
    SECRET_KEY=your_secret_key

## 5️⃣ Run Backend

``` bash
uvicorn app.main:app --reload
```

Open: http://localhost:8000/docs

------------------------------------------------------------------------

# 🔄 Run Celery Worker

Open new terminal:

``` bash
cd Backend
venv\Scripts\activate
python -m celery -A app.core.celery_app worker --pool=solo --loglevel=info
```

------------------------------------------------------------------------

# 🌐 Frontend Setup

## 1️⃣ Install Dependencies

``` bash
cd Frontend
npm install
```

If required:

``` bash
npm install @mui/material @mui/icons-material@5 axios react-router-dom recharts
```

## 2️⃣ Run Frontend

``` bash
npm start
```

Open: http://localhost:3000

------------------------------------------------------------------------

# 📡 API Endpoints

### Health Check

GET /api/v1/

### Create Incident

POST /api/v1/incidents

### List Incidents

GET /api/v1/incidents

### Get Single Incident

GET /api/v1/incidents/{id}

### Update Status

PATCH /api/v1/incidents/{id}/status?status=RESOLVED

------------------------------------------------------------------------

# 📊 Features

✔ Create & Edit Incidents\
✔ Filter by Status & Severity\
✔ AI Summary Generation\
✔ Risk Classification (P1 / P2 / P3)\
✔ Dashboard Analytics\
✔ Async Queue Processing\
✔ Responsive UI

------------------------------------------------------------------------

# 📁 Project Structure

## Backend

    Backend/
    │
    ├── 
    │   ├── main.py
    │   ├── models/
    │   ├── schemas/
    │   ├── services/
    │   ├── tasks/
    │   ├── core/
        |-- AI
    │
    └── requirements.txt

## Frontend

    Frontend/
    │
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── pages/
    │   ├── App.js
    │   ├── index.js
    │
    └── package.json

------------------------------------------------------------------------

# 🛠️ Common Issues

### Axios Network Error

Ensure backend is running and CORS is enabled.

### Redis Not Connecting

Make sure Redis server is running:

``` bash
redis-server
```

### Celery Task Not Registered

Ensure tasks are imported in celery_app.py.

------------------------------------------------------------------------


# ✅ Local Run Checklist

✔ MySQL running\
✔ Redis running\
✔ Backend running on port 8000\
✔ Celery worker running\
✔ Frontend running on port 3000

------------------------------------------------------------------------

# 📌 License

This project is for learning and demonstration purposes.
