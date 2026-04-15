package com.example.emanage.service;

import com.example.emanage.repository.EmpRepo;

import org.springframework.stereotype.Service;
import com.example.emanage.entity.Employee;
import java.util.List;

@Service
public class EmpService {
    private final EmpRepo repository;

    public EmpService(EmpRepo repository) {
        this.repository = repository;
    }

    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

    public Employee saveEmployee(Employee employee) {
        return repository.save(employee);
    }

    public Employee getEmployeeById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public void deleteEmployee(Long id) {
        repository.deleteById(id);
    }
}
