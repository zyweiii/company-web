import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "./redesign.css";
import "./organic-v2.css";
import "./home-rwd-fixes.css";
import "./editorial-pages.css";
import "./simple-page-heroes.css";
import "./motion.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
