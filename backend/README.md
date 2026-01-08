# Backend Project Structure (Spring Boot)

## Root Files
- **pom.xml**: The Maven configuration file. Lists all dependencies (Spring Web, JPA, Security, PostgreSQL, JWT, Flyway, etc.) and build plugins.
- **checkstyle.xml**: (Optional) Code style configuration if present.
- **mvnw / mvnw.cmd**: Maven Wrapper scripts to run Maven without installing it globally.

## Source Code (`src/main/java/com/example/taskflow`)
- **TaskFlowApplication.java**: The main entry point. Use this to start the Spring Boot application.

### `config` / `security`
- **WebSecurityConfig.java**: Defines security rules (which endpoints are public vs protected) and configures the JWT filter.
- **jwt/**:
    - **JwtUtils.java**: Generates and validates JWT tokens.
    - **AuthTokenFilter.java**: Intercepts HTTP requests to check for a valid JWT token in the header.
    - **AuthEntryPointJwt.java**: Handles "401 Unauthorized" errors.
- **services/UserDetailsServiceImpl.java**: Loads user data from the database for authentication.

### `controller`
- **AuthController.java**: Handles `/api/auth/signin` and `/api/auth/signup` endpoints.
- **TaskController.java**: Handles `/api/tasks` (GET, POST, PUT, DELETE) endpoints.

### `entity`
- **User.java**: Represents the `users` table in the database.
- **Task.java**: Represents the `tasks` table.

### `repository`
- **UserRepository.java**: Interface for database operations on Users (findByUsername, etc.).
- **TaskRepository.java**: Interface for database operations on Tasks.

### `payload`
- **request/**: DTOs (Data Transfer Objects) for incoming requests (LoginRequest, SignupRequest, TaskRequest).
- **response/**: DTOs for outgoing responses (JwtResponse, MessageResponse).

## Resources (`src/main/resources`)
- **application.properties**: Configuration for Database URL, Username, Password, Flyway, and Server Port.
- **db/migration/**: SQL scripts managed by Flyway.
    - **V1__init.sql**: The initial script that creates the `users` and `tasks` tables.
