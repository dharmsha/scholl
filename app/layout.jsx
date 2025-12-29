// app/layout.jsx - Main layout with navigation and footer
import './globals.css';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

export const metadata = {
  title: 'EduAdmit Pro | Premium Admission Consulting',
  description: 'Expert admission counseling for students aspiring to study at top universities worldwide.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}