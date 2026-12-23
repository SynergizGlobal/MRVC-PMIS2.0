package com.mrvc.mrvcbackend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DatabaseTestController {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @GetMapping("/api/db-test")
    public Map<String, String> testDatabaseConnection() {

        Map<String, String> response = new HashMap<>();

        try {
            String databaseName = jdbcTemplate.queryForObject(
                    "SELECT DB_NAME()", String.class);

            response.put("status", "UP");
            response.put("database", databaseName);
            response.put("message", "SQL Server connection successful");

            System.out.println("Database connection successful: " + databaseName);

        } catch (Exception e) {

            response.put("status", "DOWN");
            response.put("message", "SQL Server connection failed");

            System.out.println("Database connection error: " + e.getMessage());
        }

        return response;
    }
}
