db.items.deleteMany({})
db.variants.deleteMany({})
db.sales.deleteMany({})

print("Creating sample items...")
var items = [
  {
    _id: ObjectId(),
    name: "Classic T-Shirt",
    description: "Comfortable cotton t-shirt available in multiple colors and sizes"
  },
  {
    _id: ObjectId(), 
    name: "Denim Jeans",
    description: "Classic blue denim jeans with regular fit"
  },
  {
    _id: ObjectId(),
    name: "Hooded Sweatshirt",
    description: "Warm cotton sweatshirt with hood and front pocket"
  },
  {
    _id: ObjectId(),
    name: "Summer Shorts",
    description: "Lightweight cotton shorts perfect for summer"
  },
  {
    _id: ObjectId(),
    name: "Winter Jacket",
    description: "Insulated jacket for cold weather protection"
  }
]

var insertedItems = db.items.insertMany(items)
var itemIds = insertedItems.insertedIds

print("Created " + insertedItems.insertedCount + " items")

print("Creating sample variants...")

var tshirtId = itemIds[0]
var tshirtVariants = [
  {
    _id: ObjectId(),
    sku: "TS001-White-S",
    itemId: tshirtId.valueOf(),
    attributes: "Color: White, Size: S",
    price: 18.99,
    stock: 100
  },
  {
    _id: ObjectId(),
    sku: "TS001-White-M", 
    itemId: tshirtId.valueOf(),
    attributes: "Color: White, Size: M",
    price: 18.99,
    stock: 100
  },
  {
    _id: ObjectId(),
    sku: "TS001-White-L",
    itemId: tshirtId.valueOf(),
    attributes: "Color: White, Size: L",
    price: 18.99,
    stock: 85
  },
  {
    _id: ObjectId(),
    sku: "TS001-Blue-M",
    itemId: tshirtId.valueOf(),
    attributes: "Color: Blue, Size: M", 
    price: 19.99,
    stock: 75
  },
  {
    _id: ObjectId(),
    sku: "TS001-Red-L",
    itemId: tshirtId.valueOf(),
    attributes: "Color: Red, Size: L",
    price: 19.99,
    stock: 60
  }
]

var jeansId = itemIds[1]
var jeansVariants = [
  {
    _id: ObjectId(),
    sku: "DJ002-Blue-30",
    itemId: jeansId.valueOf(),
    attributes: "Color: Blue, Size: 30",
    price: 49.99,
    stock: 40
  },
  {
    _id: ObjectId(),
    sku: "DJ002-Blue-32",
    itemId: jeansId.valueOf(),
    attributes: "Color: Blue, Size: 32",
    price: 49.99,
    stock: 35
  },
  {
    _id: ObjectId(),
    sku: "DJ002-Black-32",
    itemId: jeansId.valueOf(),
    attributes: "Color: Black, Size: 32",
    price: 54.99,
    stock: 25
  }
]

var sweatshirtId = itemIds[2]
var sweatshirtVariants = [
  {
    _id: ObjectId(),
    sku: "HS003-Gray-M",
    itemId: sweatshirtId.valueOf(),
    attributes: "Color: Gray, Size: M",
    price: 34.99,
    stock: 30
  },
  {
    _id: ObjectId(),
    sku: "HS003-Navy-L",
    itemId: sweatshirtId.valueOf(),
    attributes: "Color: Navy, Size: L",
    price: 34.99,
    stock: 20
  }
]

var shortsId = itemIds[3]
var shortsVariants = [
  {
    _id: ObjectId(),
    sku: "SS004-Red-S",
    itemId: shortsId.valueOf(),
    attributes: "Color: Red, Size: S",
    price: 24.99,
    stock: 45
  },
  {
    _id: ObjectId(),
    sku: "SS004-Blue-M",
    itemId: shortsId.valueOf(),
    attributes: "Color: Blue, Size: M",
    price: 24.99,
    stock: 40
  }
]

var jacketId = itemIds[4]
var jacketVariants = [
  {
    _id: ObjectId(),
    sku: "WJ005-Black-M",
    itemId: jacketId.valueOf(),
    attributes: "Color: Black, Size: M",
    price: 89.99,
    stock: 15
  },
  {
    _id: ObjectId(),
    sku: "WJ005-Green-L",
    itemId: jacketId.valueOf(),
    attributes: "Color: Green, Size: L",
    price: 89.99,
    stock: 12
  }
]

var allVariants = tshirtVariants.concat(jeansVariants, sweatshirtVariants, shortsVariants, jacketVariants)

var insertedVariants = db.variants.insertMany(allVariants)
print("Created " + insertedVariants.insertedCount + " variants")

print("Creating sample sales records...")

var variantIds = insertedVariants.insertedIds
var sampleSales = [
  {
    _id: ObjectId(),
    variantId: variantIds[0].valueOf(),
    quantity: 2,
    timestamp: new ISODate("2025-09-15T10:30:00Z")
  },
  {
    _id: ObjectId(),
    variantId: variantIds[3].valueOf(),
    quantity: 1,
    timestamp: new ISODate("2025-09-16T14:15:00Z")
  },
  {
    _id: ObjectId(),
    variantId: variantIds[5].valueOf(),
    quantity: 3,
    timestamp: new ISODate("2025-09-17T09:45:00Z")
  },
  {
    _id: ObjectId(),
    variantId: variantIds[7].valueOf(),
    quantity: 1,
    timestamp: new ISODate("2025-09-18T16:20:00Z")
  },
  {
    _id: ObjectId(),
    variantId: variantIds[10].valueOf(),
    quantity: 2,
    timestamp: new ISODate("2025-09-19T11:10:00Z")
  }
]

// Insert sales records
var insertedSales = db.sales.insertMany(sampleSales)
print("Created " + insertedSales.insertedCount + " sales records")

print("Sample data generation completed!")
print("Items: " + insertedItems.insertedCount)
print("Variants: " + insertedVariants.insertedCount) 
print("Sales: " + insertedSales.insertedCount)

// Create indexes for better performance
print("Creating indexes...")
db.items.createIndex({ "name": 1 })
db.variants.createIndex({ "sku": 1 }, { unique: true })
db.variants.createIndex({ "itemId": 1 })
db.sales.createIndex({ "variantId": 1 })
db.sales.createIndex({ "timestamp": -1 })

print("Indexes created successfully!")