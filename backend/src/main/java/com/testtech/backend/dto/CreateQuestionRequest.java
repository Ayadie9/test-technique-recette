package com.testtech.backend.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateQuestionRequest {
    private String question;
    private String answer;
}