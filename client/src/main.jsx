import React, { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { store } from "./store/store";
import "./styles/index.css";
import AppLayout from "./layouts/AppLayout";
import AuthLayout from "./layouts/AuthLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { Loader } from "./components/ui";

const Landing = lazy(() => import("./pages/Landing"));
const Auth = lazy(() => import("./pages/Auth"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Builder = lazy(() => import("./pages/Builder"));
const Analyzer = lazy(() => import("./pages/Analyzer"));
const Matcher = lazy(() => import("./pages/Matcher"));
const Assistant = lazy(() => import("./pages/Assistant"));
const Templates = lazy(() => import("./pages/Templates"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));
const NotFound = lazy(() => import("./pages/NotFound"));

const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  { element: <AuthLayout />, children: [
    { path: "/login", element: <Auth mode="login" /> },
    { path: "/register", element: <Auth mode="register" /> },
    { path: "/forgot-password", element: <Auth mode="forgot" /> }
  ]},
  { element: <ProtectedRoute><AppLayout /></ProtectedRoute>, children: [
    { path: "/dashboard", element: <Dashboard /> },
    { path: "/builder", element: <Builder /> },
    { path: "/preview", element: <Builder previewOnly /> },
    { path: "/templates", element: <Templates /> },
    { path: "/analysis", element: <Analyzer /> },
    { path: "/jd-matcher", element: <Matcher /> },
    { path: "/assistant", element: <Assistant /> },
    { path: "/analytics", element: <Analytics /> },
    { path: "/profile", element: <Profile /> },
    { path: "/settings", element: <Settings /> }
  ]},
  { path: "*", element: <NotFound /> }
]);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <Suspense fallback={<Loader label="Opening workspace" />}>
        <RouterProvider router={router} />
      </Suspense>
    </Provider>
  </React.StrictMode>
);
