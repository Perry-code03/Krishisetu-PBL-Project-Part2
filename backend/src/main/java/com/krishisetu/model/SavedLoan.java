package com.krishisetu.model;

import jakarta.persistence.*;
import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "saved_loans")
public class SavedLoan {

    @EmbeddedId
    private SavedLoanId id;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public SavedLoan() {}

    public SavedLoan(Long userId, String loanId) {
        this.id = new SavedLoanId(userId, loanId);
        this.createdAt = LocalDateTime.now();
    }

    public SavedLoanId getId() { return id; }
    public void setId(SavedLoanId id) { this.id = id; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    @Embeddable
    public static class SavedLoanId implements Serializable {
        @Column(name = "user_id")
        private Long userId;

        @Column(name = "loan_id", length = 64)
        private String loanId;

        public SavedLoanId() {}
        public SavedLoanId(Long userId, String loanId) {
            this.userId = userId;
            this.loanId = loanId;
        }

        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }

        public String getLoanId() { return loanId; }
        public void setLoanId(String loanId) { this.loanId = loanId; }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (!(o instanceof SavedLoanId that)) return false;
            return Objects.equals(userId, that.userId) && Objects.equals(loanId, that.loanId);
        }

        @Override
        public int hashCode() {
            return Objects.hash(userId, loanId);
        }
    }
}
