"use client";

import { useRef, useEffect, useCallback } from "react";
import styles from "./ContactModal.module.css";

export default function ContactModal({ photographerName, onClose }) {
  const dialogRef = useRef(null);
  const firstInputRef = useRef(null);

  const trapFocus = useCallback(
    (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab") return;

      const focusableElements = dialogRef.current?.querySelectorAll(
        'button, input, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements || focusableElements.length === 0) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    firstInputRef.current?.focus();

    document.addEventListener("keydown", trapFocus);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", trapFocus);
      document.body.style.overflow = "";
    };
  }, [trapFocus]);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    console.log("Prenom:", formData.get("firstName"));
    console.log("Nom:", formData.get("lastName"));
    console.log("Email:", formData.get("email"));
    console.log("Message:", formData.get("message"));
    onClose();
  }

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Formulaire de contact"
      ref={dialogRef}
    >
      <div className={styles.modal}>
        <header className={styles.modalHeader}>
          <h1 className={styles.modalTitle}>
            Contactez-moi
            <br />
            {photographerName}
          </h1>
          <button
            onClick={onClose}
            aria-label="Fermer le formulaire de contact"
            className={styles.closeButton}
          >
            &#10005;
          </button>
        </header>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="firstName">Prénom</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              ref={firstInputRef}
              required
              minLength={2}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="lastName">Nom</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              required
              minLength={2}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message">Votre message</label>
            <textarea id="message" name="message" rows={5} required />
          </div>

          <button type="submit" className={styles.submitButton}>
            Envoyer
          </button>
        </form>
      </div>
    </div>
  );
}
