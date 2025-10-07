package online.aldotobing.warehouse.sales.service;

import online.aldotobing.warehouse.inventory.model.Variant;
import online.aldotobing.warehouse.inventory.service.InventoryService;
import online.aldotobing.warehouse.sales.dto.SalesRequest;
import online.aldotobing.warehouse.sales.model.SalesRecord;
import online.aldotobing.warehouse.sales.repository.SalesRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Service
public class SalesService {

    private final InventoryService inventoryService;
    private final SalesRepository salesRepository;

    public SalesService(InventoryService inventoryService, SalesRepository salesRepository) {
        this.inventoryService = inventoryService;
        this.salesRepository = salesRepository;
    }

    public SalesRecord processSale(SalesRequest request) {
        // Update stock in inventory (atomic operation handled by InventoryService)
        inventoryService.sellVariant(
                request.getVariantId(),
                request.getQuantity()
        );

        // Create and save the sales record
        SalesRecord record = SalesRecord.builder()
                .variantId(request.getVariantId())
                .quantity(request.getQuantity())
                .timestamp(Instant.now())
                .build();

        return salesRepository.save(record);
    }

    public List<SalesRecord> getAllSales() {
        return salesRepository.findAll();
    }

    public SalesRecord getSaleById(String id) {
        Optional<SalesRecord> sale = salesRepository.findById(id);
        return sale.orElse(null);
    }
}
