package com.ems.controller;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.ems.dto.PerformanceReviewRequest;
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
class PerformanceControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private EmployeePerformanceRepository performanceRepository;

    private Employee emp1;
    private Employee emp2;

    @BeforeEach
    void setUp() {
        performanceRepository.deleteAll();
        employeeRepository.deleteAll();

        emp1 = createEmployee("PERF-001", "Alice Perf", "alice.perf@example.com", "Engineering");
        emp2 = createEmployee("PERF-002", "Bob Perf", "bob.perf@example.com", "Sales");
    }

    private Employee createEmployee(String code, String name, String email, String dept) {
        Employee e = new Employee();
        e.setEmployeeId(code);
        e.setFullName(name);
        e.setEmail(email);
        e.setPhone("+1-555-0100");
        e.setDepartment(dept);
        e.setDesignation("Specialist");
        e.setSalary(new BigDecimal("80000.00"));
        e.setJoiningDate(LocalDate.of(2024, 1, 1));
        e.setStatus(EmploymentStatus.ACTIVE);
        return employeeRepository.save(e);
    }

    private PerformanceReviewRequest buildReview(Long empId, String period, int task, int quality, int prod, int comm, int team, LocalDate date) {
        PerformanceReviewRequest req = new PerformanceReviewRequest();
        req.setEmployeeId(empId);
        req.setReviewPeriod(period);
        req.setTaskCompletionScore(task);
        req.setWorkQualityScore(quality);
        req.setProductivityScore(prod);
        req.setCommunicationScore(comm);
        req.setTeamworkScore(team);
        req.setManagerFeedback("Solid performance");
        req.setReviewDate(date);
        return req;
    }

    @Test
    void getAnalytics_whenNoReviews_returnsEmptyState() throws Exception {
        mockMvc.perform(get("/api/performance/analytics"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalReviews", is(0)))
                .andExpect(jsonPath("$.averageOverallScore", is(0.0)))
                .andExpect(jsonPath("$.topPerformers", hasSize(0)))
                .andExpect(jsonPath("$.departmentPerformance", hasSize(0)))
                .andExpect(jsonPath("$.monthlyTrends", hasSize(0)));
    }

    @Test
    void submitReview_calculatesWeightedScoreAndPreservesHistory() throws Exception {
        // 90*0.3 + 80*0.3 + 85*0.2 + 70*0.1 + 90*0.1 = 27 + 24 + 17 + 7 + 9 = 84.0 -> rating 4.2
        PerformanceReviewRequest req1 = buildReview(emp1.getId(), "2026-Q3", 90, 80, 85, 70, 90, LocalDate.of(2026, 9, 30));
        PerformanceReviewRequest req2 = buildReview(emp1.getId(), "2026-Q4", 100, 90, 90, 80, 90, LocalDate.of(2026, 12, 10));

        mockMvc.perform(post("/api/performance/reviews")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req1)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.overallScore", is(84.0)))
                .andExpect(jsonPath("$.rating", is(4.2)));

        mockMvc.perform(post("/api/performance/reviews")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req2)))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/api/performance/employees/{id}", emp1.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.reviewCount", is(2)))
                .andExpect(jsonPath("$.reviews", hasSize(2)));
    }

    @Test
    void submitReview_invalidScore_returns400() throws Exception {
        PerformanceReviewRequest invalid = buildReview(emp1.getId(), "2026-Q4", 105, -1, 80, 80, 80, LocalDate.of(2026, 12, 10));

        mockMvc.perform(post("/api/performance/reviews")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.validationErrors.taskCompletionScore").exists())
                .andExpect(jsonPath("$.validationErrors.workQualityScore").exists());
    }

    @Test
    void analyticsDepartmentsAndCompare_returnAggregatedData() throws Exception {
        mockMvc.perform(post("/api/performance/reviews")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                buildReview(emp1.getId(), "2026-Q4", 90, 90, 90, 90, 90, LocalDate.of(2026, 12, 5)))))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/api/performance/reviews")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                buildReview(emp2.getId(), "2026-Q4", 70, 70, 70, 70, 70, LocalDate.of(2026, 12, 6)))))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/api/performance/analytics"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalReviews", is(2)))
                .andExpect(jsonPath("$.averageOverallScore", is(80.0)))
                .andExpect(jsonPath("$.topPerformers", hasSize(2)))
                .andExpect(jsonPath("$.topPerformers[0].employeeCode", is("PERF-001")))
                .andExpect(jsonPath("$.departmentPerformance", hasSize(2)))
                .andExpect(jsonPath("$.monthlyTrends", hasSize(1)));

        mockMvc.perform(get("/api/performance/compare"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));
    }
}

