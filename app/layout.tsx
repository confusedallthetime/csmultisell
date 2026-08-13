import Sidebar from "../components/sidebar"
import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="select-none">
        <Sidebar />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
