import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ControllerLogin from "./components/controller/ControllerLogin";
import ControllerRegister from "./components/controller/ControllerRegister";
import Dashboard from "./pages/dashboard/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import CreateandUpdate from "./pages/createAndupdate/CreateAndUpdate";
import PageNotFound from "./pages/404-page/PageNotFound";


const App = () => {
  const router = createBrowserRouter([
    {
      path: "/register",
      element: <ControllerRegister />,
    },
    {
      path: "/login",
      element: <ControllerLogin />,
    },
    {
      path: "/",
      element: (
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      ),
    },
    {
      path: "/CandU",
      element: (
        <PrivateRoute>
          <CreateandUpdate />
        </PrivateRoute>
      ),
    },
    {
      path: "/edit/:id",
      element: (
        <PrivateRoute>
          <CreateandUpdate />
        </PrivateRoute>
      ),
    },
    {
      path: "/*",
      element: <PageNotFound />,
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
