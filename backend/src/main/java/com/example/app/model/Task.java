package com.example.app.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity @Table(name="tasks")
@Data
public class Task {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String status; // TODO, IN_PROGRESS, DONE
    private Long projectId;
    private Long assigneeId;
}
