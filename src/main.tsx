import ReactDOM from "react-dom/client";

import App from "./App";

import ThemeProvider from "./components/contexts/ThemeContext"

ReactDOM.createRoot(
  document.getElementById("root")!,
).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>,
);