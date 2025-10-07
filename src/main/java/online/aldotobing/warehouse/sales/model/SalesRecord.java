package online.aldotobing.warehouse.sales.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "sales")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SalesRecord {
    @Id
    private String id;
    private String variantId;
    private int quantity;
    private Instant timestamp;
}
