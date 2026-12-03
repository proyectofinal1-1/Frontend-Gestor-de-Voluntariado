import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { VoluntariadoProvider } from "./context/VoluntariadoContext";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <VoluntariadoProvider>
      <App />
    </VoluntariadoProvider>
  </BrowserRouter>
);
