import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ShopProvider } from "./lib/shop";
import "./index.css";
import "./site.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <ShopProvider>
      <App />
    </ShopProvider>
  </StrictMode>
);
