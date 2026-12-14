package com.ems.controller;

import com.ems.dto.EmployeePerformanceSummaryResponse;
import com.ems.dto.PerformanceAnalyticsResponse;
import com.ems.dto.PerformanceAnalyticsResponse.DepartmentPerformanceItem;
import com.ems.dto.PerformanceAnalyticsResponse.EmployeeComparisonItem;
import com.ems.dto.PerformanceReviewRequest;
import com.ems.dto.PerformanceReviewResponse;
import com.ems.service.PerformanceService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/performance")
@CrossOrigin(originPatterns = "*")
public class PerformanceController {

    private final PerformanceService performanceService;

    public PerformanceController(PerformanceService performanceService) {
        this.performanceService = performanceService;
    }

    @PostMapping("/reviews")
    public ResponseEntity<PerformanceReviewResponse> submitReview(
            @Valid @RequestBody PerformanceReviewRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(performanceService.submitReview(request));
    }

    @GetMapping("/employees/{employeeId}")
    public ResponseEntity<EmployeePerformanceSummaryResponse> getEmployeePerformance(
            @PathVariable Long employeeId) {
        return ResponseEntity.ok(performanceService.getEmployeePerformance(employeeId));
    }

    @GetMapping("/analytics")
    public ResponseEntity<PerformanceAnalyticsResponse> getAnalytics() {
        return ResponseEntity.ok(performanceService.getAnalytics());
    }

    @GetMapping("/departments")
    public ResponseEntity<List<DepartmentPerformanceItem>> getDepartmentPerformance() {
        return ResponseEntity.ok(performanceService.getDepartmentPerformance());
    }

    @GetMapping("/compare")
    public ResponseEntity<List<EmployeeComparisonItem>> compareEmployees(
            @RequestParam(required = false) List<Long> employeeIds) {
        return ResponseEntity.ok(performanceService.compareEmployees(employeeIds));
    }
}

