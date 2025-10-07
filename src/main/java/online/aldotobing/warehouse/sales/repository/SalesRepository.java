package online.aldotobing.warehouse.sales.repository;

import online.aldotobing.warehouse.sales.model.SalesRecord;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface SalesRepository extends MongoRepository<SalesRecord, String> {
}
