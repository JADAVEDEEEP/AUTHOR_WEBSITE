
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import { Analytics } from "@vercel/analytics/react";
  import "./index.css";
  import "./styles/polish.css";

  createRoot(document.getElementById("root")!).render(<><App /><Analytics /></>);
  