package com.example.emanage.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.emanage.entity.Employee;

public interface EmpRepo extends JpaRepository<Employee,Long>{
}
