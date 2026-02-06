import React from "react";
import ReactDOM from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import App from "./App.jsx";
import "./index.css";

registerSW({
  onNeedRefresh() {
    // A new service worker is waiting to activate.
    console.info("نسخه جدید آماده است؛ صفحه را تازه‌سازی کنید.");
  },
  onOfflineReady() {
    console.info("اپلیکیشن برای استفاده آفلاین آماده است.");
  }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
