import "./App.css";
import SignInPage from "./pages/signIn";
import SignUpPage from "./pages/signup";
import ErrorPage from "./pages/error";
import Dashboard from "./pages/dashboard";
import PageDashboard from "./pages/PageDashboard";
import BalancePage from "./pages/balance";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <Dashboard />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/pagedashboard",
      element: <PageDashboard />,
    },
    {
      path: "/balance",
      element: <BalancePage />,
    },
    {
      path: "/login",
      element: <SignInPage />,
    },
    {
      path: "/register",
      element: <SignUpPage />,
    },
  ]);

  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
}

export default App;
