package com.ems.dto;

import java.util.List;

public record PerformanceAnalyticsResponse(
        long totalEmployees,
        long activeEmployees,
        long inactiveEmployees,
        long totalDepartments,
        long totalReviews,
        double averageOverallScore,
        double averageRating,
        CategoryAverages categoryAverages,
        List<DepartmentDistributionItem> departmentDistribution,
        List<EmployeeComparisonItem> topPerformers,
        List<DepartmentPerformanceItem> departmentPerformance,
        List<MonthlyTrendItem> monthlyTrends) {

    public record CategoryAverages(
            double taskCompletion,
            double workQuality,
            double productivity,
            double communication,
            double teamwork) {
    }

    public record DepartmentDistributionItem(
            String department,
            long count,
            double percentage) {
    }

    public record EmployeeComparisonItem(
            Long employeeDbId,
            String employeeCode,
            String fullName,
            String department,
            double averageScore,
            double averageRating,
            long reviewCount) {
    }

    public record DepartmentPerformanceItem(
            String department,
            double averageScore,
            double averageRating,
            long reviewCount) {
    }

    public record MonthlyTrendItem(
            String month,
            double averageScore,
            double averageRating,
            long reviewCount) {
    }
}
