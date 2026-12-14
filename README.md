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

## Screenshots

> Add actual screenshots to a `docs/screenshots/` folder and replace the placeholders below.

- **Dashboard**: `[Screenshot Placeholder – Dashboard]`
- **Employee Management**: `[Screenshot Placeholder – Employee Management]`
- **Add Employee**: `[Screenshot Placeholder – Add Employee]`
- **Performance Analytics**: `[Screenshot Placeholder – Performance Analytics]`
- **Performance Review**: `[Screenshot Placeholder – Performance Review]`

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

## Prerequisites

- **Java**: JDK 21
- **Node.js**: v20+ (tested on v22.17.0) and npm
- **MySQL**: MySQL 8 running on port `3500`
- **Google Chrome**: Desktop browser for loading the unpacked extension

---

## Installation and Setup

### 1. Database Configuration

Create the MySQL database and user (if not already created):

```sql
CREATE DATABASE IF NOT EXISTS employee_management_db;
CREATE USER IF NOT EXISTS 'ems_user'@'localhost' IDENTIFIED BY '<your_db_password>';
GRANT ALL PRIVILEGES ON employee_management_db.* TO 'ems_user'@'localhost';
FLUSH PRIVILEGES;
```

### 2. Backend Setup

Set the required environment variables in Windows PowerShell and start the Spring Boot backend:

```powershell
cd d:\Arun\projects\Employee_management_chrome_extension\employee-backend
$env:DB_URL="jdbc:mysql://localhost:3500/employee_management_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="ems_user"
$env:DB_PASSWORD="<your_db_password>"
.\mvnw.cmd spring-boot:run
```

The backend will start on `http://localhost:8080`.

### 3. Frontend Setup

Build the React frontend into `employee-frontend/dist`:

```powershell
cd d:\Arun\projects\Employee_management_chrome_extension\employee-frontend
npm install
npm run build
```

For local browser development without the extension:

```powershell
npm run dev
```

### 4. Chrome Extension Installation

> **Note:** Both the Spring Boot backend (`http://localhost:8080`) and MySQL (`port 3500`) must be running for the locally installed extension to access employee and performance records.

1. Open Google Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked**.
4. Select the folder:
   `d:\Arun\projects\Employee_management_chrome_extension\employee-frontend\dist`
5. Confirm **Employee Management System** appears in the extensions list.
6. Click the extension icon in the Chrome toolbar to open the dashboard in a new tab.

---

## API Overview

### Employee Endpoints (`/api/employees`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/employees` | Create a new employee (auto-generates `EMP-000001`) |
| `GET` | `/api/employees` | List employees (optional `department`, `status` params) |
| `GET` | `/api/employees/{id}` | Get employee by database ID |
| `PUT` | `/api/employees/{id}` | Update employee (preserves Employee ID) |
| `DELETE` | `/api/employees/{id}` | Delete employee |
| `GET` | `/api/employees/search?keyword=` | Search by ID, name, or email |
| `GET` | `/api/employees/stats` | Dashboard summary statistics |

### Performance Endpoints (`/api/performance`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/performance/reviews` | Submit a weighted performance review |
| `GET` | `/api/performance/employees/{employeeId}` | Get employee performance summary & history |
| `GET` | `/api/performance/analytics` | Get organization-wide analytics & chart data |
| `GET` | `/api/performance/departments` | Get department-wise performance averages |
| `GET` | `/api/performance/compare` | Compare employee performance scores |

---

## Demo Dataset Information

A controlled, idempotent seeder (`DemoDataSeeder`) is included for development/demo use. It is disabled by default (`app.seed.demo=false`) and inserts **12 demo employees** (marked with `is_demo=true` and a `DEMO` badge in the UI) and **29 performance reviews** when enabled once:

```powershell
$env:APP_SEED_DEMO="true"
.\mvnw.cmd spring-boot:run
```

Reset `$env:APP_SEED_DEMO="false"` before normal restarts.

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

`https://your-project-deployment-url.example.com`

> **Deployment URL:** Placeholder link. Replace this URL with the actual deployment address once the application is deployed.

---

## License

This project is licensed for educational and portfolio demonstration purposes.

