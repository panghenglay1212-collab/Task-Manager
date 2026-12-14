# Task Manager

A full-stack task manager where each user manages their own tasks.

![Screenshot](screenshots/tasks.png)

## Features

- Register and login with JWT authentication
- Passwords hashed with bcrypt
- Create, complete and delete tasks
- Each user can only see and change their own tasks

## Tech Stack

- **Backend:** FastAPI, SQLAlchemy, PostgreSQL
- **Frontend:** React, Tailwind CSS
- **Auth:** JWT (python-jose), bcrypt

## How to Run

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Copy `.env.example` to `.env` and fill in your values, then:

```bash
uvicorn main:app --reload
```

API docs: http://localhost:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173

## What I Learned

- How JWT authentication works
- Why to filter data by owner_id