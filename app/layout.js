import { AntdRegistry } from "@ant-design/nextjs-registry";
import AntdProvider from "@/components/providers/AntdProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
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
        <AntdRegistry>
          <AntdProvider>
            <CartProvider>
              <Navbar />
                {children}
              <Footer />
            </CartProvider>
          </AntdProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}