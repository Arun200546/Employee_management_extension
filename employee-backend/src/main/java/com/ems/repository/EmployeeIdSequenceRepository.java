package com.ems.repository;

import com.ems.entity.EmployeeIdSequence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeIdSequenceRepository extends JpaRepository<EmployeeIdSequence, Long> {
}

