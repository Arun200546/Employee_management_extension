package com.ems.repository;

import com.ems.entity.Employee;
import com.ems.entity.EmploymentStatus;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    boolean existsByEmployeeIdIgnoreCase(String employeeId);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmployeeIdIgnoreCaseAndIdNot(String employeeId, Long id);

    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);

    @Query("SELECT e FROM Employee e WHERE "
            + "LOWER(e.employeeId) LIKE LOWER(CONCAT('%', :keyword, '%')) OR "
            + "LOWER(e.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR "
            + "LOWER(e.email) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Employee> searchByKeyword(@Param("keyword") String keyword);

    List<Employee> findByDepartmentIgnoreCase(String department);

    List<Employee> findByStatus(EmploymentStatus status);

    List<Employee> findByDepartmentIgnoreCaseAndStatus(String department, EmploymentStatus status);

    long countByStatus(EmploymentStatus status);

    @Query("SELECT e.department, COUNT(e) FROM Employee e GROUP BY e.department ORDER BY e.department ASC")
    List<Object[]> countEmployeesByDepartment();

    List<Employee> findTop5ByOrderByCreatedAtDescIdDesc();
}

