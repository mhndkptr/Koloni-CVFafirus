import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { ScrollToTop } from "../ui/ScrollToTop";
import { ChatbotWidget } from "../chatbot/ChatbotWidget";

export function Layout() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      <Navbar />
      <main>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: "easeOut" }}>
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <ScrollToTop />
      <ChatbotWidget />
    </div>
  );
}
