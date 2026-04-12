"use client";

import styles from "./ContactButton.module.css";

export default function ContactButton({ photographerName, onClick, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      className={styles.contactButton}
      onClick={onClick}
      aria-label={`Contacter ${photographerName}`}
    >
      Contactez-moi
    </button>
  );
}
