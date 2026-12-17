# Employee Management System

A web-based application for managing employee information and tracking
employee performance.

## Live Website

https://employee-hub-system.vercel.app/

## Features

- View employee records
- Add, update, search, and delete employee details
- View employee statistics
- Add and view employee performance reviews
- View performance analytics
- Compare employee performance

## Technologies Used

- **Frontend:** React, Vite, Tailwind CSS, Axios
- **Backend:** Java, Spring Boot, Spring Data JPA
- **Database:** MySQL
- **Deployment:** Vercel, Render, Railway

## Project Structure

```text
Employee-Management-System/
├── employee-frontend/   # React frontend
└── employee-backend/    # Spring Boot backend
```

## Run Locally

### Prerequisites

- Node.js and npm
- Java 21
- Maven
- MySQL 8

### 1. Clone the repository

```bash
git clone https://github.com/Arun200546/Employee_management_extension.git
cd Employee_management_chrome_extension
```

### 2. Configure the database

Create a MySQL database named `employee_management_db`.

Configure the backend with your local database connection details using
environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

Do not commit passwords or secret values to GitHub.

### 3. Run the backend

```bash
cd employee-backend
mvn spring-boot:run
```

The backend runs at `http://localhost:8080` by default.

### 4. Run the frontend

Open another terminal:

```bash
cd employee-frontend
npm install
```

Create a `.env` file inside `employee-frontend`:

```env
VITE_API_BASE_URL=http://localhost:8080/api/employees
VITE_PERFORMANCE_API_BASE_URL=http://localhost:8080/api/performance
```

Start the frontend:

```bash
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Railway

The frontend communicates with the Spring Boot backend, which stores and
retrieves application data from MySQL.

## Author

**Arun Muthiah P**  
Final Year CSE Student  
Government College of Engineering, Srirangam
