package com.ems.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record PerformanceReviewResponse(
        Long id,
        Long employeeDbId,
        String employeeCode,
        String employeeName,
        String department,
        String reviewPeriod,
        Integer taskCompletionScore,
        Integer workQualityScore,
        Integer productivityScore,
        Integer communicationScore,
        Integer teamworkScore,
        Double overallScore,
        Double rating,
        String managerFeedback,
        LocalDate reviewDate,
        LocalDateTime createdAt) {
}

