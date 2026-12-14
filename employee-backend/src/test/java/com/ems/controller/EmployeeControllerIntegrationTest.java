package com.ems.controller;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.matchesPattern;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.ems.dto.EmployeeRequest;
import com.ems.entity.Employee;
import com.ems.entity.EmploymentStatus;
import com.ems.repository.EmployeePerformanceRepository;
import com.ems.repository.EmployeeRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class EmployeeControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private EmployeePerformanceRepository performanceRepository;

    @BeforeEach
    void setUp() {
        performanceRepository.deleteAll();
        employeeRepository.deleteAll();
    }

    private EmployeeRequest buildRequest(
            String fullName,
            String email,
            String phone,
            String department,
            String designation,
            EmploymentStatus status) {
        EmployeeRequest request = new EmployeeRequest();
        request.setFullName(fullName);
        request.setEmail(email);
        request.setPhone(phone);
        request.setDepartment(department);
        request.setDesignation(designation);
        request.setSalary(new BigDecimal("85000.00"));
        request.setJoiningDate(LocalDate.of(2024, 3, 1));
        request.setStatus(status);
        return request;
    }

    private Employee saveEmployee(
            String employeeId,
            String fullName,
            String email,
            String department,
            String designation,
            EmploymentStatus status) {
        Employee employee = new Employee();
        employee.setEmployeeId(employeeId);
        employee.setFullName(fullName);
        employee.setEmail(email);
        employee.setPhone("5550199123");
        employee.setDepartment(department);
        employee.setDesignation(designation);
        employee.setSalary(new BigDecimal("85000.00"));
        employee.setJoiningDate(LocalDate.of(2024, 3, 1));
        employee.setStatus(status);
        return employeeRepository.save(employee);
    }

    @Test
    void createEmployee_generatesUniqueEmployeeId_returns201() throws Exception {
        EmployeeRequest request = buildRequest(
                "John Doe", "john@example.com", "9876543210", "Development", "Software Developer", EmploymentStatus.ACTIVE);

        mockMvc.perform(post("/api/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.employeeId", matchesPattern("^EMP-\\d{6}$")))
                .andExpect(jsonPath("$.fullName", is("John Doe")))
                .andExpect(jsonPath("$.email", is("john@example.com")))
                .andExpect(jsonPath("$.status", is("ACTIVE")));
    }

    @Test
    void createEmployee_duplicateEmail_returns409() throws Exception {
        saveEmployee("EMP-000102", "Jane Smith", "jane@example.com", "Human Resources", "HR Executive", EmploymentStatus.ACTIVE);
        EmployeeRequest duplicate = buildRequest(
                "Other Person", "jane@example.com", "9876543211", "Human Resources", "HR Executive", EmploymentStatus.ACTIVE);

        mockMvc.perform(post("/api/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(duplicate)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status", is(409)));
    }

    @Test
    void createEmployee_invalidInputs_returns400() throws Exception {
        EmployeeRequest invalid = buildRequest(
                "John123", "not-an-email", "12345abc", "Development", "Software Developer", EmploymentStatus.ACTIVE);
        invalid.setSalary(new BigDecimal("-10"));

        mockMvc.perform(post("/api/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.validationErrors.fullName").exists())
                .andExpect(jsonPath("$.validationErrors.email").exists())
                .andExpect(jsonPath("$.validationErrors.phone").exists())
                .andExpect(jsonPath("$.validationErrors.salary").exists());
    }

    @Test
    void createEmployee_invalidDepartmentOrDesignation_returns400() throws Exception {
        EmployeeRequest invalidDept = buildRequest(
                "Jane Doe", "jane2@example.com", "9876543210", "Unknown", "Software Developer", EmploymentStatus.ACTIVE);

        mockMvc.perform(post("/api/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidDept)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)));

        EmployeeRequest mismatchedDesig = buildRequest(
                "Jane Doe", "jane2@example.com", "9876543210", "Development", "HR Manager", EmploymentStatus.ACTIVE);

        mockMvc.perform(post("/api/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(mismatchedDesig)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)));
    }

    @Test
    void getEmployeeById_andNotFound_returnsExpectedStatus() throws Exception {
        Employee saved = saveEmployee(
                "EMP-000104", "Bob Builder", "bob@example.com", "Operations", "Operations Executive", EmploymentStatus.ACTIVE);

        mockMvc.perform(get("/api/employees/{id}", saved.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.employeeId", is("EMP-000104")));

        mockMvc.perform(get("/api/employees/99999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status", is(404)));
    }

    @Test
    void updateEmployee_preservesEmployeeId_returns200() throws Exception {
        Employee saved = saveEmployee(
                "EMP-000105", "Old Name", "old@example.com", "Sales", "Sales Executive", EmploymentStatus.ACTIVE);
        EmployeeRequest updateRequest = buildRequest(
                "New Name", "new@example.com", "9876543210", "Marketing", "Marketing Manager", EmploymentStatus.INACTIVE);
        updateRequest.setEmployeeId("EMP-TAMPERED");

        mockMvc.perform(put("/api/employees/{id}", saved.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.employeeId", is("EMP-000105")))
                .andExpect(jsonPath("$.fullName", is("New Name")))
                .andExpect(jsonPath("$.department", is("Marketing")))
                .andExpect(jsonPath("$.designation", is("Marketing Manager")))
                .andExpect(jsonPath("$.status", is("INACTIVE")));
    }

    @Test
    void deleteEmployee_returns204() throws Exception {
        Employee saved = saveEmployee(
                "EMP-000106", "Delete Me", "delete@example.com", "IT Support", "IT Support Engineer", EmploymentStatus.ACTIVE);

        mockMvc.perform(delete("/api/employees/{id}", saved.getId()))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/employees/{id}", saved.getId()))
                .andExpect(status().isNotFound());
    }

    @Test
    void searchAndFilterEmployees_returnsMatchingResults() throws Exception {
        saveEmployee("EMP-000201", "Alice Eng", "alice@example.com", "Development", "Software Developer", EmploymentStatus.ACTIVE);
        saveEmployee("EMP-000202", "Bob Eng", "bob@example.com", "Development", "Backend Developer", EmploymentStatus.INACTIVE);
        saveEmployee("EMP-000203", "Carol HR", "carol@example.com", "Human Resources", "HR Executive", EmploymentStatus.ACTIVE);

        mockMvc.perform(get("/api/employees/search").param("keyword", "alice"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].employeeId", is("EMP-000201")));

        mockMvc.perform(get("/api/employees").param("department", "Development"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));

        mockMvc.perform(get("/api/employees").param("status", "INACTIVE"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].employeeId", is("EMP-000202")));

        mockMvc.perform(get("/api/employees")
                        .param("department", "Development")
                        .param("status", "ACTIVE"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].employeeId", is("EMP-000201")));
    }

    @Test
    void getDashboardStats_returnsAggregatedStatistics() throws Exception {
        saveEmployee("EMP-000301", "Emp One", "one@example.com", "Development", "Software Developer", EmploymentStatus.ACTIVE);
        saveEmployee("EMP-000302", "Emp Two", "two@example.com", "Development", "QA Engineer", EmploymentStatus.INACTIVE);
        saveEmployee("EMP-000303", "Emp Three", "three@example.com", "Finance", "Accountant", EmploymentStatus.ACTIVE);

        mockMvc.perform(get("/api/employees/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalEmployees", is(3)))
                .andExpect(jsonPath("$.activeEmployees", is(2)))
                .andExpect(jsonPath("$.inactiveEmployees", is(1)))
                .andExpect(jsonPath("$.departmentCounts.Development", is(2)))
                .andExpect(jsonPath("$.departmentCounts.Finance", is(1)))
                .andExpect(jsonPath("$.recentEmployees", hasSize(3)));
    }
}
