package com.ems.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public class PerformanceReviewRequest {

    @NotNull(message = "Employee ID is required")
    private Long employeeId;

    @NotBlank(message = "Review period is required")
    @Size(max = 50, message = "Review period must not exceed 50 characters")
    private String reviewPeriod;

    @NotNull(message = "Task completion score is required")
    @Min(value = 0, message = "Task completion score must be between 0 and 100")
    @Max(value = 100, message = "Task completion score must be between 0 and 100")
    private Integer taskCompletionScore;

    @NotNull(message = "Work quality score is required")
    @Min(value = 0, message = "Work quality score must be between 0 and 100")
    @Max(value = 100, message = "Work quality score must be between 0 and 100")
    private Integer workQualityScore;

    @NotNull(message = "Productivity score is required")
    @Min(value = 0, message = "Productivity score must be between 0 and 100")
    @Max(value = 100, message = "Productivity score must be between 0 and 100")
    private Integer productivityScore;

    @NotNull(message = "Communication score is required")
    @Min(value = 0, message = "Communication score must be between 0 and 100")
    @Max(value = 100, message = "Communication score must be between 0 and 100")
    private Integer communicationScore;

    @NotNull(message = "Teamwork score is required")
    @Min(value = 0, message = "Teamwork score must be between 0 and 100")
    @Max(value = 100, message = "Teamwork score must be between 0 and 100")
    private Integer teamworkScore;

    @Size(max = 1000, message = "Manager feedback must not exceed 1000 characters")
    private String managerFeedback;

    @NotNull(message = "Review date is required")
    private LocalDate reviewDate;

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public String getReviewPeriod() {
        return reviewPeriod;
    }

    public void setReviewPeriod(String reviewPeriod) {
        this.reviewPeriod = reviewPeriod;
    }

    public Integer getTaskCompletionScore() {
        return taskCompletionScore;
    }

    public void setTaskCompletionScore(Integer taskCompletionScore) {
        this.taskCompletionScore = taskCompletionScore;
    }

    public Integer getWorkQualityScore() {
        return workQualityScore;
    }

    public void setWorkQualityScore(Integer workQualityScore) {
        this.workQualityScore = workQualityScore;
    }

    public Integer getProductivityScore() {
        return productivityScore;
    }

    public void setProductivityScore(Integer productivityScore) {
        this.productivityScore = productivityScore;
    }

    public Integer getCommunicationScore() {
        return communicationScore;
    }

    public void setCommunicationScore(Integer communicationScore) {
        this.communicationScore = communicationScore;
    }

    public Integer getTeamworkScore() {
        return teamworkScore;
    }

    public void setTeamworkScore(Integer teamworkScore) {
        this.teamworkScore = teamworkScore;
    }

    public String getManagerFeedback() {
        return managerFeedback;
    }

    public void setManagerFeedback(String managerFeedback) {
        this.managerFeedback = managerFeedback;
    }

    public LocalDate getReviewDate() {
        return reviewDate;
    }

    public void setReviewDate(LocalDate reviewDate) {
        this.reviewDate = reviewDate;
    }
}

