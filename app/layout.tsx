import Sidebar from "../components/sidebar"
import "@/app/globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="dotted-bg select-none">
        <Sidebar />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
