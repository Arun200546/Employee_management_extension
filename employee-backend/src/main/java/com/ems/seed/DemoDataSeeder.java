package com.ems.seed;

import com.ems.dto.EmployeeRequest;
import com.ems.dto.EmployeeResponse;
import com.ems.dto.PerformanceReviewRequest;
import com.ems.entity.Employee;
import com.ems.entity.EmploymentStatus;
import com.ems.repository.EmployeePerformanceRepository;
import com.ems.repository.EmployeeRepository;
import com.ems.service.EmployeeService;
import com.ems.service.PerformanceService;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@ConditionalOnProperty(name = "app.seed.demo", havingValue = "true")
public class DemoDataSeeder implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;
    private final EmployeePerformanceRepository performanceRepository;
    private final EmployeeService employeeService;
    private final PerformanceService performanceService;

    public DemoDataSeeder(
            EmployeeRepository employeeRepository,
            EmployeePerformanceRepository performanceRepository,
            EmployeeService employeeService,
            PerformanceService performanceService) {
        this.employeeRepository = employeeRepository;
        this.performanceRepository = performanceRepository;
        this.employeeService = employeeService;
        this.performanceService = performanceService;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seedDemoData();
    }

    public void seedDemoData() {
        List<DemoEmployeeSpec> specs = List.of(
                new DemoEmployeeSpec("Aarav Sharma", "aarav.sharma@demo.ems.local", "9876543201",
                        "Development", "Software Developer", "92000.00", "2024-02-10", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 5, 4, 4, 4, 5, "2026-08-28", "Strong backend delivery."),
                                new ReviewSpec("Monthly Review", 5, 5, 4, 4, 5, "2026-10-29", "Consistent code quality."),
                                new ReviewSpec("Quarterly Review", 5, 5, 5, 4, 5, "2026-12-10", "Exceeded Q4 sprint goals.")
                        )),
                new DemoEmployeeSpec("Priya Nair", "priya.nair@demo.ems.local", "9876543202",
                        "Development", "Frontend Developer", "88000.00", "2024-04-15", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 4, 5, 4, 5, 4, "2026-07-30", "Polished UI components."),
                                new ReviewSpec("Monthly Review", 4, 4, 5, 5, 5, "2026-09-28", "Great cross-team collaboration."),
                                new ReviewSpec("Quarterly Review", 5, 5, 4, 5, 5, "2026-12-08", "Delivered analytics dashboard.")
                        )),
                new DemoEmployeeSpec("Rohan Verma", "rohan.verma@demo.ems.local", "9876543203",
                        "Development", "Full Stack Developer", "98000.00", "2023-11-01", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 4, 4, 4, 3, 4, "2026-08-25", "Solid API integration."),
                                new ReviewSpec("Quarterly Review", 5, 4, 5, 4, 4, "2026-11-26", "High ownership on releases.")
                        )),
                new DemoEmployeeSpec("Sneha Patel", "sneha.patel@demo.ems.local", "9876543204",
                        "Testing / QA", "QA Engineer", "74000.00", "2024-06-03", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 4, 5, 4, 4, 5, "2026-07-29", "Thorough regression coverage."),
                                new ReviewSpec("Monthly Review", 5, 5, 4, 4, 4, "2026-09-29", "Caught critical edge cases."),
                                new ReviewSpec("Quarterly Review", 5, 5, 5, 5, 5, "2026-12-09", "Zero escaped defects.")
                        )),
                new DemoEmployeeSpec("Vikram Joshi", "vikram.joshi@demo.ems.local", "9876543205",
                        "Testing / QA", "Automation Tester", "79000.00", "2024-08-19", EmploymentStatus.INACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 3, 4, 3, 3, 4, "2026-08-27", "Expanded CI test suite."),
                                new ReviewSpec("Monthly Review", 4, 4, 4, 3, 4, "2026-10-27", "Improved test stability.")
                        )),
                new DemoEmployeeSpec("Meera Krishnan", "meera.krishnan@demo.ems.local", "9876543206",
                        "Human Resources", "HR Manager", "86000.00", "2023-05-12", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 4, 4, 4, 5, 5, "2026-07-28", "Smooth onboarding cycles."),
                                new ReviewSpec("Quarterly Review", 5, 4, 4, 5, 5, "2026-11-28", "Strong employee engagement.")
                        )),
                new DemoEmployeeSpec("Karthik Rao", "karthik.rao@demo.ems.local", "9876543207",
                        "Finance", "Financial Analyst", "82000.00", "2024-01-22", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 4, 5, 4, 4, 4, "2026-08-29", "Accurate quarterly forecasts."),
                                new ReviewSpec("Monthly Review", 5, 5, 4, 4, 4, "2026-10-30", "Streamlined audit reports."),
                                new ReviewSpec("Quarterly Review", 5, 5, 5, 4, 4, "2026-12-11", "Delivered budget ahead of schedule.")
                        )),
                new DemoEmployeeSpec("Ananya Das", "ananya.das@demo.ems.local", "9876543208",
                        "Marketing", "Digital Marketing Specialist", "72000.00", "2024-09-09", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 4, 4, 4, 5, 4, "2026-09-25", "Strong campaign CTR."),
                                new ReviewSpec("Quarterly Review", 4, 5, 4, 5, 5, "2026-12-05", "Grew organic leads by 22%.")
                        )),
                new DemoEmployeeSpec("Siddharth Mehta", "siddharth.mehta@demo.ems.local", "9876543209",
                        "Sales", "Business Development Executive", "76000.00", "2024-03-14", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 3, 4, 4, 5, 4, "2026-07-27", "Healthy pipeline growth."),
                                new ReviewSpec("Monthly Review", 4, 4, 5, 5, 4, "2026-09-30", "Closed two enterprise accounts."),
                                new ReviewSpec("Quarterly Review", 5, 4, 5, 5, 5, "2026-12-07", "Top Q4 quota attainment.")
                        )),
                new DemoEmployeeSpec("Divya Menon", "divya.menon@demo.ems.local", "9876543210",
                        "Operations", "Operations Manager", "91000.00", "2023-07-04", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 4, 5, 4, 4, 5, "2026-08-26", "Reduced SLA turnaround."),
                                new ReviewSpec("Quarterly Review", 5, 5, 5, 4, 5, "2026-11-29", "Excellent vendor coordination.")
                        )),
                new DemoEmployeeSpec("Arjun Kulkarni", "arjun.kulkarni@demo.ems.local", "9876543211",
                        "IT Support", "IT Support Engineer", "65000.00", "2024-10-01", EmploymentStatus.ACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 4, 4, 4, 4, 4, "2026-09-26", "Fast ticket resolution."),
                                new ReviewSpec("Quarterly Review", 4, 4, 5, 4, 5, "2026-12-06", "High internal CSAT.")
                        )),
                new DemoEmployeeSpec("Neha Kapoor", "neha.kapoor@demo.ems.local", "9876543212",
                        "IT Support", "System Administrator", "78000.00", "2024-05-18", EmploymentStatus.INACTIVE,
                        List.of(
                                new ReviewSpec("Monthly Review", 3, 4, 3, 4, 4, "2026-07-25", "Maintained server uptime."),
                                new ReviewSpec("Monthly Review", 4, 4, 4, 4, 4, "2026-10-28", "Completed security patching.")
                        ))
        );

        for (DemoEmployeeSpec spec : specs) {
            if (employeeRepository.existsByEmailIgnoreCase(spec.email())) {
                continue;
            }

            EmployeeRequest req = new EmployeeRequest();
            req.setFullName(spec.fullName());
            req.setEmail(spec.email());
            req.setPhone(spec.phone());
            req.setDepartment(spec.department());
            req.setDesignation(spec.designation());
            req.setSalary(new BigDecimal(spec.salary()));
            req.setJoiningDate(LocalDate.parse(spec.joiningDate()));
            req.setStatus(spec.status());

            EmployeeResponse created = employeeService.createEmployee(req);
            Employee entity = employeeRepository.findById(created.getId()).orElseThrow();
            entity.setDemo(true);
            employeeRepository.save(entity);

            if (performanceRepository.findByEmployeeIdOrderByReviewDateAscCreatedAtAsc(entity.getId()).isEmpty()) {
                for (ReviewSpec r : spec.reviews()) {
                    PerformanceReviewRequest reviewReq = new PerformanceReviewRequest();
                    reviewReq.setEmployeeId(entity.getId());
                    reviewReq.setReviewPeriod(r.period());
                    reviewReq.setTaskCompletionScore(r.task() * 20);
                    reviewReq.setWorkQualityScore(r.quality() * 20);
                    reviewReq.setProductivityScore(r.productivity() * 20);
                    reviewReq.setCommunicationScore(r.communication() * 20);
                    reviewReq.setTeamworkScore(r.teamwork() * 20);
                    reviewReq.setManagerFeedback(r.feedback());
                    reviewReq.setReviewDate(LocalDate.parse(r.date()));
                    performanceService.submitReview(reviewReq);
                }
            }
        }
    }

    private record DemoEmployeeSpec(
            String fullName,
            String email,
            String phone,
            String department,
            String designation,
            String salary,
            String joiningDate,
            EmploymentStatus status,
            List<ReviewSpec> reviews) {
    }

    private record ReviewSpec(
            String period,
            int task,
            int quality,
            int productivity,
            int communication,
            int teamwork,
            String date,
            String feedback) {
    }
}

