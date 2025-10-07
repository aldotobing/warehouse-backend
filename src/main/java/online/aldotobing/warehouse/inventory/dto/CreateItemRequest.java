package online.aldotobing.warehouse.inventory.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CreateItemRequest {
    @NotBlank
    private String name;
    private String description;
}
