package com.ems.service;

import com.ems.dto.EmployeePerformanceSummaryResponse;
import com.ems.dto.PerformanceAnalyticsResponse;
import com.ems.dto.PerformanceAnalyticsResponse.CategoryAverages;
import com.ems.dto.PerformanceAnalyticsResponse.DepartmentDistributionItem;
import com.ems.dto.PerformanceAnalyticsResponse.DepartmentPerformanceItem;
import com.ems.dto.PerformanceAnalyticsResponse.EmployeeComparisonItem;
import com.ems.dto.PerformanceAnalyticsResponse.MonthlyTrendItem;
import com.ems.dto.PerformanceReviewRequest;
import com.ems.dto.PerformanceReviewResponse;
import com.ems.entity.Employee;
import com.ems.entity.EmployeePerformance;
import com.ems.entity.EmploymentStatus;
import com.ems.exception.ResourceNotFoundException;
import com.ems.repository.EmployeePerformanceRepository;
import com.ems.repository.EmployeeRepository;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PerformanceServiceImpl implements PerformanceService {

    private static final DateTimeFormatter MONTH_FORMAT = DateTimeFormatter.ofPattern("yyyy-MM");

    private final EmployeePerformanceRepository performanceRepository;
    private final EmployeeRepository employeeRepository;

    public PerformanceServiceImpl(
            EmployeePerformanceRepository performanceRepository,
            EmployeeRepository employeeRepository) {
        this.performanceRepository = performanceRepository;
        this.employeeRepository = employeeRepository;
    }

    @Override
    @Transactional
    public PerformanceReviewResponse submitReview(PerformanceReviewRequest request) {
        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Employee not found with id: " + request.getEmployeeId()));

        double overallScore = round2(
                request.getTaskCompletionScore() * 0.30
                        + request.getWorkQualityScore() * 0.30
                        + request.getProductivityScore() * 0.20
                        + request.getCommunicationScore() * 0.10
                        + request.getTeamworkScore() * 0.10
        );
        double rating = round2(overallScore / 20.0);

        EmployeePerformance review = new EmployeePerformance();
        review.setEmployee(employee);
        review.setReviewPeriod(request.getReviewPeriod().trim());
        review.setTaskCompletionScore(request.getTaskCompletionScore());
        review.setWorkQualityScore(request.getWorkQualityScore());
        review.setProductivityScore(request.getProductivityScore());
        review.setCommunicationScore(request.getCommunicationScore());
        review.setTeamworkScore(request.getTeamworkScore());
        review.setOverallScore(overallScore);
        review.setRating(rating);
        review.setManagerFeedback(
                request.getManagerFeedback() != null ? request.getManagerFeedback().trim() : null);
        review.setReviewDate(request.getReviewDate());

        EmployeePerformance saved = performanceRepository.save(review);
        return toResponse(saved);
    }

    @Override
    public EmployeePerformanceSummaryResponse getEmployeePerformance(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + employeeId));

        List<EmployeePerformance> reviews =
                performanceRepository.findByEmployeeIdOrderByReviewDateAscCreatedAtAsc(employeeId);

        if (reviews.isEmpty()) {
            return new EmployeePerformanceSummaryResponse(
                    employee.getId(),
                    employee.getEmployeeId(),
                    employee.getFullName(),
                    employee.getDepartment(),
                    employee.getDesignation(),
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0L,
                    List.of()
            );
        }

        EmployeePerformance latest = reviews.get(reviews.size() - 1);
        double avgScore = round2(reviews.stream().mapToDouble(EmployeePerformance::getOverallScore).average().orElse(0.0));
        double avgRating = round2(reviews.stream().mapToDouble(EmployeePerformance::getRating).average().orElse(0.0));

        return new EmployeePerformanceSummaryResponse(
                employee.getId(),
                employee.getEmployeeId(),
                employee.getFullName(),
                employee.getDepartment(),
                employee.getDesignation(),
                latest.getOverallScore(),
                latest.getRating(),
                avgScore,
                avgRating,
                reviews.size(),
                reviews.stream().map(this::toResponse).toList()
        );
    }

    @Override
    public PerformanceAnalyticsResponse getAnalytics() {
        long totalEmployees = employeeRepository.count();
        long activeEmployees = employeeRepository.countByStatus(EmploymentStatus.ACTIVE);
        long inactiveEmployees = employeeRepository.countByStatus(EmploymentStatus.INACTIVE);

        List<Object[]> deptRows = employeeRepository.countEmployeesByDepartment();
        long totalDepartments = deptRows.size();
        List<DepartmentDistributionItem> departmentDistribution = deptRows.stream()
                .map(row -> {
                    String dept = (String) row[0];
                    long count = ((Number) row[1]).longValue();
                    double pct = totalEmployees > 0 ? round2((count * 100.0) / totalEmployees) : 0.0;
                    return new DepartmentDistributionItem(dept, count, pct);
                })
                .toList();

        List<EmployeePerformance> allReviews = performanceRepository.findAllByOrderByReviewDateDescCreatedAtDesc();
        if (allReviews.isEmpty()) {
            return new PerformanceAnalyticsResponse(
                    totalEmployees,
                    activeEmployees,
                    inactiveEmployees,
                    totalDepartments,
                    0L,
                    0.0,
                    0.0,
                    new CategoryAverages(0.0, 0.0, 0.0, 0.0, 0.0),
                    departmentDistribution,
                    List.of(),
                    List.of(),
                    List.of()
            );
        }

        double avgScore = round2(allReviews.stream().mapToDouble(EmployeePerformance::getOverallScore).average().orElse(0.0));
        double avgRating = round2(allReviews.stream().mapToDouble(EmployeePerformance::getRating).average().orElse(0.0));

        CategoryAverages categoryAverages = new CategoryAverages(
                round2(allReviews.stream().mapToInt(EmployeePerformance::getTaskCompletionScore).average().orElse(0.0)),
                round2(allReviews.stream().mapToInt(EmployeePerformance::getWorkQualityScore).average().orElse(0.0)),
                round2(allReviews.stream().mapToInt(EmployeePerformance::getProductivityScore).average().orElse(0.0)),
                round2(allReviews.stream().mapToInt(EmployeePerformance::getCommunicationScore).average().orElse(0.0)),
                round2(allReviews.stream().mapToInt(EmployeePerformance::getTeamworkScore).average().orElse(0.0))
        );

        List<EmployeeComparisonItem> topPerformers = buildEmployeeComparisons(allReviews, null)
                .stream()
                .limit(5)
                .toList();

        List<DepartmentPerformanceItem> departmentPerformance = buildDepartmentPerformance(allReviews);
        List<MonthlyTrendItem> monthlyTrends = buildMonthlyTrends(allReviews);

        return new PerformanceAnalyticsResponse(
                totalEmployees,
                activeEmployees,
                inactiveEmployees,
                totalDepartments,
                allReviews.size(),
                avgScore,
                avgRating,
                categoryAverages,
                departmentDistribution,
                topPerformers,
                departmentPerformance,
                monthlyTrends
        );
    }

    @Override
    public List<DepartmentPerformanceItem> getDepartmentPerformance() {
        List<EmployeePerformance> allReviews = performanceRepository.findAllByOrderByReviewDateDescCreatedAtDesc();
        return buildDepartmentPerformance(allReviews);
    }

    @Override
    public List<EmployeeComparisonItem> compareEmployees(List<Long> employeeIds) {
        List<EmployeePerformance> allReviews = performanceRepository.findAllByOrderByReviewDateDescCreatedAtDesc();
        return buildEmployeeComparisons(allReviews, employeeIds);
    }

    private List<EmployeeComparisonItem> buildEmployeeComparisons(
            List<EmployeePerformance> reviews,
            List<Long> filterEmployeeIds) {
        Map<Long, List<EmployeePerformance>> byEmployee = reviews.stream()
                .filter(r -> filterEmployeeIds == null || filterEmployeeIds.isEmpty()
                        || filterEmployeeIds.contains(r.getEmployee().getId()))
                .collect(Collectors.groupingBy(
                        r -> r.getEmployee().getId(),
                        LinkedHashMap::new,
                        Collectors.toList()));

        return byEmployee.values().stream()
                .map(empReviews -> {
                    Employee emp = empReviews.get(0).getEmployee();
                    double avgScore = round2(empReviews.stream()
                            .mapToDouble(EmployeePerformance::getOverallScore).average().orElse(0.0));
                    double avgRating = round2(empReviews.stream()
                            .mapToDouble(EmployeePerformance::getRating).average().orElse(0.0));
                    return new EmployeeComparisonItem(
                            emp.getId(),
                            emp.getEmployeeId(),
                            emp.getFullName(),
                            emp.getDepartment(),
                            avgScore,
                            avgRating,
                            empReviews.size()
                    );
                })
                .sorted(Comparator.comparingDouble(EmployeeComparisonItem::averageScore).reversed())
                .toList();
    }

    private List<DepartmentPerformanceItem> buildDepartmentPerformance(List<EmployeePerformance> reviews) {
        Map<String, List<EmployeePerformance>> byDept = reviews.stream()
                .collect(Collectors.groupingBy(
                        r -> r.getEmployee().getDepartment(),
                        TreeMap::new,
                        Collectors.toList()));

        return byDept.entrySet().stream()
                .map(entry -> {
                    List<EmployeePerformance> deptReviews = entry.getValue();
                    double avgScore = round2(deptReviews.stream()
                            .mapToDouble(EmployeePerformance::getOverallScore).average().orElse(0.0));
                    double avgRating = round2(deptReviews.stream()
                            .mapToDouble(EmployeePerformance::getRating).average().orElse(0.0));
                    return new DepartmentPerformanceItem(
                            entry.getKey(),
                            avgScore,
                            avgRating,
                            deptReviews.size()
                    );
                })
                .toList();
    }

    private List<MonthlyTrendItem> buildMonthlyTrends(List<EmployeePerformance> reviews) {
        Map<String, List<EmployeePerformance>> byMonth = reviews.stream()
                .collect(Collectors.groupingBy(
                        r -> r.getReviewDate().format(MONTH_FORMAT),
                        TreeMap::new,
                        Collectors.toList()));

        return byMonth.entrySet().stream()
                .map(entry -> {
                    List<EmployeePerformance> monthReviews = entry.getValue();
                    double avgScore = round2(monthReviews.stream()
                            .mapToDouble(EmployeePerformance::getOverallScore).average().orElse(0.0));
                    double avgRating = round2(monthReviews.stream()
                            .mapToDouble(EmployeePerformance::getRating).average().orElse(0.0));
                    return new MonthlyTrendItem(
                            entry.getKey(),
                            avgScore,
                            avgRating,
                            monthReviews.size()
                    );
                })
                .toList();
    }

    private PerformanceReviewResponse toResponse(EmployeePerformance review) {
        Employee emp = review.getEmployee();
        return new PerformanceReviewResponse(
                review.getId(),
                emp.getId(),
                emp.getEmployeeId(),
                emp.getFullName(),
                emp.getDepartment(),
                review.getReviewPeriod(),
                review.getTaskCompletionScore(),
                review.getWorkQualityScore(),
                review.getProductivityScore(),
                review.getCommunicationScore(),
                review.getTeamworkScore(),
                review.getOverallScore(),
                review.getRating(),
                review.getManagerFeedback(),
                review.getReviewDate(),
                review.getCreatedAt()
        );
    }

    private double round2(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}

