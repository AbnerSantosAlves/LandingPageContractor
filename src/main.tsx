import { createRoot } from "react-dom/client";
import App from "./routes/index";
import { AppErrorBoundary } from "./components/app-error-boundary";
import "./styles.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The application root element was not found.");
}

createRoot(rootElement).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>,
);
