package com.ems.service;

import com.ems.dto.DashboardStatsResponse;
import com.ems.dto.EmployeeRequest;
import com.ems.dto.EmployeeResponse;
import com.ems.entity.Employee;
import com.ems.entity.EmployeeIdSequence;
import com.ems.entity.EmploymentStatus;
import com.ems.exception.DuplicateResourceException;
import com.ems.exception.ResourceNotFoundException;
import com.ems.repository.EmployeeIdSequenceRepository;
import com.ems.repository.EmployeePerformanceRepository;
import com.ems.repository.EmployeeRepository;
import com.ems.validation.DepartmentCatalog;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final EmployeeIdSequenceRepository sequenceRepository;
    private final EmployeePerformanceRepository performanceRepository;

    public EmployeeServiceImpl(
            EmployeeRepository employeeRepository,
            EmployeeIdSequenceRepository sequenceRepository,
            EmployeePerformanceRepository performanceRepository) {
        this.employeeRepository = employeeRepository;
        this.sequenceRepository = sequenceRepository;
        this.performanceRepository = performanceRepository;
    }

    @Override
    @Transactional
    public EmployeeResponse createEmployee(EmployeeRequest request) {
        String email = request.getEmail().trim();
        validateDepartmentAndDesignation(request.getDepartment(), request.getDesignation());

        if (employeeRepository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateResourceException("Email already exists: " + email);
        }

        Employee employee = new Employee();
        employee.setEmployeeId(generateNextEmployeeId());
        applyRequest(employee, request);
        Employee saved = employeeRepository.save(employee);
        return toResponse(saved);
    }

    @Override
    public List<EmployeeResponse> getEmployees(String department, EmploymentStatus status) {
        boolean hasDepartment = department != null && !department.isBlank();
        boolean hasStatus = status != null;

        List<Employee> employees;
        if (hasDepartment && hasStatus) {
            employees = employeeRepository.findByDepartmentIgnoreCaseAndStatus(department.trim(), status);
        } else if (hasDepartment) {
            employees = employeeRepository.findByDepartmentIgnoreCase(department.trim());
        } else if (hasStatus) {
            employees = employeeRepository.findByStatus(status);
        } else {
            employees = employeeRepository.findAll();
        }

        return employees.stream().map(this::toResponse).toList();
    }

    @Override
    public EmployeeResponse getEmployeeById(Long id) {
        Employee employee = findEmployeeOrThrow(id);
        return toResponse(employee);
    }

    @Override
    @Transactional
    public EmployeeResponse updateEmployee(Long id, EmployeeRequest request) {
        Employee existing = findEmployeeOrThrow(id);
        validateDepartmentAndDesignation(request.getDepartment(), request.getDesignation());

        String email = request.getEmail().trim();
        if (employeeRepository.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw new DuplicateResourceException("Email already exists: " + email);
        }

        applyRequest(existing, request);
        Employee updated = employeeRepository.save(existing);
        return toResponse(updated);
    }

    @Override
    @Transactional
    public void deleteEmployee(Long id) {
        Employee existing = findEmployeeOrThrow(id);
        performanceRepository.deleteByEmployeeId(id);
        employeeRepository.delete(existing);
    }

    @Override
    public List<EmployeeResponse> searchEmployees(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return employeeRepository.findAll().stream().map(this::toResponse).toList();
        }
        return employeeRepository.searchByKeyword(keyword.trim()).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public DashboardStatsResponse getDashboardStats() {
        long totalEmployees = employeeRepository.count();
        long activeEmployees = employeeRepository.countByStatus(EmploymentStatus.ACTIVE);
        long inactiveEmployees = employeeRepository.countByStatus(EmploymentStatus.INACTIVE);

        Map<String, Long> departmentCounts = new LinkedHashMap<>();
        for (Object[] row : employeeRepository.countEmployeesByDepartment()) {
            String dept = (String) row[0];
            Long count = ((Number) row[1]).longValue();
            departmentCounts.put(dept, count);
        }

        List<EmployeeResponse> recentEmployees = employeeRepository.findTop5ByOrderByCreatedAtDescIdDesc()
                .stream()
                .map(this::toResponse)
                .toList();

        return new DashboardStatsResponse(
                totalEmployees,
                activeEmployees,
                inactiveEmployees,
                departmentCounts,
                recentEmployees
        );
    }

    private Employee findEmployeeOrThrow(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }

    private String generateNextEmployeeId() {
        EmployeeIdSequence sequence = sequenceRepository.save(new EmployeeIdSequence());
        return String.format("EMP-%06d", sequence.getId());
    }

    private void validateDepartmentAndDesignation(String department, String designation) {
        String dept = department != null ? department.trim() : "";
        String desig = designation != null ? designation.trim() : "";
        if (!DepartmentCatalog.isValidDepartment(dept)) {
            throw new IllegalArgumentException("Invalid department: " + dept);
        }
        if (!DepartmentCatalog.isValidDesignationForDepartment(dept, desig)) {
            throw new IllegalArgumentException(
                    "Invalid designation '" + desig + "' for department '" + dept + "'");
        }
    }

    private void applyRequest(Employee employee, EmployeeRequest request) {
        employee.setFullName(request.getFullName().trim());
        employee.setEmail(request.getEmail().trim());
        employee.setPhone(request.getPhone().trim());
        employee.setDepartment(request.getDepartment().trim());
        employee.setDesignation(request.getDesignation().trim());
        employee.setSalary(request.getSalary());
        employee.setJoiningDate(request.getJoiningDate());
        employee.setStatus(request.getStatus());
    }

    private EmployeeResponse toResponse(Employee employee) {
        EmployeeResponse response = new EmployeeResponse();
        response.setId(employee.getId());
        response.setEmployeeId(employee.getEmployeeId());
        response.setFullName(employee.getFullName());
        response.setEmail(employee.getEmail());
        response.setPhone(employee.getPhone());
        response.setDepartment(employee.getDepartment());
        response.setDesignation(employee.getDesignation());
        response.setSalary(employee.getSalary());
        response.setJoiningDate(employee.getJoiningDate());
        response.setStatus(employee.getStatus());
        response.setCreatedAt(employee.getCreatedAt());
        response.setDemo(Boolean.TRUE.equals(employee.getDemo()));
        return response;
    }
}

