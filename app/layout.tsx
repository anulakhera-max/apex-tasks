import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apex Tasks — Project Management",
  description: "Powerful task and project management built for focused teams.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
