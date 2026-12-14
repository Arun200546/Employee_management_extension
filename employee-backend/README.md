# Employee Backend

Java 21 + Spring Boot 3.5.10 REST API backed by MySQL 8 (`employee_management_db` on port `3500`).

For full project documentation, see the [root README](../README.md).

## Environment Variables

| Variable | Description | Default |
| :--- | :--- | :--- |
| `DB_URL` | MySQL JDBC URL | `jdbc:mysql://localhost:3500/employee_management_db?...` |
| `DB_USERNAME` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | *(empty)* |
| `SERVER_PORT` | HTTP server port | `8080` |
| `APP_SEED_DEMO` | Enable one-time demo dataset seeding | `false` |

## Run & Test

```powershell
.\mvnw.cmd test             # Run unit & integration tests (isolated H2 in-memory DB)
.\mvnw.cmd spring-boot:run  # Start the backend on http://localhost:8080
```

