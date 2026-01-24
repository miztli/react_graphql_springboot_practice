# Product Frontend - React Application

A React-based web application for displaying and browsing products.

## Technologies Used

- **React**: 18.2.0
- **React Router**: 6.20.1
- **Node.js**: Latest stable version
- **Package Manager**: npm

## Features

- Home page with featured product image
- Product details page with API integration
- Responsive design
- Reusable Header and Footer components
- Client-side routing with React Router

## Pages

### Home Page (`/`)
- Displays header with title "My react test app"
- Shows a featured product image
- Clickable link to navigate to Product Page
- Footer with sample links

### Product Page (`/product`)
- Displays header and footer (same as Home Page)
- Fetches and displays product details from backend API
- Shows product ID, name, and price
- Error handling for failed API requests

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Backend API running on `http://localhost:8080`

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

### Other Available Scripts

- `npm test` - Run tests
- `npm run build` - Create production build
- `npm run eject` - Eject from Create React App (one-way operation)

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── HomePage.css
│   │   ├── ProductPage.js
│   │   └── ProductPage.css
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
├── .gitignore
└── README.md
```

## API Integration

The Product Page fetches data from the backend API:
- **Endpoint**: `GET http://localhost:8080/products/1`
- **CORS**: Backend must be configured to allow requests from `http://localhost:3000`

## Notes

- Make sure the backend server is running before starting the frontend
- The application uses React Router for client-side navigation
- Placeholder image is used for the featured product on the home page
- Product details are fetched in real-time from the backend API
