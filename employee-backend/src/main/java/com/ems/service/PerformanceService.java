package com.ems.service;

import com.ems.dto.EmployeePerformanceSummaryResponse;
import com.ems.dto.PerformanceAnalyticsResponse;
import com.ems.dto.PerformanceAnalyticsResponse.DepartmentPerformanceItem;
import com.ems.dto.PerformanceAnalyticsResponse.EmployeeComparisonItem;
import com.ems.dto.PerformanceReviewRequest;
import com.ems.dto.PerformanceReviewResponse;
import java.util.List;

public interface PerformanceService {

    PerformanceReviewResponse submitReview(PerformanceReviewRequest request);

    EmployeePerformanceSummaryResponse getEmployeePerformance(Long employeeId);

    PerformanceAnalyticsResponse getAnalytics();

    List<DepartmentPerformanceItem> getDepartmentPerformance();

    List<EmployeeComparisonItem> compareEmployees(List<Long> employeeIds);
}

