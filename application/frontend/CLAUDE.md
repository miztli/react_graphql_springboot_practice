# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the React frontend for a full-stack product management application. It integrates with a Spring Boot backend API running on `http://localhost:8080`. The project name mentions GraphQL, but the current implementation uses REST API calls.

## Development Commands

### Start Development Server
```bash
npm start
```
Opens browser at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Run Tests
```bash
npm test
```

## Architecture

### Technology Stack
- **React**: 18.2.0 with functional components and hooks
- **React Router**: 6.20.1 for client-side routing
- **Build Tool**: Create React App (react-scripts 5.0.1)
- **No state management library**: Uses React hooks (useState, useEffect)

### Project Structure
```
src/
├── components/      # Reusable UI components (Header, Footer)
├── pages/           # Page-level components (HomePage, ProductPage)
├── App.js           # Router configuration with Routes
└── index.js         # Application entry point
```

### Routing Architecture
All routes defined in `App.js`:
- `/` - HomePage (featured product with navigation link)
- `/product` - ProductPage (fetches and displays product ID 1)

### Component Patterns
- Each component has a co-located CSS file (e.g., `Header.js` + `Header.css`)
- Pages include Header and Footer components
- ProductPage demonstrates API integration pattern with loading/error states

### Backend Integration
The frontend expects a Spring Boot backend API:
- **Base URL**: `http://localhost:8080`
- **CORS**: Backend must allow requests from `http://localhost:3000`
- **Current Endpoint Used**: `GET /products/1` (hardcoded in ProductPage.js:12)
- **Data Format**: JSON with `{id, name, price}` structure

### Key Implementation Details
- All API calls use native `fetch()` (no axios or other HTTP client)
- State management is local to components (no Redux/Context)
- Product price must have a `.toFixed(2)` method, implying numeric type
- Error handling is implemented but basic (displays error message as string)

## Important Notes
- Backend must be running before starting frontend development
- The application currently only fetches product ID 1 (not dynamic)
- No authentication or user management implemented
- No form validation or input sanitization implemented yet
- When a new page is added, ask if a new navigation link should be created in Header