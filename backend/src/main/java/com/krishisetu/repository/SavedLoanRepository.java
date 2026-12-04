package com.krishisetu.repository;

import com.krishisetu.model.SavedLoan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SavedLoanRepository extends JpaRepository<SavedLoan, SavedLoan.SavedLoanId> {
    List<SavedLoan> findByIdUserId(Long userId);
}
