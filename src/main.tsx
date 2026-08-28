import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import { TopLoadingBarProvider } from "./components/ui/TopLoadingBar";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AppRouter } from "./router";
import "./styles/globals.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <TopLoadingBarProvider>
          <AppRouter />
          <Toaster position="top-center" richColors />
        </TopLoadingBarProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
);
