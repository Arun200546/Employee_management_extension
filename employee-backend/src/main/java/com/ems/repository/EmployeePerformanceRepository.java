package com.ems.repository;

import com.ems.entity.EmployeePerformance;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeePerformanceRepository extends JpaRepository<EmployeePerformance, Long> {

    List<EmployeePerformance> findByEmployeeIdOrderByReviewDateAscCreatedAtAsc(Long employeeId);

    List<EmployeePerformance> findAllByOrderByReviewDateDescCreatedAtDesc();

    void deleteByEmployeeId(Long employeeId);
}

