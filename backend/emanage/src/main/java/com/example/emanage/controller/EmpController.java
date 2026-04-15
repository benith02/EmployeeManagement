package com.example.emanage.controller;

import com.example.emanage.entity.Employee;
import com.example.emanage.service.EmpService;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/employees")
@CrossOrigin(origins = "*")
public class EmpController {
    private static final Logger logger = LoggerFactory.getLogger(EmpController.class);
    private final EmpService service;

    public EmpController(EmpService service) {
        this.service = service;
    }

    @GetMapping
    public List<Employee> getAllEmployees() {
        logger.info("Fetching all employees");
        return service.getAllEmployees();
    }

    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id){
        logger.info("Fetching employee with id: {}", id);
        return service.getEmployeeById(id);
    }

    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) {
        logger.info("Creating new employee: {}", employee.getName());
        return service.saveEmployee(employee);
    }

    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Long id, @RequestBody Employee employee) {
        logger.info("Updating employee with id: {}", id);
        employee.setId(id);
        return service.saveEmployee(employee);
    }

    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        logger.info("Deleting employee with id: {}", id);
        service.deleteEmployee(id);
    }
}
