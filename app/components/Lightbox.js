"use client";

import { useEffect, useRef, useCallback } from "react";
import { getMediaPath } from "../lib/utils";
import styles from "./Lightbox.module.css";

export default function Lightbox({ media, currentIndex, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const current = media[currentIndex];
  const isVideo = !!current.video;
  const filename = current.image || current.video;
  const src = getMediaPath(filename);

  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    }
  }, [currentIndex, onNavigate]);

  const goToNext = useCallback(() => {
    if (currentIndex < media.length - 1) {
      onNavigate(currentIndex + 1);
    }
  }, [currentIndex, media.length, onNavigate]);

  useEffect(() => {
    // Focus sur la modale a l'ouverture
    dialogRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, goToPrevious, goToNext]);

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Vue agrandie de l'image"
      ref={dialogRef}
      tabIndex={-1}
    >
      <div className={styles.lightboxContent}>
        <button
          onClick={onClose}
          aria-label="Fermer la lightbox"
          className={styles.closeButton}
        >
          ✕
        </button>

        <button
          onClick={goToPrevious}
          aria-label="Image precedente"
          className={styles.prevButton}
          disabled={currentIndex === 0}
        >
          ‹
        </button>

        <figure className={styles.mediaContainer}>
          {isVideo ? (
            <video
              src={src}
              controls
              autoPlay
              className={styles.media}
              aria-label={current.title}
            >
              <track kind="captions" />
            </video>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={current.title} className={styles.media} />
          )}
          <figcaption className={styles.title}>{current.title}</figcaption>
        </figure>

        <button
          onClick={goToNext}
          aria-label="Image suivante"
          className={styles.nextButton}
          disabled={currentIndex === media.length - 1}
        >
          ›
        </button>
      </div>
    </div>
  );
}
