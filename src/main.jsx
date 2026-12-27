import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
// AuthProvider makes the Supabase session available across the app.
import { AuthProvider } from './context/AuthContext';
// Approved user-submitted idioms shared by category pages and search.
import { IdiomsProvider } from './context/IdiomsContext';
import './tailwind.css';

// The future flags opt in early to React Router v7 behaviour, which also
// silences the startup deprecation warnings.
const routerFuture = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={routerFuture}>
      <AuthProvider>
        <IdiomsProvider>
          <App />
        </IdiomsProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
