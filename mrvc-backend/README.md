# MRVC PMIS Backend

Java Spring Boot backend for the MRVC PMIS React + Vite frontend.

## Base package

`com.mrvc.mrvcbackend`

## Package structure

```text
com.mrvc.mrvcbackend
├── config
├── controller
├── dto
├── entity
├── repo
└── services
```

## Requirements
- JDK 21
- Maven 3.6.3+

## Run
```bash
mvn spring-boot:run
```

The API runs at `http://localhost:8080`.

## Health endpoint
`GET http://localhost:8080/api/health`

CORS permits the Vite development origin `http://localhost:5173` for `/api/**`.

No database driver, ORM, or database configuration is included yet.
