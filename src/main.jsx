import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeProvider";
import { VapiProvider } from "./context/VapiProvider"; // Change this import path

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <VapiProvider>
          <App />
        </VapiProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
