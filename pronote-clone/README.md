# PRONOTE Clone - Gestion scolaire

## Stack
- Frontend : React + Vite + Tailwind CSS
- Backend : Node.js + Express
- Base de données : MongoDB
- Authentification : JWT
- WebSocket : Socket.io

## Arborescence

- /client
- /server
- /models
- /routes
- /controllers

## Installation

```bash
cd pronote-clone/server
npm install
cd ../client
npm install
```

## Configuration

- Copier `.env.example` en `.env` dans `/server`.
- Compléter `MONGO_URI`, `JWT_SECRET`, `PORT`.

## Lancer

### backend
```bash
cd pronote-clone/server
npm run dev
```

### frontend
```bash
cd pronote-clone/client
npm run dev
```

## Notes
- API : http://localhost:5000/api
- Frontend : http://localhost:3000

## Endpoints principaux
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/users/me`
- /api/classes, /api/subjects, /api/grades, /api/homeworks, /api/messages, /api/attendance, /api/timetable, /api/notifications
