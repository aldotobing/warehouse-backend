package online.aldotobing.warehouse.inventory.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.math.BigDecimal;

@Document(collection = "variants")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Variant {
    @Id
    private String id;
    private String sku;
    private String itemId;
    private String attributes;
    private BigDecimal price;
    private Integer stock;
}
