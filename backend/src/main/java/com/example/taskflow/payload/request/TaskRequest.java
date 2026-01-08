package com.example.taskflow.payload.request;

import lombok.Data;

@Data
public class TaskRequest {
    private String title;
    private String description;
    private boolean isCompleted;
}
