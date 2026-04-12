"use client";

import { useState, useRef } from "react";
import { updateLikes } from "../../../lib/actions";
import ContactButton from "../ContactButton/ContactButton";
import MediaGallery from "../MediaGallery/MediaGallery";
import BottomBar from "../../ui/BottomBar/BottomBar";
import ContactModal from "../ContactModal/ContactModal";
import Lightbox from "../Lightbox/Lightbox";
import styles from "./PhotographerContent.module.css";

export default function PhotographerContent({
  photographer,
  initialMedia,
  children,
}) {
  const [media, setMedia] = useState(initialMedia);
  const [sortBy, setSortBy] = useState("likes");
  const [contactOpen, setContactOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const contactButtonRef = useRef(null);
  const mediaRefs = useRef({});

  const sortedMedia = [...media].sort((a, b) => {
    if (sortBy === "likes") return b.likes - a.likes;
    if (sortBy === "date") return new Date(b.date) - new Date(a.date);
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return 0;
  });

  const totalLikes = media.reduce((sum, m) => sum + m.likes, 0);

  function handleLike(mediaId) {
    setMedia((prev) =>
      prev.map((m) => {
        if (m.id === mediaId) {
          const newLikes = m.likes + 1;
          updateLikes(mediaId, newLikes);
          return { ...m, likes: newLikes };
        }
        return m;
      })
    );
  }

  function openContact() {
    setContactOpen(true);
  }

  function closeContact() {
    setContactOpen(false);
    contactButtonRef.current?.focus();
  }

  function openLightbox(index) {
    setLightboxIndex(index);
  }

  function closeLightbox() {
    const currentMedia = sortedMedia[lightboxIndex];
    if (currentMedia) {
      mediaRefs.current[currentMedia.id]?.focus();
    }
    setLightboxIndex(null);
  }

  return (
    <>
      <section
        className={styles.header}
        aria-label="Informations du photographe"
      >
        {children}
        <ContactButton
          photographerName={photographer.name}
          onClick={openContact}
          buttonRef={contactButtonRef}
        />
      </section>

      <MediaGallery
        media={sortedMedia}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onMediaClick={openLightbox}
        onLike={handleLike}
        mediaRefs={mediaRefs}
      />

      <BottomBar totalLikes={totalLikes} pricePerDay={photographer.price} />

      {contactOpen && (
        <ContactModal
          photographerName={photographer.name}
          onClose={closeContact}
        />
      )}

      {lightboxIndex !== null && (
        <Lightbox
          media={sortedMedia}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
