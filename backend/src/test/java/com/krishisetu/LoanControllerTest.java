package com.krishisetu;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class LoanControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    @DisplayName("GET /api/loans should return list of 17 active agricultural loans")
    public void testGetLoans() throws Exception {
        mockMvc.perform(get("/api/loans")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data", hasSize(greaterThanOrEqualTo(17))))
                .andExpect(jsonPath("$.data[0].id").exists())
                .andExpect(jsonPath("$.data[0].nameEn").exists())
                .andExpect(jsonPath("$.data[0].interestRate").exists());
    }

    @Test
    @DisplayName("GET /api/loans/kcc-crop-loan should return KCC loan details with official documents")
    public void testGetLoanDetail() throws Exception {
        mockMvc.perform(get("/api/loans/kcc-crop-loan")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.id").value("kcc-crop-loan"))
                .andExpect(jsonPath("$.data.code").value("LN-KCC-001"))
                .andExpect(jsonPath("$.data.applyUrl").isNotEmpty())
                .andExpect(jsonPath("$.data.officialDocuments", hasSize(greaterThanOrEqualTo(1))));
    }

    @Test
    @DisplayName("GET /api/loan-categories should return all 11 loan categories")
    public void testGetLoanCategories() throws Exception {
        mockMvc.perform(get("/api/loan-categories")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data", hasSize(greaterThanOrEqualTo(11))));
    }

    @Test
    @DisplayName("GET /api/loans/search?q=tractor should return tractor/mechanization loans")
    public void testSearchLoans() throws Exception {
        mockMvc.perform(get("/api/loans/search?q=tractor")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data", hasSize(greaterThanOrEqualTo(1))));
    }
}
