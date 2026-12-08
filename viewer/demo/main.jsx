import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { setWorkerSrc } from "../src/index.js";
import App from "./App.jsx";
import "./demo.css";

setWorkerSrc(workerSrc);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
