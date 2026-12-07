
# 🎙️ AI Voice Interviewer

An open-source, full-stack AI-powered interview platform that conducts realistic, voice-to-voice technical mock interviews and provides detailed performance feedback.

Users can enter a Job Description (JD), select an interview difficulty level, configure the duration, and participate in an interactive voice interview. The platform dynamically generates role-specific questions, analyzes candidate responses, and produces a comprehensive performance report.

![React](https://img.shields.io/badge/React-18-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)
![Python](https://img.shields.io/badge/Python-3.11-3776AB)
![FastAPI](https://img.shields.io/badge/FastAPI-0.165.2-009688)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🌐 Live Deployment

- **Frontend:** [Launch AI Voice Interviewer](https://ai-voice-interviewer-roan.vercel.app)
- **Backend:** [Render API](https://ai-voice-interviewer-idxi.onrender.com)
- **API Documentation:** [Swagger UI](https://ai-voice-interviewer-idxi.onrender.com/docs)
- **Backend Health:** [Health Check](https://ai-voice-interviewer-idxi.onrender.com/health)

> The backend uses Render's free hosting tier. Initial requests may experience a cold-start delay after inactivity. Production end-to-end verification is pending.

## ✨ Key Features

- **AI-Powered Interviews:** Dynamically generates technical interview questions based on job descriptions and required skills.
- **Real-Time Voice Interaction:** Conducts interactive voice interviews using WebSockets.
- **Speech-to-Text:** Converts candidate audio into text using Groq Whisper.
- **Text-to-Speech:** Converts AI-generated responses into audible questions using gTTS.
- **Voice Activity Detection:** Automatically detects silence and manages conversational turns.
- **Custom Interview Configuration:** Select difficulty, duration, job role, and transcript preferences.
- **Adaptive Follow-Up Questions:** Generates contextual questions based on previous candidate responses.
- **Performance Evaluation:** Provides detailed scores and feedback on technical knowledge, articulation, depth of knowledge, and problem-solving abilities.
- **Interview History:** Stores previous interviews and performance reports.
- **User Authentication:** Supports registration and login using JWT authentication and bcrypt password hashing.
- **Responsive Interface:** Modern user interface designed for different screen sizes.
- **Error Handling:** Includes API timeouts, microphone permission handling, and WebSocket connection error handling.

## 🎯 Project Objectives

- Provide an interactive AI-powered mock interview experience.
- Improve technical knowledge and communication skills.
- Generate role-specific interview questions.
- Enable real-time voice-based interaction.
- Provide personalized performance feedback.
- Help candidates prepare for real-world job interviews.

## 🏗️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 18 | User interface |
| TypeScript | Type-safe development |
| Vite 8.4.1 | Build tooling |
| React Router DOM 7.18.7 | Client-side navigation |
| Tailwind CSS | Responsive styling |
| Framer Motion | Animations |
| Lucide React | Interface icons |
| Web Audio API | Audio processing |
| MediaRecorder API | Microphone recording |
| WebSockets | Real-time communication |

### Backend

| Technology | Purpose |
|---|---|
| Python 3.11 | Backend programming |
| FastAPI 0.165.2 | REST API framework |
| Starlette 1.10.0 | ASGI web framework |
| Uvicorn | ASGI server |
| SQLAlchemy | Object-relational mapping |
| Psycopg | PostgreSQL connectivity |
| Pydantic | Data validation |
| PyJWT 2.15.1 | JWT authentication |
| Passlib and bcrypt | Password hashing |
| HTTPX | External API communication |

### Artificial Intelligence

| Technology | Purpose |
|---|---|
| Groq Cloud | AI inference |
| GPT-OSS 120B | Question generation and evaluation |
| Whisper Large V3 Turbo | Speech-to-text |
| Google Text-to-Speech (gTTS) | Voice generation |
| Voice Activity Detection | Conversational turn detection |

### Database and Deployment

| Component | Platform |
|---|---|
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database | Supabase PostgreSQL |
| AI Services | Groq Cloud |
| Containerization | Docker |
| Version Control | Git and GitHub |

## 📐 System Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend - Vercel]
    B <-->|HTTPS REST API| C[FastAPI Backend - Render]
    B <-->|Secure WebSockets| C
    C <-->|SQLAlchemy and Psycopg| D[Supabase PostgreSQL]
    C <-->|Question Generation and Evaluation| E[Groq GPT-OSS 120B]
    C <-->|Speech-to-Text| F[Groq Whisper]
    C <-->|Text-to-Speech| G[Google TTS]
```

## 🧠 How It Works

### 1. Interview Initialization

The candidate provides a job description and selects interview preferences.

The AI analyzes the job description, extracts relevant technical skills, and generates an appropriate interview structure.

### 2. Real-Time Connection

The frontend establishes an authenticated WebSocket connection with the backend.

The backend initializes the interview state machine and manages the conversational flow.

### 3. Voice Interview Loop

1. The AI generates an interview question.
2. The question is converted into audio using gTTS.
3. The candidate listens and responds through the microphone.
4. Voice Activity Detection identifies when the candidate stops speaking.
5. Recorded audio is transferred to the backend through WebSockets.
6. Groq Whisper converts the audio into text.
7. GPT-OSS 120B analyzes the response and generates the next question.
8. The process repeats until the interview concludes.

### 4. Performance Evaluation

After completion, the backend analyzes the interview transcript and generates a structured report containing:

- Technical knowledge assessment.
- Communication and articulation feedback.
- Depth of knowledge assessment.
- Problem-solving evaluation.
- Overall performance score.
- Improvement recommendations.

### 5. Interview History

Interview information and reports are stored in PostgreSQL and can be accessed through the user's interview history.

## 📁 Project Structure

```text
ai-voice-interviewer/
├── backend/
│   ├── app/
│   │   ├── auth.py
│   │   ├── audio_pipeline.py
│   │   ├── config.py
│   │   ├── db.py
│   │   ├── llm.py
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── routes.py
│   │   ├── schemas.py
│   │   ├── state_engine.py
│   │   └── ws.py
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.ts
│   │   ├── realtime.ts
│   │   └── App.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── vercel.json
├── docs/
│   └── backend-setup.md
├── .env.example
├── .gitignore
├── docker-compose.yml
└── README.md
```

## 🚀 Getting Started

### 1. Prerequisites

- Git
- Node.js 22.12+ or a compatible newer version
- npm
- Python 3.11
- Groq API key
- PostgreSQL database
- A modern browser with microphone access
- Visual Studio Code (optional)

### 2. Clone the Repository

```bash
git clone https://github.com/vatsal07-cyber/ai-voice-interviewer.git
cd ai-voice-interviewer
```

### 3. Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Generate a secure application secret:

```bash
python3 -c "import secrets; print(secrets.token_hex(32))"
```

Configure the following environment variables in the root `.env` file:

```env
APP_SECRET=your-secure-random-secret

DATABASE_URL=postgresql+psycopg://postgres.PROJECT_REF:ENCODED_PASSWORD@POOLER_HOST:5432/postgres?sslmode=require

FRONTEND_ORIGIN=http://localhost:5173

GROQ_API_KEY=your-groq-api-key

MODEL=whisper-large-v3-turbo

GROQ_LLM_MODEL=openai/gpt-oss-120b

MAX_INTERVIEWS_PER_USER_PER_DAY=5

GLOBAL_DAILY_SESSION_BUDGET=200
```

Obtain the database connection URI from Supabase and URL-encode special characters in the database password.

Never commit actual credentials or the `.env` file.

### 4. Backend Setup

From the project root:

```bash
python3.11 -m venv backend/.venv
source backend/.venv/bin/activate

python -m pip install -r backend/requirements.txt
python -m pip check

cd backend

python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:

http://127.0.0.1:8000

API Documentation:

http://127.0.0.1:8000/docs

### 5. Frontend Setup

Open a separate terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

### 6. Production Build

```bash
cd frontend
npm run build
npm run preview
```

Production preview URL:

http://localhost:4173

For additional backend instructions, refer to the [Backend Setup Guide](docs/backend-setup.md).

## 🔌 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| POST | `/api/auth/signup` | User registration |
| POST | `/api/auth/login` | User authentication |
| GET | `/api/interviews` | Retrieve interview history |
| POST | `/api/interviews` | Create an interview |
| POST | `/api/interviews/{iid}/complete` | Complete an interview |
| GET | `/api/interviews/{iid}/report` | Retrieve interview report |
| DELETE | `/api/interviews/{iid}` | Delete an interview |

### WebSocket Endpoint

```text
/api/ws/interviews/{id}/control
```

The WebSocket connection handles real-time audio transmission, AI responses, and interview state updates.

## ☁️ Production Deployment

### Backend — Render

- Runtime: Docker
- Root directory: `backend`
- Dockerfile: `./Dockerfile`
- Port: `8000`
- Health check: `/health`
- Environment variables configured privately on Render.

### Frontend — Vercel

- Framework: Vite
- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Base path: `/`
- SPA routing configured through `vercel.json`.

Frontend environment variable:

```env
VITE_API_URL=https://ai-voice-interviewer-idxi.onrender.com/api
```

### Cross-Origin Configuration

The production backend is configured to allow requests from:

```text
https://ai-voice-interviewer-roan.vercel.app
```

Private database credentials, authentication secrets, and AI API keys remain on the backend.

## 🔐 Security Improvements

- JWT authentication using PyJWT.
- Required application authentication secret.
- Password hashing using bcrypt.
- Environment-based credential management.
- Git exclusion of sensitive environment files.
- HTTPS and secure WebSocket endpoints in production.
- Cross-Origin Resource Sharing configuration.
- Daily interview usage limits.
- Frontend and backend dependency security auditing.
- Removal of vulnerable python-jose and ecdsa dependencies.
- Upgraded React Router, Vite, FastAPI, and Starlette.

## 🧪 Testing and Validation

Post-upgrade local functional testing performed on December 7, 2026.

| Test | Result |
|---|---|
| New account registration | Passed |
| Existing account login | Passed |
| Dashboard navigation | Passed |
| Interview creation | Passed |
| AI question generation | Passed |
| AI voice playback | Passed |
| Microphone recording | Passed |
| Speech-to-text conversion | Passed |
| AI follow-up questions | Passed |
| Interview completion | Passed |
| Performance report generation | Passed |
| Interview history | Passed |
| Logout | Passed |

### Dependency Security Audit

| Audit | Result |
|---|---|
| npm audit | 0 reported vulnerabilities |
| pip-audit | 0 known vulnerabilities |
| pip check | No broken requirements |
| TypeScript compilation | Passed |
| Production build | Passed |
| Local production preview | Passed |
| Render backend health check | Passed |
| Production end-to-end testing | Pending |

These results represent manual local testing and dependency audits at the time of verification. They do not guarantee complete application security.

## ⚠️ Current Limitations

- Render free-tier cold starts may delay initial requests.
- AI services are subject to provider rate limits and availability.
- Interview quality depends on microphone quality and network connectivity.
- AI-generated evaluations may contain inaccuracies.
- Automated testing and production load testing remain future improvements.

## 🔮 Future Enhancements

- Resume-based interview generation.
- Multiple interview language support.
- Advanced performance analytics.
- Personalized learning recommendations.
- Automated unit and integration tests.
- Improved mobile experience.
- Enhanced accessibility.
- Advanced voice processing.
- Production monitoring and performance optimization.


## 👨‍💻 Developer

**Vatsal Goel**

B.Tech student passionate about full-stack development,
artificial intelligence, and cloud technologies.

### Contributions

- Frontend design and development.
- Backend and database integration.
- AI service integration.
- Authentication and security enhancements.
- Dependency optimization.
- Functional testing and debugging.
- Cloud deployment and documentation.

**GitHub:** https://github.com/vatsal07-cyber


## 📄 License

The original project is described as MIT-licensed. Refer to the upstream repository for its applicable license and copyright notices.
