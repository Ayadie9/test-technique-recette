package com.testtech.backend.service;

import com.testtech.backend.dto.CategoryDTO;
import com.testtech.backend.dto.CreateCategoryRequest;
import com.testtech.backend.dto.CreateQuestionRequest;
import com.testtech.backend.dto.QuestionDTO;
import com.testtech.backend.entity.Category;
import com.testtech.backend.entity.Question;
import com.testtech.backend.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public List<CategoryDTO> getAllCategories() {
        return categoryRepository.findAll()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public CategoryDTO getCategoryById(Long id) {
        Category category = findCategoryOrThrow(id);
        return toDTO(category);
    }

    public CategoryDTO createCategory(CreateCategoryRequest request) {
        Category category = new Category();
        category.setName(request.getName());
        category.setDescription(request.getDescription());
        Category saved = categoryRepository.save(category);
        return toDTO(saved);
    }

    public QuestionDTO addQuestion(Long categoryId, CreateQuestionRequest request) {
        Category category = findCategoryOrThrow(categoryId);

        Question question = new Question();
        question.setQuestion(request.getQuestion());
        question.setAnswer(request.getAnswer());
        question.setCategory(category);

        category.getQuestions().add(question);
        categoryRepository.save(category);

        return new QuestionDTO(question.getId(), question.getQuestion(), question.getAnswer());
    }

    private Category findCategoryOrThrow(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Catégorie introuvable avec l'id " + id));
    }

    private CategoryDTO toDTO(Category category) {
        List<QuestionDTO> questionDTOs = category.getQuestions()
                .stream()
                .map(q -> new QuestionDTO(q.getId(), q.getQuestion(), q.getAnswer()))
                .toList();
        return new CategoryDTO(category.getId(), category.getName(), category.getDescription(), questionDTOs);
    }
}