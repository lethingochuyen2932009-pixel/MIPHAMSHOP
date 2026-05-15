import Image from "next/image";
import styles from "./header.module.css";

export default function Header() {
  return (
    <div className={styles.header}>
      <nav className={styles.nav}>
        <ul>
          <li>Trang chủ</li>
          <li>Sản Phẩm</li>
          <li>Giỏ Hàng</li>
          <li>Giới Thiệu</li>
        </ul>
      </nav>

      <div>
        <Image src="/logo.jpg" alt="Logo" width={90} height={60} />
      </div>
    </div>
  );
}