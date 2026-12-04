package com.krishisetu.repository;

import com.krishisetu.model.LoanDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LoanDocumentRepository extends JpaRepository<LoanDocument, Integer> {
    List<LoanDocument> findByLoan_Id(String loanId);
}
