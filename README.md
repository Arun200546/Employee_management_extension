# Employee Management System – Chrome Extension

## Project Overview

The Employee Management System is a web-based employee administration application packaged as a Google Chrome Extension. It helps organizations manage employee information, maintain employee records, track performance reviews and visualize workforce performance through an analytics dashboard.

The application uses React for the frontend, Spring Boot for backend REST APIs and MySQL for persistent data storage.

The Chrome Extension provides convenient access to the employee management dashboard directly from the Chrome browser.

---

## Key Features

### Employee Management
- Add employees with automatic unique ID generation (`EMP-000001`, `EMP-000002`, etc.)
- View employee records and detailed employee modal
- Edit employee information (with read-only Employee ID)
- Delete employees with confirmation dialog
- Search employees by Employee ID, full name, or email
- Filter by department and employment status (`ACTIVE` / `INACTIVE`)
- Strict frontend and backend validation (letters-only names, valid email, 10-digit phone, positive salary, department-dependent designations)

### Performance Management
- Add employee performance reviews
- Interactive 1–5 star rating system across five weighted categories:
  - **Task Completion** (30%)
  - **Work Quality** (30%)
  - **Productivity** (20%)
  - **Communication** (10%)
  - **Teamwork** (10%)
- Automatic weighted overall performance score (out of 100) and rating (out of 5)
- Monthly Review and Quarterly Review options
- Optional manager comments
- Preserved historical performance records per employee

### Performance Analytics
- KPI dashboard (Total Employees, Active Employees, Inactive Employees, Total Departments, Average Performance Rating, Total Performance Reviews)
- Monthly performance trend (Line Chart)
- Department distribution (Pie Chart)
- Employee performance comparison (Horizontal Bar Chart)
- Active vs Inactive employee distribution (Donut Chart)
- Performance category averages (Radar Chart)
- Department average performance comparison (Bar Chart)

### Chrome Extension
- Manifest V3 (`manifest_version: 3`)
- Opens the full dashboard in a new Chrome tab on toolbar icon click (no popup)
- Prevents duplicate dashboard tabs by focusing an already-open tab
- Communicates with the local Spring Boot backend (`http://localhost:8080`)

---



## Technology Stack

### Frontend
- React `^19.1.0`
- Vite `^6.3.5`
- JavaScript (ES Modules)
- Tailwind CSS `^4.3.5` (`@tailwindcss/vite`)
- Axios `^1.22.0`
- React Router (`react-router-dom` `^7.18.7`, using `HashRouter` for extension compatibility)
- Lucide React `^1.91.0`
- Custom SVG/CSS charts (`PerformanceCharts.jsx`)

### Backend
- Java `21`
- Spring Boot `3.5.10`
- Spring Data JPA & Hibernate
- Spring Boot Validation (Bean Validation)
- Maven (`mvnw.cmd` wrapper included)
- REST APIs (`@RestController`, `@RestControllerAdvice`)

### Database
- MySQL `8` (`employee_management_db` on port `3500`)
- H2 in-memory database (isolated `test` scope for automated tests)

### Extension
- Google Chrome Extension (Manifest V3)

---

## System Architecture

```text
+----------------------------------+       HTTP / JSON        +-----------------------------------+       JDBC        +----------------------+
|  Chrome Extension (Manifest V3)  | -----------------------> |  Spring Boot 3.5.10 REST API      | ----------------> |  MySQL 8             |
|  React 19 + Vite 6 + Tailwind 4  |   http://localhost:8080  |  /api/employees & /api/performance|   Port 3500       |  employee_management |
+----------------------------------+                          +-----------------------------------+                   +----------------------+
```

---

## Project Folder Structure

```text
Employee_management_chrome_extension/
├── employee-backend/
│   ├── src/main/java/com/ems/
│   │   ├── controller/       # EmployeeController, PerformanceController
│   │   ├── dto/              # Request/Response & Analytics DTOs
│   │   ├── entity/           # Employee, EmployeePerformance, EmployeeIdSequence, EmploymentStatus
│   │   ├── exception/        # GlobalExceptionHandler, ApiErrorResponse, custom exceptions
│   │   ├── repository/       # JPA repositories
│   │   ├── seed/             # DemoDataSeeder (controlled via app.seed.demo=true)
│   │   ├── service/          # EmployeeServiceImpl, PerformanceServiceImpl
│   │   └── validation/       # DepartmentCatalog
│   ├── src/main/resources/application.properties
│   └── src/test/             # Unit & integration tests (H2)
├── employee-frontend/
│   ├── public/
│   │   ├── manifest.json     # Chrome Extension Manifest V3
│   │   ├── background.js     # Service worker for tab management
│   │   └── icons/            # icon16.png, icon32.png, icon48.png, icon128.png
│   ├── src/
│   │   ├── components/       # Layout, EmployeeForm, StarRatingInput, charts/, ui/
│   │   ├── constants/        # departments.js
│   │   ├── pages/            # Dashboard, Employees, Add/Edit Employee, Performance, Settings
│   │   └── services/         # employeeApi.js, performanceApi.js
│   ├── dist/                 # Production Chrome Extension bundle
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---


## Future Enhancements

- Export employee and performance reports to CSV/PDF
- Role-based access control and authentication
- Bulk employee import
- Custom review period templates

---

## Author Information

**Author:** Arun Muthiah P.  
**Education:** Final Year – B.E. Computer Science and Engineering  
**Institution:** Government College of Engineering, Srirangam

---

## Deployment Link

`https://employee-management-extension.vercel.app/`

## License

This project is licensed for educational and portfolio demonstration purposes.

