import Image from "next/image";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Top section: các cột thông tin */}
      <div className={styles.footerTop}>
        <div className={styles.footerColumn}>
          <h4>VỀ CHÚNG TÔI</h4>
          <p>
            Cửa hàng mỹ phẩm uy tín hàng đầu, chuyên cung cấp các dòng son bóng
            và cushion chính hãng.
          </p>
        </div>

        <div className={styles.footerColumn}>
          <h4>LIÊN HỆ</h4>
          <p>📍 Địa chỉ: 123 Đường ABC, Quận 1, TP. Hồ Chí Minh</p>
          <p>📞 Hotline: 0925 658 808</p>
          <p>✉️ Email: contact@beauty.com</p>
        </div>

        <div className={styles.footerColumn}>
          <h4>HỖ TRỢ</h4>
          <ul>
            <li>Chính sách bảo mật</li>
            <li>Điều khoản sử dụng</li>
            <li>Hướng dẫn mua hàng</li>
          </ul>
        </div>
      </div>

      {/* Bottom section: logo + copyright */}
      <div className={styles.footerBottom}>
        <Image src="/logo.jpg" alt="logo" width={80} height={40} />
        <span>© 2026 Beauty Store. All rights reserved.</span>
      </div>
    </footer>
  );
}