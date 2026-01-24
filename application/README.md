# ReactJS + Spring Boot + GraphQL Practice Application

A full-stack sample application built with React frontend and Spring Boot backend for managing and displaying product information.

## Project Overview

This project consists of two main components:
1. **Backend**: Spring Boot REST API with H2 in-memory database
2. **Frontend**: React web application with routing and API integration

## Architecture

```
application/
├── backend/          # Spring Boot REST API
│   ├── src/
│   ├── pom.xml
│   └── README.md
├── frontend/         # React Application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
└── README.md        # This file
```

## Quick Start

### Prerequisites

- **Java**: 17 or higher
- **Maven**: 3.6 or higher
- **Node.js**: 14 or higher
- **npm**: 6 or higher

### Starting the Backend

1. Open a terminal and navigate to the backend directory:
```bash
cd backend
```

2. Build and run the Spring Boot application:
```bash
mvn clean install
mvn spring-boot:run
```

The backend server will start on `http://localhost:8080`

### Starting the Frontend

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies (first time only):
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will open automatically in your browser at `http://localhost:3000`

## Features

### Backend Features
- RESTful API with 3 endpoints (GET all, GET by ID, POST)
- H2 in-memory database
- Pre-loaded with 10 sample shoe products
- JPA/Hibernate for data persistence
- Lombok for reducing boilerplate code
- CORS enabled for frontend integration
- Postman collection included for API testing

### Frontend Features
- Two-page application (Home and Product pages)
- Reusable Header and Footer components
- Client-side routing with React Router
- API integration for fetching product data
- Responsive design with CSS
- Error handling and loading states

## API Documentation

### Base URL
`http://localhost:8080`

### Endpoints

| Method | Endpoint | Description | Response |
|--------|----------|-------------|----------|
| GET | `/products` | Get all products | 200 OK |
| GET | `/products/{id}` | Get product by ID | 200 OK / 404 |
| POST | `/products` | Create new product | 201 Created |

### Example Request
```bash
curl http://localhost:8080/products/1
```

### Example Response
```json
{
  "id": 1,
  "name": "Nike Air Max 90",
  "price": 129.99
}
```

## Testing

### Backend Testing
1. Import the Postman collection: `backend/Product_API.postman_collection.json`
2. Or use curl commands (see backend/README.md)
3. Access H2 console at: `http://localhost:8080/h2-console`

### Frontend Testing
1. Ensure backend is running
2. Navigate to `http://localhost:3000`
3. Click on the featured product image to navigate to the product details page

## Technology Stack

### Backend
- Spring Boot 3.4.1
- Spring Data JPA
- H2 Database
- Lombok
- Maven
- Java 17

### Frontend
- React 18.2.0
- React Router 6.20.1
- JavaScript (ES6+)
- CSS3
- npm

## Project Structure Details

For detailed information about each component:
- Backend: See `backend/README.md`
- Frontend: See `frontend/README.md`

## Notes

- Make sure to start the backend before starting the frontend
- The backend runs on port 8080
- The frontend runs on port 3000
- CORS is configured to allow requests from the frontend
- The H2 database is in-memory and resets on application restart
- Sample data is automatically loaded on application startup

## Troubleshooting

**Backend won't start:**
- Ensure Java 17+ is installed: `java -version`
- Check if port 8080 is available
- Verify Maven is installed: `mvn -version`

**Frontend won't start:**
- Ensure Node.js is installed: `node -version`
- Delete `node_modules` and run `npm install` again
- Check if port 3000 is available

**API calls failing:**
- Verify backend is running on http://localhost:8080
- Check browser console for CORS errors
- Ensure CORS is enabled in ProductController.java

## License

This is a practice/sample application for learning purposes.
