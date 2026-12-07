import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "LAPTOPFIT — Rekomendasi Laptop", description: "Temukan laptop sesuai kebutuhan dan anggaran dengan perhitungan matematis." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
