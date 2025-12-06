import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Router } from "./Router/router";
import { ListContexProvider } from "./context/PersonListProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ListContexProvider>
      <Router />
    </ListContexProvider>
  </StrictMode>
);
