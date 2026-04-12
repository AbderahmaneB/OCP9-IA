import Link from "next/link";
import Image from "next/image";
import { getPortraitPath } from "../../../lib/utils";
import styles from "./PhotographerCard.module.css";

export default function PhotographerCard({ photographer }) {
  const { id, name, city, country, tagline, price, portrait } = photographer;

  return (
    <article className={styles.card}>
      <Link href={`/photographer/${id}`} className={styles.cardLink}>
        <Image
          src={getPortraitPath(portrait)}
          alt=""
          width={200}
          height={200}
          className={styles.portrait}
        />
        <h2 className={styles.name}>{name}</h2>
      </Link>
      <p className={styles.location}>
        {city}, {country}
      </p>
      <p className={styles.tagline}>{tagline}</p>
      <p className={styles.price}>{price}&euro;/jour</p>
    </article>
  );
}
