package com.krishisetu.service;

import com.krishisetu.model.Loan;
import com.krishisetu.model.LoanCategory;
import com.krishisetu.repository.LoanCategoryRepository;
import com.krishisetu.repository.LoanRepository;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

@Service
public class LoanService {

    private final LoanRepository loanRepository;
    private final LoanCategoryRepository categoryRepository;

    public LoanService(LoanRepository loanRepository, LoanCategoryRepository categoryRepository) {
        this.loanRepository = loanRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<Loan> getAllLoans(String category, String q, String sortBy) {
        List<Loan> list;

        if (q != null && !q.trim().isEmpty()) {
            list = loanRepository.searchLoans(q.trim());
        } else if (category != null && !category.equalsIgnoreCase("all") && !category.trim().isEmpty()) {
            list = loanRepository.findByCategory_SlugAndActiveTrue(category.trim());
        } else {
            list = loanRepository.findByActiveTrue();
        }

        if (category != null && !category.equalsIgnoreCase("all") && q != null && !q.trim().isEmpty()) {
            list = list.stream()
                    .filter(l -> l.getCategory().getSlug().equalsIgnoreCase(category.trim()))
                    .toList();
        }

        if ("interest".equalsIgnoreCase(sortBy)) {
            list = list.stream()
                    .sorted(Comparator.comparing(Loan::getInterestRate))
                    .toList();
        } else if ("collateral".equalsIgnoreCase(sortBy)) {
            list = list.stream()
                    .sorted(Comparator.comparing(l -> l.getCollateralInfo().toLowerCase().contains("collateral-free") ? 0 : 1))
                    .toList();
        } else if ("alpha".equalsIgnoreCase(sortBy)) {
            list = list.stream()
                    .sorted(Comparator.comparing(Loan::getNameEn))
                    .toList();
        }

        return list;
    }

    public Optional<Loan> getLoanBySlug(String slug) {
        return loanRepository.findBySlug(slug);
    }

    public List<LoanCategory> getAllCategories() {
        return categoryRepository.findAll().stream()
                .sorted(Comparator.comparing(LoanCategory::getDisplayOrder))
                .toList();
    }

    public List<Loan> searchLoans(String query) {
        if (query == null || query.trim().isEmpty()) {
            return loanRepository.findByActiveTrue();
        }
        return loanRepository.searchLoans(query.trim());
    }
}
