package com.healthai.controller;

import com.healthai.dto.AnalysisResponse;
import com.healthai.service.GeminiService;
import com.healthai.service.PdfService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.healthai.entity.Report;
import com.healthai.repository.ReportRepository;

@RestController
@RequestMapping("/api/report")
@CrossOrigin("*")
public class ReportController {

    @Autowired
    private PdfService pdfService;

    @Autowired
    private GeminiService geminiService;

    @Autowired
    private ReportRepository reportRepository;

    @GetMapping("/count")
    public Long getReportCount() {
        return reportRepository.count();
    }

    @GetMapping("/history")
    public List<Report> getHistory() {
        return reportRepository.findAll();
    }

    @PostMapping(
            value = "/upload",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    
    public AnalysisResponse uploadPdf(
            @RequestPart("file") MultipartFile file) {

        String extractedText = pdfService.extractText(file);

        Report report = new Report(
            file.getOriginalFilename(),
            extractedText
        );

        reportRepository.save(report);

        return new AnalysisResponse(extractedText);
    }
}