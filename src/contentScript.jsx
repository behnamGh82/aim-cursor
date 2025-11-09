// src/contentScript.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
console.log("Content script loaded!");

const root = document.createElement("div");
root.id = "shooter-extension-root";
document.body.appendChild(root);

ReactDOM.createRoot(root).render(<App />);
console.log("React mounted");
