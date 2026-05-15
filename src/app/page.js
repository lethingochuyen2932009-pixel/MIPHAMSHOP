import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";

export default function Home() {

  const products = [
    {
      id: 1,
      name: "Mistine Pink",
      price: "380.000₫",
      oldPrice: "400.000₫",
      img: "/2.jpg",
    },
    {
      id: 2,
      name: " Phấn mắt trái tim",
      price: "250.000₫",
      oldPrice: "300.000₫",
      img: "/3.jpg",
    },
    {
      id: 3,
      name: "Cushion Mistine",
      price: "200.000₫",
      oldPrice: "250.000₫",
      img: "/4.jpg",
    },
    {
      id: 4,
      name: "Son teen peripera",
      price: "320.000₫",
      oldPrice: "350.000₫",
      img: "/5.jpg",
    },
    {
      id: 5,
      name: "Pink Bear",
      price: "280.000₫",
      oldPrice: "320.000₫",
      img: "/6.jpg",
    },
    {
      id: 6,
      name: "Joociee",
      price: "260.000₫",
      oldPrice: "300.000₫",
      img: "/11.jpg",
    },
    {
      id: 7,
      name: "Son dưỡng trái cây",
      price: "360.000₫",
      oldPrice: "400.000₫",
      img: "/8.jpg",
    },
    {
      id: 8,
      name: "Gege bear",
      price: "800.000₫",
      oldPrice: "940.000₫",
      img: "/9.jpg",
    }
  ];

  return (
    <div className={styles.container}>
      {/* HEADER */}
<Header />
      {/* MAIN */}
      <div className={styles.item2}>
        <div className={styles.mainContent}>

          {products.map((p) => (
            <div className={styles.product} key={p.id}>

              <div className={styles.mainProduct}>

                <div className={styles.productImage}>
                  <center>
                    <Image src={p.img} alt={p.name} width={150} height={180} />
                  </center>
                </div>

                <div className={styles.productName}>
                  <center><h5>{p.name}</h5></center>
                </div>

                <div className={styles.productPrice}>
                  <strong className={styles.price}>{p.price}</strong>

                  <span>
                    <label className={styles.oldPrice}>{p.oldPrice}</label>
                    <small className={styles.percent}> -20%</small>
                  </span>
                </div>

                <div className={styles.productRemain}>
                  <span>Còn 30/30 suất</span>
                </div>

              </div>

             <div className={styles.buyButton}>
  <Link href="/chitietsanpham">Mua ngay</Link>
</div>

            </div>
          ))}

        </div>
      </div>

      {/* FOOTER */}
      <Footer />
</div>
  );
}