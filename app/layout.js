import "../styles/globals.css";
import { AuthProvider } from "../contexts/AuthContext";
import { BasketProvider } from "../contexts/BasketContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Singular Shop - Premium Marketplace",
  description: "Discover amazing products with seamless shopping experience",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans bg-gradient-to-br from-white to-gray-50 min-h-screen">
        <AuthProvider>
          <BasketProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow">
                {children}
              </main>
              <Footer />
            </div>
          </BasketProvider>
        </AuthProvider>
      </body>
    </html>
  );
}