package online.aldotobing.warehouse.sales.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SalesRequest {
    @NotBlank
    private String variantId;

    @Min(1)
    private int quantity;
}
