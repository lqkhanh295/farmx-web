import type { Metadata } from "next";
import { QueryProvider } from "@/providers/query-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "GrowerLink (FarmX) – Quản lý Vùng trồng & Chuỗi liên kết",
  description:
    "Hệ thống quản lý nông hộ, thửa đất GIS/PostGIS, hợp tác xã, hợp đồng bao tiêu và chuỗi bàn giao vật tư QR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
