package com.ems.dto;

import java.util.List;
import java.util.Map;

public class DashboardStatsResponse {

    private long totalEmployees;
    private long activeEmployees;
    private long inactiveEmployees;
    private Map<String, Long> departmentCounts;
    private List<EmployeeResponse> recentEmployees;

    public DashboardStatsResponse() {
    }

    public DashboardStatsResponse(
            long totalEmployees,
            long activeEmployees,
            long inactiveEmployees,
            Map<String, Long> departmentCounts,
            List<EmployeeResponse> recentEmployees) {
        this.totalEmployees = totalEmployees;
        this.activeEmployees = activeEmployees;
        this.inactiveEmployees = inactiveEmployees;
        this.departmentCounts = departmentCounts;
        this.recentEmployees = recentEmployees;
    }

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getActiveEmployees() {
        return activeEmployees;
    }

    public void setActiveEmployees(long activeEmployees) {
        this.activeEmployees = activeEmployees;
    }

    public long getInactiveEmployees() {
        return inactiveEmployees;
    }

    public void setInactiveEmployees(long inactiveEmployees) {
        this.inactiveEmployees = inactiveEmployees;
    }

    public Map<String, Long> getDepartmentCounts() {
        return departmentCounts;
    }

    public void setDepartmentCounts(Map<String, Long> departmentCounts) {
        this.departmentCounts = departmentCounts;
    }

    public List<EmployeeResponse> getRecentEmployees() {
        return recentEmployees;
    }

    public void setRecentEmployees(List<EmployeeResponse> recentEmployees) {
        this.recentEmployees = recentEmployees;
    }
}

