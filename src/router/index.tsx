import { lazy, Suspense } from "react";
import type { ReactNode } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { Loader } from "../components/ui/Loader";
import { useAuth } from "../context/AuthContext";

const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const Services = lazy(() => import("../pages/Services"));
const Projects = lazy(() => import("../pages/Projects"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Contact = lazy(() => import("../pages/Contact"));
const Consultation = lazy(() => import("../pages/Consultation"));
const Login = lazy(() => import("../pages/Login"));
const AdminLayout = lazy(() => import("../pages/admin/AdminLayout"));
const AdminDashboard = lazy(() => import("../pages/admin/AdminDashboard"));

function withSuspense(element: ReactNode) {
  return <Suspense fallback={<Loader fullScreen />}>{element}</Suspense>;
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: withSuspense(<Home />) },
      { path: "tentang", element: withSuspense(<About />) },
      { path: "layanan", element: withSuspense(<Services />) },
      { path: "proyek", element: withSuspense(<Projects />) },
      { path: "galeri", element: withSuspense(<Gallery />) },
      { path: "kontak", element: withSuspense(<Contact />) },
      { path: "konsultasi", element: withSuspense(<Consultation />) },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
  {
    path: "/login",
    element: withSuspense(<Login />),
  },
  {
    path: "/admin",
    element: <ProtectedRoute>{withSuspense(<AdminLayout />)}</ProtectedRoute>,
    children: [
      { index: true, element: withSuspense(<AdminDashboard />) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
