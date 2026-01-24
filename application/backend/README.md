# Product API - Spring Boot Backend

A RESTful API built with Spring Boot for managing products.

## Technologies Used

- **Spring Boot**: 3.4.1
- **Java**: 17
- **Database**: H2 (In-Memory)
- **Build Tool**: Maven
- **Dependencies**:
  - spring-boot-starter-data-jpa
  - spring-boot-starter-web
  - spring-boot-starter-test
  - H2 Database
  - Lombok

## Features

- RESTful API endpoints for product management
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

## Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/example/productapi/
│   │   │   ├── config/
│   │   │   │   └── DataLoader.java
│   │   │   ├── controller/
│   │   │   │   └── ProductController.java
│   │   │   ├── entity/
│   │   │   │   └── Product.java
│   │   │   ├── repository/
│   │   │   │   └── ProductRepository.java
│   │   │   ├── service/
│   │   │   │   └── ProductService.java
│   │   │   └── ProductApiApplication.java
│   │   └── resources/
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
