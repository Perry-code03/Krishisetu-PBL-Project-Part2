package com.krishisetu.repository;

import com.krishisetu.model.LoanCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LoanCategoryRepository extends JpaRepository<LoanCategory, Integer> {
    Optional<LoanCategory> findBySlug(String slug);
}
