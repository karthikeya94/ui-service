# React UI Service

A modern, responsive UI for the Financial Risk Assessment & Compliance Platform. Built with React 19, Vite, and Vanilla CSS.

## Features

- **Dashboard**: Real-time system overview.
- **Transaction Ingestion**: Submit transactions for processing.
- **Risk Scoring**: Calculate and view risk scores.
- **Fraud Detection**: Analyze transactions and view fraud patterns.
- **Compliance**: Perform AML and sanctions checks.
- **Orchestration**: Manage transaction sagas.
- **Notifications**: Send and track multi-channel notifications.

## Prerequisites

- Node.js (v18 or higher)
- API Gateway running on port `8082` (configured in `vite.config.js` proxy)

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```
    The app will start at `http://localhost:5173`.

## Configuration

The application is configured to proxy API requests to the API Gateway.
Check `vite.config.js` for proxy settings:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8082',
      changeOrigin: true,
      secure: false,
    }
  }
}
```

## Project Structure

- `src/components`: Individual service components (Ingestion, Risk, Fraud, etc.)
- `src/App.jsx`: Main routing and layout
- `src/index.css`: Global styles and design system
