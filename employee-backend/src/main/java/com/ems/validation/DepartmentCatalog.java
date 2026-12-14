package com.ems.validation;

import java.util.List;
import java.util.Map;

public final class DepartmentCatalog {

    public static final Map<String, List<String>> DEPARTMENT_DESIGNATIONS = Map.of(
            "Development", List.of(
                    "Software Developer",
                    "Frontend Developer",
                    "Backend Developer",
                    "Full Stack Developer",
                    "Team Lead"
            ),
            "Testing / QA", List.of(
                    "QA Engineer",
                    "Manual Tester",
                    "Automation Tester",
                    "QA Lead"
            ),
            "Human Resources", List.of(
                    "HR Executive",
                    "HR Manager",
                    "Talent Acquisition Specialist"
            ),
            "Finance", List.of(
                    "Accountant",
                    "Financial Analyst",
                    "Finance Manager"
            ),
            "Marketing", List.of(
                    "Marketing Executive",
                    "Digital Marketing Specialist",
                    "Marketing Manager"
            ),
            "Sales", List.of(
                    "Sales Executive",
                    "Business Development Executive",
                    "Sales Manager"
            ),
            "Operations", List.of(
                    "Operations Executive",
                    "Operations Analyst",
                    "Operations Manager"
            ),
            "IT Support", List.of(
                    "IT Support Engineer",
                    "System Administrator",
                    "Network Engineer"
            )
    );

    private DepartmentCatalog() {
    }

    public static boolean isValidDepartment(String department) {
        return department != null && DEPARTMENT_DESIGNATIONS.containsKey(department);
    }

    public static boolean isValidDesignationForDepartment(String department, String designation) {
        if (!isValidDepartment(department) || designation == null) {
            return false;
        }
        return DEPARTMENT_DESIGNATIONS.get(department).contains(designation);
    }
}

