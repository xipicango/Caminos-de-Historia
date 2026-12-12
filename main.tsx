import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HistoryApp } from "@/components/history/HistoryApp";
import { Toaster } from "@/components/ui/sonner";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HistoryApp />
    <Toaster position="top-center" richColors closeButton />
  </StrictMode>,
);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
