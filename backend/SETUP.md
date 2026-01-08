# Backend Setup & Run Instructions

## Prerequisites
- **Java JDK 17+**: Required to run Spring Boot 3.
- **Apache Maven**: Build tool for dependency management.
- **PostgreSQL**: Database server.

## Installation & Setup
1.  **Start Database**: Ensure your PostgreSQL service is running and creates a database named `taskflow`.
    - *Update credentials in `src/main/resources/application.properties` if needed.*
2.  **Navigate to Directory**: Ensure you are in the `backend` folder.
    - `cd backend`
3.  **Install Dependencies**: Downloads all required libraries.
    - `mvn clean install`

## Running the Application
- **Start Server**: Starts the Spring Boot application on port 8080.
    - `mvn spring-boot:run`

## API Endpoints
- **Base URL**: `http://localhost:8080/api`
- **Auth**: `/auth/signin`, `/auth/signup`
- **Tasks**: `/tasks` (Requires `Authorization: Bearer <token>` header)

## Troubleshooting
- **'mvn' is not recognized**: If you see this error, you need to add Maven to your system PATH or use the full path to the executable.
  - Command: `& "C:\Program Files\maven\apache-maven-3.9.12\bin\mvn" spring-boot:run`
