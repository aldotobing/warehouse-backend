# Warehouse Management System

A RESTful warehouse management system built with Spring Boot and MongoDB that supports inventory tracking, variant management, and sales processing with out-of-stock prevention.

## Features

- Comprehensive CRUD operations for items, variants, and sales
- Out-of-stock prevention with atomic operations
- RESTful API endpoints
- MongoDB data persistence
- Sample data generation script

## Prerequisites

- Java 17 or higher
- Maven
- MongoDB access (local or MongoDB Atlas)

## How to Run the Application

### 1. Clone and Navigate to Project Directory

```bash
git clone https://github.com/aldotobing/warehouse-backend.git
cd warehouse-backend
```

### 2. Configure MongoDB Connection

Update `src/main/resources/application.properties` with your MongoDB connection string:

```properties
spring.data.mongodb.uri=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/warehouse
```

### 3. Ensure Java 17 is Used

If you have multiple Java versions installed, ensure Maven uses Java 17:

**Windows:**
```cmd
set JAVA_HOME=C:\Program Files\Java\jdk-17.0.12
```

**Linux/Mac:**
```bash
export JAVA_HOME=/path/to/java-17
```

### 4. Run the Application

```bash
mvnw.cmd spring-boot:run  # Windows
# or
./mvnw spring-boot:run    # Linux/Mac
```

The application will start on `http://localhost:8080`.

## Database Schema

### Items Collection
Stores product catalog items

```javascript
{
  _id: ObjectId,
  name: String,           // Required
  description: String     // Optional
}
```

### Variants Collection
Stores specific product variants with stock and pricing

```javascript
{
  _id: ObjectId,
  sku: String,            // Required, unique identifier
  itemId: String,         // Required, reference to Items collection
  attributes: String,     // Optional, e.g., "Color: Blue, Size: M"
  price: Number,          // Required, decimal value
  stock: Number           // Required, integer value
}
```

### Sales Collection
Tracks sales records

```javascript
{
  _id: ObjectId,
  variantId: String,      // Required, reference to Variants collection
  quantity: Number,       // Required
  timestamp: Date         // Required, auto-generated
}
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Retrieve all items |
| GET | `/api/items/{id}` | Retrieve a specific item by ID |
| POST | `/api/items` | Create a new item |
| PUT | `/api/items/{id}` | Update an existing item |
| DELETE | `/api/items/{id}` | Delete an item |
| GET | `/api/variants` | Retrieve all variants |
| GET | `/api/variants/{id}` | Retrieve a specific variant by ID |
| GET | `/api/variants/item/{itemId}` | Get all variants for an item |
| POST | `/api/variants` | Create a new variant |
| PUT | `/api/variants/{id}` | Update an existing variant |
| DELETE | `/api/variants/{id}` | Delete a variant |
| GET | `/api/sales` | Retrieve all sales |
| GET | `/api/sales/{id}` | Retrieve a specific sale by ID |
| POST | `/api/sales` | Process a new sale |

## API Examples

### Creating an Item

```bash
curl -X POST http://localhost:8080/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop for developers"
  }'
```

**Response Body:**
```json
{
  "status": 201,
  "success": true,
  "message": "Item created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Laptop",
    "description": "High-performance laptop for developers"
  },
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `201 Created`

### Creating a Variant (replace itemId with actual item ID)

```bash
curl -X POST http://localhost:8080/api/variants \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "LAP001-Intel-i7",
    "itemId": "YOUR_ITEM_ID_HERE",
    "attributes": "Processor: Intel i7, RAM: 16GB",
    "price": 1299.99,
    "stock": 10
  }'
```

**Response Body:**
```json
{
  "status": 201,
  "success": true,
  "message": "Variant created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "sku": "LAP001-Intel-i7",
    "itemId": "YOUR_ITEM_ID_HERE",
    "attributes": "Processor: Intel i7, RAM: 16GB",
    "price": 1299.99,
    "stock": 10
  },
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `201 Created`

### Processing a Sale (replace variantId with actual variant ID)

```bash
curl -X POST http://localhost:8080/api/sales \
  -H "Content-Type: application/json" \
  -d '{
    "variantId": "YOUR_VARIANT_ID_HERE",
    "quantity": 2
  }'
```

**Response Body:**
```json
{
  "status": 201,
  "success": true,
  "message": "Sale processed successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "variantId": "YOUR_VARIANT_ID_HERE",
    "quantity": 2,
    "timestamp": "2025-10-07T07:15:30.123Z"
  },
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `201 Created`

### Getting All Items

```bash
curl -X GET http://localhost:8080/api/items
```

**Response Body:**
```json
{
  "status": 200,
  "success": true,
  "message": "Items retrieved successfully",
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "Laptop",
      "description": "High-performance laptop for developers"
    }
  ],
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `200 OK`

### Getting a Specific Item

```bash
curl -X GET http://localhost:8080/api/items/YOUR_ITEM_ID_HERE
```

**Response Body:**
```json
{
  "status": 200,
  "success": true,
  "message": "Item retrieved successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Laptop",
    "description": "High-performance laptop for developers"
  },
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `200 OK`

### Updating an Item (replace itemId with actual item ID)

```bash
curl -X PUT http://localhost:8080/api/items/YOUR_ITEM_ID_HERE \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Laptop Name",
    "description": "Updated description for the laptop"
  }'
```

**Response Body:**
```json
{
  "status": 200,
  "success": true,
  "message": "Item updated successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Updated Laptop Name",
    "description": "Updated description for the laptop"
  },
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `200 OK`

### Deleting an Item (replace itemId with actual item ID)

```bash
curl -X DELETE http://localhost:8080/api/items/YOUR_ITEM_ID_HERE
```

**Response Body:**
```json
{
  "status": 200,
  "success": true,
  "message": "Item deleted successfully",
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `200 OK`

### Error Handling Examples

**Response Body:**
```json
{
  "status": 400,
  "success": false,
  "message": "Not enough stock",
  "data": null,
  "errors": [
    "OUT_OF_STOCK"
  ],
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `400 Bad Request`

**Response Body:**
```json
{
  "status": 404,
  "success": false,
  "message": "Item not found with ID: invalid-id",
  "data": null,
  "errors": [
    "NOT_FOUND"
  ],
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `404 Not Found`

**Response Body:**
```json
{
  "status": 400,
  "success": false,
  "message": "Validation failed: name must not be blank",
  "data": null,
  "errors": [
    "VALIDATION_ERROR"
  ],
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `400 Bad Request`

**Response Body:**
```json
{
  "status": 500,
  "success": false,
  "message": "An unexpected error occurred",
  "data": null,
  "errors": [
    "INTERNAL_ERROR"
  ],
  "timestamp": "2025-10-07T07:15:30"
}
```

**HTTP Status Code:** `500 Internal Server Error`

## Design Decisions

### 1. MongoDB with Spring Data
- Chose MongoDB for its flexibility in handling product variations and schema evolution
- Spring Data MongoDB provides excellent integration with Spring Boot

### 2. Atomic Operations for Stock Management
- Used MongoDB's `findAndModify` operation with atomic updates
- Prevents race conditions during concurrent sales
- Ensures stock consistency and prevents overselling

### 3. Three-Tier Architecture
- Controller: Handles HTTP requests and responses
- Service: Contains business logic
- Repository: Manages data persistence
- Clear separation of concerns improves maintainability

### 4. Lombok Integration
- Reduces boilerplate code
- Improves code readability and maintainability

### 5. Validation and Exception Handling
- Uses Jakarta Validation for input validation
- Custom exception handling with structured error responses
- Prevents invalid data from entering the system

### 6. Out-of-Stock Prevention
- Implements atomic stock checks and updates
- Throws `OutOfStockException` when insufficient stock
- Maintains data integrity during concurrent transactions

## Assumptions

1. **Single Warehouse**: The system assumes inventory is managed in a single warehouse location
2. **Variant Pricing**: Each variant has its own price, allowing for different pricing per variant
3. **Stock Tracking**: Stock is tracked at the variant level (not aggregated at the item level)
4. **Sales Impact**: Each sale automatically reduces inventory stock atomically
5. **Data Consistency**: MongoDB's eventual consistency is acceptable for this use case
6. **User Roles**: All users have the same permissions (in a production system, role-based access would be needed)

## Importing Sample Data to MongoDB

### Method 1: MongoDB Atlas Web Interface

1. Go to your MongoDB Atlas cluster
2. Navigate to "Database" → Collections
3. Select your `warehouse` database
4. Click "Insert Document" and switch to "Insert Many" mode
5. Copy and paste the contents of `mongo_sample_data.js` file
6. Run the script to populate your database with sample data

### Method 2: MongoDB Shell

1. Connect to your MongoDB instance using the MongoDB Shell & Execute the sample data script

`mongo_sample_data.js`

```bash
mongosh "mongodb+srv://<USERNAME>:<PASSWORD>@<CLUSTER>.mongodb.net/warehouse" --file mongo_sample_data.js
```

### Method 3: MongoDB Compass

1. Open MongoDB Compass
2. Connect to your database
3. Select the `warehouse` database
4. Click on "Shell" at the bottom
5. Copy and paste the entire content from `mongo_sample_data.js`
6. Execute the commands

### Sample Data Contents

The sample data script creates:

- 5 sample items (T-Shirt, Jeans, Sweatshirt, Shorts, Jacket)
- 12 sample variants across the items (different sizes, colors, etc.)
- 5 sample sales records
- Required indexes for performance

After importing the sample data, you can immediately test all API endpoints with realistic data.

## Error Handling

The application provides structured error responses:

- `404 NOT_FOUND`: Resource not found
- `400 BAD_REQUEST`: OutOfStockException or validation errors
- `500 INTERNAL_SERVER_ERROR`: Generic server errors

Example error response:
```json
{
  "error": "OUT_OF_STOCK",
  "message": "Not enough stock"
}
```

## Running Tests

To run the included tests:

```bash
mvnw.cmd test
```

## Built With

- Spring Boot 3.5.6
- Java 17
- MongoDB
- Spring Data MongoDB
- Lombok
- Maven
- Jakarta Validation

## Notes

- The application is configured for Java 17; ensure your environment matches this requirement
- The sample data script includes indexes for optimal performance
- This project includes a basic React-based frontend application for development and testing purposes. The frontend provides simple UI interfaces to interact with the warehouse management API endpoints for testing functionality. It includes basic CRUD operations for items, variants, and sales with a simple form-based interface.

  ### Running the Frontend

  #### Prerequisites
  - Node.js (v16 or higher)
  - npm or yarn

  #### Development Setup
  1. Navigate to the frontend directory:
     ```bash
     cd frontend
     ```

  2. Install dependencies:
     ```bash
     npm install
     ```

  3. Start the development server:
     ```bash
     npm start
     ```
     
     The frontend will start at `http://localhost:3000` and will connect to the backend at `http://localhost:8080` by default.

  4. Access the frontend at `http://localhost:3000`

  #### Production Build
  To create a production build of the frontend:
  ```bash
  cd frontend
  npm run build
  ```

  The build artifacts will be stored in the `build/` directory and can be served by a web server or integrated into the Spring Boot application.
- For Dev purpose only.