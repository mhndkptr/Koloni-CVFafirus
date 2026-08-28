import { lazy, Suspense } from "react";
import type { ReactNode } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { Loader } from "../components/ui/Loader";
import { RouteLoadingIndicator } from "../components/ui/TopLoadingBar";
import { useAuth } from "../context/AuthContext";
import { breadcrumbSchema, organizationSchema, Seo, type SeoProps } from "../components/seo/Seo";

const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const Services = lazy(() => import("../pages/Services"));
const Projects = lazy(() => import("../pages/Projects"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Contact = lazy(() => import("../pages/Contact"));
const Login = lazy(() => import("../pages/Login"));
const AdminLayout = lazy(() => import("../pages/admin/AdminLayout"));
const AdminDashboard = lazy(() => import("../pages/admin/AdminDashboard"));

function withSuspense(element: ReactNode) {
  return (
    <Suspense fallback={<><RouteLoadingIndicator /><Loader fullScreen /></>}>
      {element}
    </Suspense>
  );
}

function seoPage(element: ReactNode, seo: SeoProps) {
  return withSuspense(<><Seo {...seo} />{element}</>);
}

const breadcrumb = (name: string, path: string) => breadcrumbSchema([
  { name: "Beranda", path: "/" },
  { name, path },
]);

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
      { index: true, element: seoPage(<Home />, { title: "Jasa Arsitektur & Desain Interior Bandung", description: "CV Fafirus Jaya Berkah melayani arsitektur, desain interior, renovasi, lansekap, dan presentasi VR untuk hunian serta ruang komersial.", path: "/", schema: organizationSchema }) },
      { path: "tentang", element: seoPage(<About />, { title: "Tentang Kami", description: "Kenali CV Fafirus Jaya Berkah, tim lintas disiplin yang memadukan arsitektur, desain interior, teknologi, dan pelaksanaan proyek.", path: "/tentang", schema: breadcrumb("Tentang Kami", "/tentang") }) },
      { path: "layanan", element: seoPage(<Services />, { title: "Layanan Arsitektur, Interior & Renovasi", description: "Temukan layanan arsitektur residensial, desain interior, bangunan komersial, renovasi, lansekap, dan presentasi VR dari CV Fafirus.", path: "/layanan", schema: breadcrumb("Layanan", "/layanan") }) },
      { path: "proyek", element: seoPage(<Projects />, { title: "Portofolio Proyek Arsitektur & Interior", description: "Lihat portofolio proyek arsitektur, interior, renovasi, lansekap, dan pengalaman VR yang telah dikerjakan CV Fafirus Jaya Berkah.", path: "/proyek", schema: breadcrumb("Proyek", "/proyek") }) },
      { path: "galeri", element: seoPage(<Gallery />, { title: "Galeri Desain & Pengerjaan Proyek", description: "Jelajahi galeri dokumentasi desain interior, arsitektur, dan pengerjaan proyek CV Fafirus dari tahap gagasan hingga terwujud.", path: "/galeri", schema: breadcrumb("Galeri", "/galeri") }) },
      { path: "kontak", element: seoPage(<Contact />, { title: "Konsultasi Arsitektur & Interior", description: "Konsultasikan kebutuhan arsitektur, desain interior, renovasi, atau VR interior Anda bersama tim CV Fafirus di Bandung dan Jabodetabek.", path: "/kontak", schema: breadcrumb("Kontak", "/kontak") }) },
      { path: "konsultasi", element: <Navigate to="/kontak" replace /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
  {
    path: "/login",
    element: seoPage(<Login />, { title: "Login Admin", description: "Halaman masuk administrator CV Fafirus.", path: "/login", noIndex: true }),
  },
  {
    path: "/admin",
    element: <ProtectedRoute>{seoPage(<AdminLayout />, { title: "Dashboard Admin", description: "Dashboard administrator CV Fafirus.", path: "/admin", noIndex: true })}</ProtectedRoute>,
    children: [
      { index: true, element: withSuspense(<AdminDashboard />) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
