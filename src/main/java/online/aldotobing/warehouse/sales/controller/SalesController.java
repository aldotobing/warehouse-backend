package online.aldotobing.warehouse.sales.controller;

import online.aldotobing.warehouse.sales.service.SalesService;
import online.aldotobing.warehouse.sales.model.SalesRecord;
import online.aldotobing.warehouse.sales.dto.SalesRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sales")
public class SalesController {

    private final SalesService salesService;

    public SalesController(SalesService salesService) {
        this.salesService = salesService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createSale(@Valid @RequestBody SalesRequest saleRequest) {
        SalesRecord record = salesService.processSale(saleRequest);
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", HttpStatus.CREATED.value());
        response.put("success", true);
        response.put("message", "Sale processed successfully");
        response.put("data", record);
        response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllSales() {
        List<SalesRecord> sales = salesService.getAllSales();
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", HttpStatus.OK.value());
        response.put("success", true);
        response.put("message", "Sales retrieved successfully");
        response.put("data", sales);
        response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getSaleById(@PathVariable String id) {
        SalesRecord sale = salesService.getSaleById(id);
        if (sale != null) {
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("status", HttpStatus.OK.value());
            response.put("success", true);
            response.put("message", "Sale retrieved successfully");
            response.put("data", sale);
            response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("status", HttpStatus.NOT_FOUND.value());
            response.put("success", false);
            response.put("message", "Sale not found with ID: " + id);
            response.put("errors", new String[]{"NOT_FOUND"});
            response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }
}
