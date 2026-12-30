
import type { Metadata } from "next";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import "./globals.css";

export const metadata: Metadata = {
  title: "Algo Lab | Algorithm Learning Platform",
  description:
    "Visualize algorithms, analyze complexity, and explore data structures interactively.",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <div className="app-layout">
          <Sidebar />

          <div className="app-main">
            <Header />

            <main className="app-content">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
