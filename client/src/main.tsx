import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

type Template = { id: number; name: string };

function App() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/templates")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setTemplates)
      .catch(() => setError("Cannot reach the API. Is the server running?"));
  }, []);

  return (
    <main>
      <h1>Nepal Legal Document Platform</h1>
      {error && <p role="alert">{error}</p>}
      <ul>
        {templates.map((t) => (
          <li key={t.id}>{t.name}</li>
        ))}
      </ul>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
