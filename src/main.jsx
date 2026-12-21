import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
// AuthProvider makes the Supabase session available across the app.
import { AuthProvider } from './context/AuthContext';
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
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
