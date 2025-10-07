package online.aldotobing.warehouse.inventory.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class CreateVariantRequest {
    @NotBlank
    private String sku;
    @NotBlank
    private String itemId;
    private String attributes;
    @NotNull
    private BigDecimal price;
    @NotNull
    private Integer stock;
}
