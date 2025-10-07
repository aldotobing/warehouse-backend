package online.aldotobing.warehouse.inventory.service;

import online.aldotobing.warehouse.common.exception.OutOfStockException;
import online.aldotobing.warehouse.common.exception.ResourceNotFoundException;
import online.aldotobing.warehouse.inventory.model.Variant;
import online.aldotobing.warehouse.inventory.repository.VariantRepository;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.data.mongodb.core.FindAndModifyOptions;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InventoryService {
    private final VariantRepository variantRepository;
    private final MongoTemplate mongoTemplate;

    public InventoryService(VariantRepository variantRepository, MongoTemplate mongoTemplate) {
        this.variantRepository = variantRepository;
        this.mongoTemplate = mongoTemplate;
    }

    public List<Variant> getVariantsByItem(String itemId) {
        return variantRepository.findByItemId(itemId);
    }

    public Variant sellVariant(String variantId, int qty) {
        Query query = new Query(Criteria.where("_id").is(variantId).and("stock").gte(qty));
        Update update = new Update().inc("stock", -qty);
        FindAndModifyOptions options = new FindAndModifyOptions().returnNew(true);
        Variant updated = mongoTemplate.findAndModify(query, update, options, Variant.class);

        if (updated == null) {
            if (!variantRepository.existsById(variantId)) {
                throw new ResourceNotFoundException("Variant not found");
            }
            throw new OutOfStockException("Not enough stock");
        }

        return updated;
    }
}
