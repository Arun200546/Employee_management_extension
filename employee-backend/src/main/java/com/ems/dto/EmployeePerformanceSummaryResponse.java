package com.ems.dto;

import java.util.List;

public record EmployeePerformanceSummaryResponse(
        Long employeeDbId,
        String employeeCode,
        String fullName,
        String department,
        String designation,
        double latestOverallScore,
        double latestRating,
        double averageOverallScore,
        double averageRating,
        long reviewCount,
        List<PerformanceReviewResponse> reviews) {
}

