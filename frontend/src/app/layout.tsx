import type { Metadata } from "next";
import "@/styles/globals.css";
import "leaflet/dist/leaflet.css";
import { ReduxProvider } from "@/store/ReduxProvider";

export const metadata: Metadata = {
  title: "RescueNet - Real-Time Community Emergency Response",
  description: "Send 3-second SOS alerts, share live GPS via WebSocket, and track emergency dispatch in real time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
