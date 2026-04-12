"use client";

import { forwardRef } from "react";
import Image from "next/image";
import { getMediaPath } from "../../../lib/utils";
import styles from "./MediaCard.module.css";

const MediaCard = forwardRef(function MediaCard(
  { media, onMediaClick, onLike },
  ref
) {
  const isVideo = !!media.video;
  const filename = media.image || media.video;
  const src = getMediaPath(filename);

  return (
    <article className={styles.card}>
      <button
        ref={ref}
        className={styles.mediaButton}
        onClick={onMediaClick}
        aria-label={`${media.title}, ouvrir la lightbox`}
      >
        {isVideo ? (
          <video className={styles.media} aria-label={media.title}>
            <source src={src} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={src}
            alt={media.title}
            width={350}
            height={300}
            className={styles.media}
          />
        )}
      </button>
      <div className={styles.cardInfo}>
        <h3 className={styles.mediaTitle}>{media.title}</h3>
        <button
          className={styles.likeButton}
          onClick={onLike}
          aria-label={`${media.likes} likes, ajouter un like`}
        >
          {media.likes}{" "}
          <span className={styles.heart} aria-hidden="true">
            &#9829;
          </span>
        </button>
      </div>
    </article>
  );
});

export default MediaCard;
