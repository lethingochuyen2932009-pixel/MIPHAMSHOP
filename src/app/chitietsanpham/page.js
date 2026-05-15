"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";

export default function ChiTietSanPham() {
  const [currentMainImg, setCurrentMainImg] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentImg, setCurrentImg] = useState(0);

  const product = {
    id: 1,
    name: "Mistine Pink Lip Glow",
    price: "380.000₫",
    oldPrice: "400.000₫",
    description:
      "Mistine Pink là dòng son dưỡng đổi màu giúp môi mềm mịn và lên màu hồng tự nhiên.",
    images: ["/2.jpg", "/hinh1.jpg", "/hinh2.jpg"],
    stock: 30
  };

  const relatedProducts = [
    { id: 2, name: "Phấn mắt trái tim", price: "250.000₫", images: ["/3.jpg"] },
    { id: 3, name: "Cushion Mistine", price: "200.000₫", images: ["/4.jpg"] },
    { id: 4, name: "Son teen peripera", price: "320.000₫", images: ["/5.jpg"] },
    { id: 5, name: "Pink Bear", price: "280.000₫", images: ["/6.jpg"] }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentMainImg((prev) => (prev + 1) % product.images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [product.images.length]);

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        {/* ===== PRODUCT DETAIL ===== */}
        <div className={styles.productWrapper}>
          <div className={styles.imageSection}>
            <div className={styles.mainImgWrapper}>
              <Image
                src={product.images[currentMainImg]}
                alt={product.name}
                width={400}
                height={500}
                className={styles.mainImg}
              />
            </div>

            <div className={styles.dotsContainer}>
              {product.images.map((_, index) => (
                <span
                  key={index}
                  className={`${styles.dot} ${
                    currentMainImg === index ? styles.activeDot : ""
                  }`}
                  onClick={() => setCurrentMainImg(index)}
                />
              ))}
            </div>
          </div>

          <div className={styles.infoSection}>
            <nav className={styles.breadcrumb}>
              <Link href="/">Trang chủ</Link> / <span>{product.name}</span>
            </nav>

            <h1 className={styles.title}>{product.name}</h1>

            <div className={styles.priceRow}>
              <span className={styles.currentPrice}>{product.price}</span>
              <span className={styles.oldPrice}>{product.oldPrice}</span>
              <span className={styles.discountBadge}>-5%</span>
            </div>

            <div className={styles.divider} />

            <p className={styles.description}>{product.description}</p>

            <div className={styles.statusBox}>
              Trạng thái: <strong>Còn {product.stock} suất</strong>
            </div>

            {/* ===== ACTIONS (ĐÃ THÊM NÚT GIỎ HÀNG) ===== */}
            <div className={styles.actions}>
              <div className={styles.qtyBox}>
                <input
                  type="number"
                  defaultValue={1}
                  min={1}
                  className={styles.quantityInput}
                />
              </div>

              <button className={styles.addCartBtn}>
                THÊM VÀO GIỎ HÀNG
              </button>

              <button className={styles.buyBtn}>
                MUA NGAY
              </button>
            </div>
          </div>
        </div>

        {/* ===== RELATED ===== */}
        <div className={styles.relatedSection}>
          <h2 className={styles.relatedTitle}>Sản phẩm tương tự</h2>

          <div className={styles.relatedGrid}>
            {relatedProducts.map((item) => (
              <div key={item.id} className={styles.relatedCard}>
                <Image
                  src={item.images[0]}
                  alt={item.name}
                  width={200}
                  height={230}
                />
                <h4>{item.name}</h4>
                <p>{item.price}</p>

                <button
                  className={styles.viewBtn}
                  onClick={() => {
                    setSelectedProduct(item);
                    setCurrentImg(0);
                  }}
                >
                  Xem chi tiết
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ===== MODAL ===== */}
        {selectedProduct && (
          <div
            className={styles.modalOverlay}
            onClick={() => setSelectedProduct(null)}
          >
            <div
              className={styles.modalContent}
              onClick={(e) => e.stopPropagation()}
            >
              <span
                className={styles.closeBtn}
                onClick={() => setSelectedProduct(null)}
              >
                ✕
              </span>

              <div className={styles.modalImage}>
                <button
                  onClick={() =>
                    setCurrentImg(
                      (prev) =>
                        (prev - 1 + selectedProduct.images.length) %
                        selectedProduct.images.length
                    )
                  }
                >
                  ❮
                </button>

                <Image
                  src={selectedProduct.images[currentImg]}
                  width={250}
                  height={320}
                  alt="preview"
                />

                <button
                  onClick={() =>
                    setCurrentImg(
                      (prev) =>
                        (prev + 1) % selectedProduct.images.length
                    )
                  }
                >
                  ❯
                </button>
              </div>

              <h3>{selectedProduct.name}</h3>
              <p className={styles.modalPrice}>
                {selectedProduct.price}
              </p>

              <p className={styles.modalDesc}>
                {selectedProduct.description}
              </p>

              <button className={styles.buyBtn}>
                MUA NGAY
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}