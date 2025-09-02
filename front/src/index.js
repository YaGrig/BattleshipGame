import React from "react";
import ReactDOM from "react-dom/client";
import { GameProvider } from "./context/game-context";
import "./index.css";

import { Links } from "./Routes";
import { Layout } from "./components/Layout";
import { UserProvider } from "./context/user-context";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <UserProvider>
      <GameProvider>
        <Layout>
          <Links />
        </Layout>
      </GameProvider>
    </UserProvider>
  </React.StrictMode>
);
