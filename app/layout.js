import "./globals.css";

export const metadata = {
  title: "Hailey Wang",
  description:
    "Hailey Wang, Northeastern University student in Political Science and Economics. Did congestion pricing reduce car traffic into Manhattan?",
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
