"use client";

import SortDropdown from "../../ui/SortDropdown/SortDropdown";
import MediaCard from "../MediaCard/MediaCard";
import styles from "./MediaGallery.module.css";

export default function MediaGallery({
  media,
  sortBy,
  onSortChange,
  onMediaClick,
  onLike,
  mediaRefs,
}) {
  return (
    <section className={styles.gallery} aria-label="Galerie de medias">
      <SortDropdown sortBy={sortBy} onSortChange={onSortChange} />
      <div className={styles.grid}>
        {media.map((m, index) => (
          <MediaCard
            key={m.id}
            media={m}
            onMediaClick={() => onMediaClick(index, m.id)}
            onLike={() => onLike(m.id)}
            ref={(el) => {
              mediaRefs.current[m.id] = el;
            }}
          />
        ))}
      </div>
    </section>
  );
}
