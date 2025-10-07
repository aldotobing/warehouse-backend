package online.aldotobing.warehouse.inventory.controller;

import online.aldotobing.warehouse.inventory.dto.CreateVariantRequest;
import online.aldotobing.warehouse.inventory.dto.UpdateVariantRequest;
import online.aldotobing.warehouse.inventory.model.Variant;
import online.aldotobing.warehouse.inventory.repository.VariantRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@RestController
@RequestMapping("/api/variants")
public class VariantController {
    private final VariantRepository variantRepository;

    public VariantController(VariantRepository variantRepository) {
        this.variantRepository = variantRepository;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAll() {
        List<Variant> variants = variantRepository.findAll();
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", HttpStatus.OK.value());
        response.put("success", true);
        response.put("message", "Variants retrieved successfully");
        response.put("data", variants);
        response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getById(@PathVariable String id) {
        Optional<Variant> variant = variantRepository.findById(id);
        if (variant.isPresent()) {
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("status", HttpStatus.OK.value());
            response.put("success", true);
            response.put("message", "Variant retrieved successfully");
            response.put("data", variant.get());
            response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("status", HttpStatus.NOT_FOUND.value());
            response.put("success", false);
            response.put("message", "Variant not found with ID: " + id);
            response.put("errors", new String[]{"NOT_FOUND"});
            response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    @GetMapping("/item/{itemId}")
    public ResponseEntity<Map<String, Object>> getByItem(@PathVariable String itemId) {
        List<Variant> variants = variantRepository.findByItemId(itemId);
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", HttpStatus.OK.value());
        response.put("success", true);
        response.put("message", "Variants retrieved successfully");
        response.put("data", variants);
        response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody CreateVariantRequest req) {
        Variant variant = Variant.builder()
                .sku(req.getSku())
                .itemId(req.getItemId())
                .attributes(req.getAttributes())
                .price(req.getPrice())
                .stock(req.getStock())
                .build();
        
        Variant savedVariant = variantRepository.save(variant);
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", HttpStatus.CREATED.value());
        response.put("success", true);
        response.put("message", "Variant created successfully");
        response.put("data", savedVariant);
        response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> update(@PathVariable String id, @Valid @RequestBody UpdateVariantRequest req) {
        Optional<Variant> variantOptional = variantRepository.findById(id);
        if (variantOptional.isPresent()) {
            Variant variant = variantOptional.get();
            variant.setSku(req.getSku());
            variant.setItemId(req.getItemId());
            variant.setAttributes(req.getAttributes());
            variant.setPrice(req.getPrice());
            variant.setStock(req.getStock());
            
            Variant updatedVariant = variantRepository.save(variant);
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("status", HttpStatus.OK.value());
            response.put("success", true);
            response.put("message", "Variant updated successfully");
            response.put("data", updatedVariant);
            response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("status", HttpStatus.NOT_FOUND.value());
            response.put("success", false);
            response.put("message", "Variant not found with ID: " + id);
            response.put("errors", new String[]{"NOT_FOUND"});
            response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> delete(@PathVariable String id) {
        if (variantRepository.existsById(id)) {
            variantRepository.deleteById(id);
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("status", HttpStatus.OK.value());
            response.put("success", true);
            response.put("message", "Variant deleted successfully");
            response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("status", HttpStatus.NOT_FOUND.value());
            response.put("success", false);
            response.put("message", "Variant not found with ID: " + id);
            response.put("errors", new String[]{"NOT_FOUND"});
            response.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }
}
