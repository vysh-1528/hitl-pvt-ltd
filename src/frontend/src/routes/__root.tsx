// ─── Root Route Layout ────────────────────────────────────────────────────────
// Wraps all pages with Navbar + Footer + WhatsApp chatbot.

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppChatbot } from "@/components/shared/WhatsAppChatbot";
import { Toaster } from "@/components/ui/sonner";
import { Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Sticky navigation */}
      <Navbar />

      {/* Page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

      {/* WhatsApp floating widget — rendered on every page */}
      <WhatsAppChatbot />

      {/* Toast notifications */}
      <Toaster richColors position="top-right" />
    </div>
  );
}
