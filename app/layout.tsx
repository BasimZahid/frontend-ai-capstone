import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Settings Form", description: "Simple settings form" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
