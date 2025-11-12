import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "KotaStay - Premium Student Hostel in Kota, Rajasthan",
  description: "Top-rated student hostel in Kota offering world-class amenities, nutritious meals, 24/7 security, and a perfect environment for JEE and NEET aspirants.",
  keywords: "hostel in kota, student accommodation kota, pg in kota, boys hostel kota, girls hostel kota, jee coaching hostel, neet coaching hostel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
