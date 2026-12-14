package com.ems.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.ems.dto.DashboardStatsResponse;
import com.ems.dto.EmployeeRequest;
import com.ems.dto.EmployeeResponse;
import com.ems.entity.Employee;
import com.ems.entity.EmployeeIdSequence;
import com.ems.entity.EmploymentStatus;
import com.ems.exception.DuplicateResourceException;
import com.ems.exception.ResourceNotFoundException;
import com.ems.repository.EmployeeIdSequenceRepository;
import com.ems.repository.EmployeeRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

@ExtendWith(MockitoExtension.class)
class EmployeeServiceImplTest {

    @Mock
    private EmployeeRepository employeeRepository;

    @Mock
    private EmployeeIdSequenceRepository sequenceRepository;

    @InjectMocks
    private EmployeeServiceImpl employeeService;

    private EmployeeRequest sampleRequest;
    private Employee sampleEmployee;

    @BeforeEach
    void setUp() {
        sampleRequest = new EmployeeRequest();
        sampleRequest.setFullName("Alice Johnson");
        sampleRequest.setEmail("alice@example.com");
        sampleRequest.setPhone("5550101234");
        sampleRequest.setDepartment("Development");
        sampleRequest.setDesignation("Software Developer");
        sampleRequest.setSalary(new BigDecimal("95000.00"));
        sampleRequest.setJoiningDate(LocalDate.of(2024, 1, 15));
        sampleRequest.setStatus(EmploymentStatus.ACTIVE);

        sampleEmployee = new Employee();
        sampleEmployee.setId(1L);
        sampleEmployee.setEmployeeId("EMP-000001");
        sampleEmployee.setFullName("Alice Johnson");
        sampleEmployee.setEmail("alice@example.com");
        sampleEmployee.setPhone("5550101234");
        sampleEmployee.setDepartment("Development");
        sampleEmployee.setDesignation("Software Developer");
        sampleEmployee.setSalary(new BigDecimal("95000.00"));
        sampleEmployee.setJoiningDate(LocalDate.of(2024, 1, 15));
        sampleEmployee.setStatus(EmploymentStatus.ACTIVE);
        sampleEmployee.setCreatedAt(LocalDateTime.now());
    }

    @Test
    void createEmployee_success_generatesEmployeeId() {
        EmployeeIdSequence seq = new EmployeeIdSequence();
        ReflectionTestUtils.setField(seq, "id", 1L);

        when(employeeRepository.existsByEmailIgnoreCase("alice@example.com")).thenReturn(false);
        when(sequenceRepository.save(any(EmployeeIdSequence.class))).thenReturn(seq);
        when(employeeRepository.save(any(Employee.class))).thenReturn(sampleEmployee);

        EmployeeResponse response = employeeService.createEmployee(sampleRequest);

        assertNotNull(response);
        assertEquals("EMP-000001", response.getEmployeeId());
        assertEquals("Alice Johnson", response.getFullName());
        verify(employeeRepository).save(any(Employee.class));
    }

    @Test
    void createEmployee_duplicateEmail_throwsException() {
        when(employeeRepository.existsByEmailIgnoreCase("alice@example.com")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> employeeService.createEmployee(sampleRequest));
    }

    @Test
    void createEmployee_invalidDepartmentOrDesignation_throwsException() {
        sampleRequest.setDepartment("UnknownDept");
        assertThrows(IllegalArgumentException.class, () -> employeeService.createEmployee(sampleRequest));

        sampleRequest.setDepartment("Development");
        sampleRequest.setDesignation("HR Manager");
        assertThrows(IllegalArgumentException.class, () -> employeeService.createEmployee(sampleRequest));
    }

    @Test
    void getEmployeeById_notFound_throwsException() {
        when(employeeRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> employeeService.getEmployeeById(99L));
    }

    @Test
    void getDashboardStats_returnsAggregatedCounts() {
        when(employeeRepository.count()).thenReturn(3L);
        when(employeeRepository.countByStatus(EmploymentStatus.ACTIVE)).thenReturn(2L);
        when(employeeRepository.countByStatus(EmploymentStatus.INACTIVE)).thenReturn(1L);
        when(employeeRepository.countEmployeesByDepartment()).thenReturn(
                List.of(new Object[]{"Development", 2L}, new Object[]{"Human Resources", 1L})
        );
        when(employeeRepository.findTop5ByOrderByCreatedAtDescIdDesc()).thenReturn(List.of(sampleEmployee));

        DashboardStatsResponse stats = employeeService.getDashboardStats();

        assertEquals(3L, stats.getTotalEmployees());
        assertEquals(2L, stats.getActiveEmployees());
        assertEquals(1L, stats.getInactiveEmployees());
        assertEquals(2L, stats.getDepartmentCounts().get("Development"));
        assertEquals(1L, stats.getDepartmentCounts().get("Human Resources"));
        assertEquals(1, stats.getRecentEmployees().size());
    }
}
