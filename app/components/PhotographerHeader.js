import Image from "next/image";
import { getPortraitPath } from "../lib/utils";
import styles from "./PhotographerHeader.module.css";

export default function PhotographerHeader({
  photographer,
  onContactClick,
  contactButtonRef,
}) {
  const { name, city, country, tagline, price, portrait } = photographer;

  return (
    <section className={styles.header} aria-label="Informations du photographe">
      <div className={styles.info}>
        <h1 className={styles.name}>{name}</h1>
        <p className={styles.location}>
          {city}, {country}
        </p>
        <p className={styles.tagline}>{tagline}</p>
      </div>

      <button
        ref={contactButtonRef}
        className={styles.contactButton}
        onClick={onContactClick}
        aria-label={`Contacter ${name}`}
      >
        Contactez-moi
      </button>

      <Image
        src={getPortraitPath(portrait)}
        alt={name}
        width={200}
        height={200}
        className={styles.portrait}
      />
    </section>
  );
}
