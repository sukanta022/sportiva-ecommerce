import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-grid">

          <div>
            <Link href="/" className="footer-logo">
              SPORTIVA
            </Link>

            <p className="footer-description">
              Premium sports equipment, apparel and
              accessories for every athlete.
            </p>
          </div>

          <div>
            <h3>Shop</h3>

            <Link href="/products">All Products</Link>
            <Link href="/category/football">Football</Link>
            <Link href="/category/cricket">Cricket</Link>
            <Link href="/category/running">Running</Link>
          </div>

          <div>
            <h3>Support</h3>

            <Link href="/contact">Contact Us</Link>
            <Link href="/shipping">Shipping</Link>
            <Link href="/returns">Returns</Link>
            <Link href="/faq">FAQ</Link>
          </div>

          <div>
            <h3>Company</h3>

            <Link href="/about">About Sportiva</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Sportiva. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}