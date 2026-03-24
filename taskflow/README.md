# TaskFlow

Application de gestion de projets collaboratifs.

---

## Installation et lancement

### Prerequis
- Node.js 18+
- PostgreSQL 15+

### 1. Base de donnees

```bash
createdb taskflow
psql -d taskflow -f database/schema.sql
psql -d taskflow -f database/seed.sql
```

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Acceder a l''application : http://localhost:5173

### 4. Docker

```bash
docker-compose up --build
```

Acceder a l''application : http://localhost:8080

---

## Comptes de test

| Email | Mot de passe | Role |
|-------|-------------|------|
| alice@taskflow.io | member123 | member |
| admin@taskflow.io | admin123 | admin |

---

## Structure du projet

```text
taskflow/
|-- backend/
|   |-- src/
|   |   |-- config/
|   |   |-- middleware/
|   |   |-- routes/
|   |   |-- controllers/
|   |   |-- services/
|   |   `-- index.js
|   |-- uploads/
|   `-- .env.example
|-- frontend/
|   |-- src/
|   |   |-- services/
|   |   `-- pages/
|   `-- vite.config.js
`-- database/
    |-- schema.sql
    `-- seed.sql
```