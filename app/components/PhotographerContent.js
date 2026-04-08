"use client";

import { useState, useRef } from "react";
import PhotographerHeader from "./PhotographerHeader";
import MediaGallery from "./MediaGallery";
import BottomBar from "./BottomBar";
import ContactModal from "./ContactModal";
import Lightbox from "./Lightbox";

export default function PhotographerContent({ photographer, initialMedia }) {
  const [media, setMedia] = useState(initialMedia);
  const [sortBy, setSortBy] = useState("likes");
  const [contactOpen, setContactOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Ref pour le bouton "Contactez-moi" (retour du focus apres fermeture)
  const contactButtonRef = useRef(null);
  // Ref pour la carte media cliquee (retour du focus apres fermeture lightbox)
  const mediaRefs = useRef({});

  // Trier les medias selon le critere choisi
  const sortedMedia = [...media].sort((a, b) => {
    if (sortBy === "likes") return b.likes - a.likes;
    if (sortBy === "date") return new Date(b.date) - new Date(a.date);
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return 0;
  });

  // Calculer le total de likes
  const totalLikes = media.reduce((sum, m) => sum + m.likes, 0);

  // Gerer l'ajout d'un like
  function handleLike(mediaId) {
    setMedia((prev) =>
      prev.map((m) => {
        if (m.id === mediaId) {
          const newLikes = m.likes + 1;
          // Persister en BDD via l'API
          fetch("/api/likes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mediaId, newLikes }),
          });
          return { ...m, likes: newLikes };
        }
        return m;
      })
    );
  }

  // Ouvrir / fermer la modale de contact
  function openContact() {
    setContactOpen(true);
  }

  function closeContact() {
    setContactOpen(false);
    contactButtonRef.current?.focus();
  }

  // Ouvrir / fermer la lightbox
  function openLightbox(index, mediaId) {
    setLightboxIndex(index);
  }

  function closeLightbox() {
    // Retourner le focus sur la carte media cliquee
    const currentMedia = sortedMedia[lightboxIndex];
    if (currentMedia) {
      mediaRefs.current[currentMedia.id]?.focus();
    }
    setLightboxIndex(null);
  }

  return (
    <>
      <PhotographerHeader
        photographer={photographer}
        onContactClick={openContact}
        contactButtonRef={contactButtonRef}
      />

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
