import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Buffer } from "buffer";

window.Buffer = Buffer;
window.global = window;

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <App />
);