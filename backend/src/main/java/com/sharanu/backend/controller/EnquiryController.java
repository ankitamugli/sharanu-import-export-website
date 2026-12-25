package com.sharanu.backend.controller;

import com.sharanu.backend.entity.Enquiry;
import com.sharanu.backend.repository.EnquiryRepository;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enquiries")
@CrossOrigin(origins = "http://localhost:5173")
public class EnquiryController {

    private final EnquiryRepository repository;

    public EnquiryController(EnquiryRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Enquiry> getAllEnquiries() {
        return repository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Enquiry createEnquiry(@Valid @RequestBody Enquiry enquiry) {
        enquiry.setStatus("NEW");
        enquiry.setCreatedAt(java.time.LocalDateTime.now());
        return repository.save(enquiry);
    }

    @PutMapping("/{id}/status")
    public Enquiry updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        Enquiry enquiry = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enquiry not found"));

        enquiry.setStatus(status.toUpperCase());

        return repository.save(enquiry);
    }

    @DeleteMapping("/{id}")
    public String deleteEnquiry(@PathVariable Long id) {
        Enquiry enquiry = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enquiry not found"));

        repository.delete(enquiry);

        return "Enquiry deleted successfully";
    }
}