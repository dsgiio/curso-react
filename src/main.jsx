import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import TaskPage from "./pages/TaskPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/task",
    element: <TaskPage />,
  },
]);

//Realizamos a inserção do componente App no elemento com id 'root' no HTML
createRoot(document.getElementById("root")).render(
  //O StrictMode ajuda a identificar problemas na aplicação
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
