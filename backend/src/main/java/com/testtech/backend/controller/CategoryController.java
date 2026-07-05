package com.testtech.backend.controller;

import com.testtech.backend.dto.CategoryDTO;
import com.testtech.backend.dto.CreateCategoryRequest;
import com.testtech.backend.dto.CreateQuestionRequest;
import com.testtech.backend.dto.QuestionDTO;
import com.testtech.backend.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public List<CategoryDTO> getAll() {
        return categoryService.getAllCategories();
    }

    @GetMapping("/{id}")
    public CategoryDTO getById(@PathVariable Long id) {
        return categoryService.getCategoryById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CategoryDTO create(@RequestBody CreateCategoryRequest request) {
        return categoryService.createCategory(request);
    }

    @PostMapping("/{id}/questions")
    @ResponseStatus(HttpStatus.CREATED)
    public QuestionDTO addQuestion(@PathVariable Long id, @RequestBody CreateQuestionRequest request) {
        return categoryService.addQuestion(id, request);
    }
}