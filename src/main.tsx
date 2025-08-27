import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { AppProviders } from "./providers/AppProviders";
import "./index.css";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <StrictMode>
    <AppProviders />
  </StrictMode>,
);
