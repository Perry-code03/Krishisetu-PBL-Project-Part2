package com.krishisetu.controller;

import com.krishisetu.dto.ApiResponse;
import com.krishisetu.model.Loan;
import com.krishisetu.model.LoanCategory;
import com.krishisetu.service.LoanService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class LoanController {

    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    @GetMapping("/loans")
    public ResponseEntity<ApiResponse<List<Loan>>> getLoans(
            @RequestParam(required = false, defaultValue = "all") String category,
            @RequestParam(required = false, defaultValue = "") String q,
            @RequestParam(required = false, defaultValue = "relevant") String sortBy) {

        List<Loan> list = loanService.getAllLoans(category, q, sortBy);
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    @GetMapping("/loans/{slug}")
    public ResponseEntity<ApiResponse<Loan>> getLoanDetail(@PathVariable String slug) {
        return loanService.getLoanBySlug(slug)
                .map(l -> ResponseEntity.ok(ApiResponse.success(l)))
                .orElseGet(() -> ResponseEntity.status(404).body(ApiResponse.error("NOT_FOUND", "Loan not found.")));
    }

    @GetMapping("/loan-categories")
    public ResponseEntity<ApiResponse<List<LoanCategory>>> getLoanCategories() {
        List<LoanCategory> categories = loanService.getAllCategories();
        return ResponseEntity.ok(ApiResponse.success(categories));
    }

    @GetMapping("/loans/search")
    public ResponseEntity<ApiResponse<List<Loan>>> searchLoans(@RequestParam(required = false, defaultValue = "") String q) {
        List<Loan> results = loanService.searchLoans(q);
        return ResponseEntity.ok(ApiResponse.success(results));
    }
}
