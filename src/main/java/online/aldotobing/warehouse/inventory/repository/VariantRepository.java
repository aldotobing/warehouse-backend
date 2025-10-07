package online.aldotobing.warehouse.inventory.repository;

import online.aldotobing.warehouse.inventory.model.Variant;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface VariantRepository extends MongoRepository<Variant, String> {
    List<Variant> findByItemId(String itemId);
}
