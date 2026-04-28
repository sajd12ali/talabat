import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Truk from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Truk />
  </StrictMode>
);
