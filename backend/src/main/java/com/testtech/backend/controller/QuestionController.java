package com.testtech.backend.controller;

import com.testtech.backend.dto.QuestionDTO;
import com.testtech.backend.service.QuestionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionService questionService;

    @GetMapping("/search")
    public List<QuestionDTO> search(@RequestParam("q") String q) {
        return questionService.search(q);
    }
}