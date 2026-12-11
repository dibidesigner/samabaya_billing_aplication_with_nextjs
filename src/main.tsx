// src/main.tsx or main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import App from './App';
import { store } from './redux/store';  // Make sure store.ts is correctly exported
import './index.css';
import "./App.css"
import ErrorBoundary from "./pages/ErrorBoundary";
import { SocketProvider } from './socket/SocketProvider';

ReactDOM.createRoot(document.getElementById('root')!).render(

  <Provider store={store}>
    <BrowserRouter>
      <LocalizationProvider dateAdapter={AdapterDayjs}>

        <ErrorBoundary>
          <App />
        </ErrorBoundary>

      </LocalizationProvider>
    </BrowserRouter>
  </Provider>

);
