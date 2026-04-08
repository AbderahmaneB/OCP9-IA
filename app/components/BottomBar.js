"use client";

import styles from "./BottomBar.module.css";

export default function BottomBar({ totalLikes, pricePerDay }) {
  return (
    <aside className={styles.bottomBar} aria-label="Informations tarifaires">
      <span className={styles.likes}>
        {totalLikes}{" "}
        <span aria-hidden="true">♥</span>
      </span>
      <span className={styles.price}>{pricePerDay}€ / jour</span>
    </aside>
  );
}
