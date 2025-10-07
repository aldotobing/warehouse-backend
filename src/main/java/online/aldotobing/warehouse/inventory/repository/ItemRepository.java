package online.aldotobing.warehouse.inventory.repository;

import online.aldotobing.warehouse.inventory.model.Item;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ItemRepository extends MongoRepository<Item, String> {
}
