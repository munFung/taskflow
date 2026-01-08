# TaskFlow - Full Stack Personal Task Manager

TaskFlow is a robust task management application built with a **Java Spring Boot** backend and a **React** frontend. It features secure JWT authentication, a responsive UI with Tailwind CSS, and reliable database versioning with Flyway.

## 🛠️ Technology Stack

### Backend
-   **Java 17 / Spring Boot 3**: core framework.
-   **Spring Data JPA**: Database usage.
-   **Spring Security + JWT**: Stateless authentication.
-   **PostgreSQL**: Relational database.
-   **Flyway**: Database schema migration and version control.
-   **Lombok**: Reduces boilerplate code.

### Frontend
-   **React 19**: UI library (using Vite).
-   **Tailwind CSS**: Utility-first styling (v4).
-   **Axios**: API integration.
-   **React Router**: Client-side routing.
-   **Lucide React**: Icons.

---

## 🚀 Getting Started

### Prerequisites
-   **Java 17+**
-   **Maven**
-   **Node.js 18+**
-   **PostgreSQL** (Running on port 5432)

### Quick Start Guide

#### 1. Database Setup
Create a PostgreSQL database named `taskflow`.
Update credentials in `backend/src/main/resources/application.properties` if needed.

#### 2. Run Backend
Detailed instructions: [backend/SETUP.md](backend/SETUP.md) & Project Structure: [backend/README.md](backend/README.md)
```powershell
cd backend
mvn spring-boot:run
# Or if mvn is not in PATH:
# & "path\to\mvn" spring-boot:run
```

#### 3. Run Frontend
Detailed instructions: [frontend/SETUP.md](frontend/SETUP.md) & Project Structure: [frontend/README.md](frontend/README.md)
```powershell
cd frontend
npm install
npm run dev
```

Open your browser at **http://localhost:5173** to use the app.
