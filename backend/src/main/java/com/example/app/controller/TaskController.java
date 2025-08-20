package com.example.app.controller;

import com.example.app.model.Task;
import com.example.app.repository.TaskRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskRepository repo;
    public TaskController(TaskRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Task> byProject(@RequestParam Long projectId) {
        return repo.findByProjectId(projectId);
    }

    @PostMapping
    public Task create(@RequestBody Task t) { return repo.save(t); }

    @PutMapping("/{id}")
    public ResponseEntity<Task> update(@PathVariable Long id, @RequestBody Task t) {
        return repo.findById(id).map(existing -> {
            existing.setTitle(t.getTitle());
            existing.setStatus(t.getStatus());
            existing.setAssigneeId(t.getAssigneeId());
            return ResponseEntity.ok(repo.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
