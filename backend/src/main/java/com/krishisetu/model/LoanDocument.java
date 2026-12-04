package com.krishisetu.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "loan_documents")
public class LoanDocument {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "loan_id", nullable = false)
    @JsonIgnore
    private Loan loan;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, length = 512)
    private String url;

    @Column(name = "doc_type", nullable = false, length = 32)
    private String docType = "Portal";

    @Column(name = "source_name", nullable = false)
    private String sourceName;

    @Column(length = 8)
    private String year = "2026";

    @Column(name = "verified_at")
    private LocalDateTime verifiedAt = LocalDateTime.now();

    public LoanDocument() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public Loan getLoan() { return loan; }
    public void setLoan(Loan loan) { this.loan = loan; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getDocType() { return docType; }
    public void setDocType(String docType) { this.docType = docType; }

    public String getSourceName() { return sourceName; }
    public void setSourceName(String sourceName) { this.sourceName = sourceName; }

    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }

    public LocalDateTime getVerifiedAt() { return verifiedAt; }
    public void setVerifiedAt(LocalDateTime verifiedAt) { this.verifiedAt = verifiedAt; }
}
