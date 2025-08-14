import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  RouterProvider,
  useNavigate,
} from "react-router-dom";
import { CompanyProvider } from "./contexts/CompanyContext";
import App, { HomePage } from "./App";
import Enterprises from "./routes/Enterprises";

function HomePageWithNav() {
  const navigate = useNavigate();
  return <HomePage navigate={navigate} />;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <App>
        <HomePageWithNav />
      </App>
    ),
  },
  {
    path: "/enterprises",
    element: (
      <App>
        <Enterprises />
      </App>
    ),
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CompanyProvider>
      <RouterProvider router={router} />
    </CompanyProvider>
  </React.StrictMode>
);
