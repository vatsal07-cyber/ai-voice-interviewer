
# Backend Setup Guide

## Technology Stack

- Python 3.11
- FastAPI and Uvicorn
- SQLAlchemy and Psycopg
- Supabase PostgreSQL
- Groq API
- GPT-OSS 120B
- Whisper Large V3 Turbo
- JWT Authentication
- WebSockets

## Installation

Create and activate a Python virtual environment:

    python3.11 -m venv backend/.venv
    source backend/.venv/bin/activate

Install dependencies:

    python -m pip install -r backend/requirements.txt
    python -m pip check

## Environment Configuration

Copy .env.example to .env and configure:

- APP_SECRET: Secure authentication secret.
- DATABASE_URL: Supabase PostgreSQL connection URI.
- GROQ_API_KEY: Groq Cloud API key.
- FRONTEND_ORIGIN: Allowed frontend URL.

Generate a secure application secret:

    python -c "import secrets; print(secrets.token_hex(32))"

Use the postgresql+psycopg database driver.
URL-encode special characters in database passwords.

Never commit credentials or the actual .env file.

## Start Backend

    cd backend
    python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

Health Check:
http://127.0.0.1:8000/health

API Documentation:
http://127.0.0.1:8000/docs

Database tables are initialized during backend startup.

## Start Frontend

Open a separate terminal from the project root:

    cd frontend
    npm install
    npm run dev

Frontend URL:
http://localhost:5173

## Local Functional Testing

Manual testing performed on December 7, 2026.

| Feature | Result |
|---|---|
| Supabase connectivity | Passed |
| Groq API connectivity | Passed |
| User registration | Passed |
| User login | Passed |
| Dashboard | Passed |
| Interview creation | Passed |
| AI question generation | Passed |
| AI voice playback | Passed |
| Microphone recording | Passed |
| Speech-to-text conversion | Passed |
| AI follow-up questions | Passed |
| End interview | Passed |
| Report generation | Passed |
| Interview history | Passed |

These results represent manual local testing.
Production deployment and automated testing remain pending.

## Security

- Environment variables are excluded from Git.
- Authentication requires an explicitly configured secret.
- Database connections require SSL.
- Passwords are hashed using bcrypt.
- API keys are stored outside the source code.

## Future Improvements

- Production deployment.
- Automated testing.
- Dependency security upgrades.
- Performance optimization.
