import localFont from "next/font/local";
import "./globals.css";

const font = localFont({ src: "./fonts/SourceSans3.ttf", variable: "--font", weight: "200 900" });

export const metadata = {
  title: "Rafly Al Razaq | Portofolio Web Developer",
  description: "Portofolio Rafly Al Razaq, mahasiswa Sistem Informasi yang mencari magang sebagai Web Developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
