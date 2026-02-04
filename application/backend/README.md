# Product API - Spring Boot Backend

A REST and GraphQL API built with Spring Boot for managing products.

## Technologies Used

- **Spring Boot**: 3.4.1
- **Java**: 17
- **Database**: H2 (In-Memory)
- **Build Tool**: Maven
- **Dependencies**:
  - spring-boot-starter-data-jpa
  - spring-boot-starter-web
  - spring-boot-starter-graphql
  - spring-boot-starter-test
  - H2 Database
  - Lombok

## Features

- RESTful API endpoints for product management
- GraphQL API with GraphiQL interface
- In-memory H2 database
- Pre-loaded with 10 sample shoe products
- CORS enabled for frontend integration

## API Endpoints

### Base URL: `http://localhost:8080`

| Method | Endpoint | Description | Response Code |
|--------|----------|-------------|---------------|
| GET | `/products` | Fetch all products | 200 OK |
| GET | `/products/{id}` | Fetch product by ID | 200 OK / 404 Not Found |
| POST | `/products` | Create a new product | 201 Created |
| DELETE | `/products/{id}` | Delete a product by ID | 204 No Content |

## GraphQL API

### GraphQL Endpoint: `http://localhost:8080/graphql`
### GraphiQL Interface: `http://localhost:8080/graphiql`

The GraphQL API provides an alternative way to interact with the product data. You can use the GraphiQL interface (interactive GraphQL IDE) to explore and test queries.

### GraphQL Schema

**Types:**
```graphql
type Product {
    id: ID!
    name: String!
    price: Float!
}

input ProductInput {
    name: String!
    price: Float!
}

type ProductFactory {
    id: ID!
    name: String!
    products: [Product!]
}

input ProductFactoryInput {
    name: String!
}
```

**Available Operations:**

#### Queries

**Get all products:**
```graphql
query {
  products {
    id
    name
    price
  }
}
```

**Get product by ID:**
```graphql
query {
  product(id: 1) {
    id
    name
    price
    factory {
      name
    }
  }
}
```

#### Mutations

**Create a new product:**
```graphql
mutation {
  createProduct(input: {name: "Jordan Air 1", price: 149.99}) {
    id
    name
    price
  }
}
```

**Delete a product:**
```graphql
mutation {
  deleteProduct(id: 1)
}
```

**Get all factories:**
```graphql
query {
  factories {
    id
    name
    products {
      id
      name
      price
    }
  }
}
```

**Get factory by ID:**
```graphql
query {
  factory(id: 1) {
    id
    name
    products {
      id
      name
      price
    }
  }
}
```

**Create a new factory:**
```graphql
mutation {
  createFactory(input: {name: "Nike Factory"}) {
    id
    name
  }
}
```

**Delete a factory:**
```graphql
mutation {
  deleteFactory(id: 1)
}
```

### Testing GraphQL with cURL

**Query all products:**
```bash
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ products { id name price } }"}'
```

**Create a product:**
```bash
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { createProduct(input: {name: \"Test Product\", price: 29.99}) { id name price } }"}'
```

**Query all factories:**
```bash
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ factories { id name products { id name price } } }"}'
```

**Query factory by ID:**
```bash
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ factory(id: 1) { id name products { id name price } } }"}'
```

**Create a factory:**
```bash
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { createFactory(input: {name: \"Nike Factory\"}) { id name } }"}'
```

**Delete a factory:**
```bash
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { deleteFactory(id: 1) }"}'
```

## Getting Started

### Prerequisites

- Java 17 or higher
- Maven 3.6 or higher

### Installation & Running

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The server will start on `http://localhost:8080`

### Accessing H2 Console

The H2 database console is available at: `http://localhost:8080/h2-console`

- **JDBC URL**: `jdbc:h2:mem:productdb`
- **Username**: `sa`
- **Password**: (leave empty)

## Testing with Postman

Import the Postman collection file: `Product_API.postman_collection.json`

### Example API Calls

**Get All Products:**
```bash
curl http://localhost:8080/products
```

**Get Product by ID:**
```bash
curl http://localhost:8080/products/1
```

**Create New Product:**
```bash
curl -X POST http://localhost:8080/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Jordan Air 1","price":149.99}'
```

**Delete Product:**
```bash
curl -X DELETE http://localhost:8080/products/1
```

## Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/example/productapi/
│   │   │   ├── config/
│   │   │   │   └── DataLoader.java
│   │   │   ├── controller/
│   │   │   │   ├── ProductController.java
│   │   │   │   ├── ProductGraphQLController.java
│   │   │   │   ├── ProductFactoryController.java
│   │   │   │   └── ProductFactoryGraphQLController.java
│   │   │   ├── dto/
│   │   │   │   └── graphl/
│   │   │   │       ├── ProductInput.java
│   │   │   │       └── ProductFactoryInput.java
│   │   │   ├── entity/
│   │   │   │   ├── Product.java
│   │   │   │   └── ProductFactory.java
│   │   │   ├── facade/
│   │   │   │   ├── ProductFacade.java
│   │   │   │   └── ProductFactoryFacade.java
│   │   │   ├── repository/
│   │   │   │   ├── ProductRepository.java
│   │   │   │   └── ProductFactoryRepository.java
│   │   │   ├── service/
│   │   │   │   ├── ProductService.java
│   │   │   │   └── ProductFactoryService.java
│   │   │   └── ProductApiApplication.java
│   │   └── resources/
│   │       ├── graphql/
│   │       │   └── schema.graphqls
│   │       └── application.properties
│   └── test/
├── pom.xml
└── README.md
```

## Sample Products

The application is pre-loaded with 10 shoe products:
1. Nike Air Max 90 - $129.99
2. Adidas Ultraboost 22 - $189.99
3. Puma RS-X - $99.99
4. New Balance 574 - $84.99
5. Converse Chuck Taylor - $59.99
6. Vans Old Skool - $69.99
7. Reebok Classic Leather - $74.99
8. Asics Gel-Kayano 29 - $159.99
9. Saucony Jazz Original - $64.99
10. Under Armour HOVR Phantom - $139.99
