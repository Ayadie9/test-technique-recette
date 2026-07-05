package com.testtech.backend.service;

import com.testtech.backend.dto.QuestionDTO;
import com.testtech.backend.entity.Question;
import com.testtech.backend.repository.QuestionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class QuestionService {

    private final QuestionRepository questionRepository;

    public List<QuestionDTO> search(String term) {
        List<Question> results = questionRepository
                .findByQuestionContainingIgnoreCaseOrAnswerContainingIgnoreCase(term, term);

        return results.stream()
                .map(q -> new QuestionDTO(q.getId(), q.getQuestion(), q.getAnswer()))
                .toList();
    }
}