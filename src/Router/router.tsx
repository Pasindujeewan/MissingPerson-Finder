import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "../App";
import { AddPersonForm } from "../Pages/AddPersonForm";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/AddPersonForm",
    element: <AddPersonForm />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
