import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollTop from "../components/ScrollTop";

export const metadata = {
  title: "Olivia Vellachalil Shibu | Portfolio",
  description: "Olivia Vellachalil Shibu — MCA Student, Aspiring Data Analyst and Cyber Security Enthusiast"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <ScrollTop />
        <Footer />
      </body>
    </html>
  );
}