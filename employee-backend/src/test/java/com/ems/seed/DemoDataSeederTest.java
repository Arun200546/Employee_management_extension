package com.ems.seed;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.ems.repository.EmployeePerformanceRepository;
import com.ems.repository.EmployeeRepository;
import com.ems.service.EmployeeService;
import com.ems.service.PerformanceService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class DemoDataSeederTest {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private EmployeePerformanceRepository performanceRepository;

    @Autowired
    private EmployeeService employeeService;

    @Autowired
    private PerformanceService performanceService;

    private DemoDataSeeder seeder;

    @BeforeEach
    void setUp() {
        performanceRepository.deleteAll();
        employeeRepository.deleteAll();
        seeder = new DemoDataSeeder(
                employeeRepository, performanceRepository, employeeService, performanceService);
    }

    @Test
    void seedDemoData_inserts12EmployeesAndReviews_andIsIdempotent() {
        seeder.seedDemoData();

        long firstEmpCount = employeeRepository.count();
        long firstReviewCount = performanceRepository.count();

        assertEquals(12L, firstEmpCount);
        assertEquals(29L, firstReviewCount);
        assertTrue(employeeRepository.findAll().stream().allMatch(e -> Boolean.TRUE.equals(e.getDemo())));

        // Re-running must not create duplicates
        seeder.seedDemoData();
        assertEquals(12L, employeeRepository.count());
        assertEquals(29L, performanceRepository.count());
    }
}

