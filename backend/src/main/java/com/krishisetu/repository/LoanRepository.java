package com.krishisetu.repository;

import com.krishisetu.model.Loan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LoanRepository extends JpaRepository<Loan, String> {
    Optional<Loan> findBySlug(String slug);
    List<Loan> findByActiveTrue();
    List<Loan> findByCategory_SlugAndActiveTrue(String categorySlug);

    @Query("SELECT l FROM Loan l WHERE l.active = true AND (" +
            "LOWER(l.nameEn) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
            "LOWER(l.nameHi) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
            "LOWER(l.summaryEn) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
            "LOWER(l.issuingBody) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
            "LOWER(l.keywords) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
            "LOWER(l.tags) LIKE LOWER(CONCAT('%', :q, '%')))")
    List<Loan> searchLoans(@Param("q") String q);
}
