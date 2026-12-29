import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { Provider } from "react-redux";
import store from "./redux/store";
import "./styles/global.css";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Root element not found in index.html");
}

const root = createRoot(container);

root.render(
  <Provider store={store}>
    <AuthProvider>
      <App />
    </AuthProvider>
  </Provider>
);