import { AntdRegistry } from "@ant-design/nextjs-registry";
import { AuthProvider } from "@/context/AuthContext";
import { WishlistProvider } from "@/context/WishlistContext";
import AntdProvider from "@/components/providers/AntdProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";
import StoreChrome from "@/components/layout/StoreChrome";
import "./globals.css";

export const metadata = {
  title: {
    default: "Sportiva | Premium Sports Equipment",
    template: "%s | Sportiva",
  },
  description:
    "Shop premium sports equipment, apparel, footwear and accessories at Sportiva.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 2500,
            style: {
              borderRadius: "14px",
              fontSize: "14px",
              fontWeight: "600",
            },
          }}
        />
        <AntdRegistry>
          <AntdProvider>

            <CartProvider>
              <WishlistProvider>

                <StoreChrome>
                  {children}
                </StoreChrome>

              </WishlistProvider>
            </CartProvider>

          </AntdProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}