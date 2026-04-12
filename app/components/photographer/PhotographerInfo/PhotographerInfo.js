import Image from "next/image";
import { getPortraitPath } from "../../../lib/utils";
import styles from "./PhotographerInfo.module.css";

export default function PhotographerInfo({ photographer }) {
  const { name, city, country, tagline, portrait } = photographer;

  return (
    <>
      <div className={styles.info}>
        <h1 className={styles.name}>{name}</h1>
        <p className={styles.location}>
          {city}, {country}
        </p>
        <p className={styles.tagline}>{tagline}</p>
      </div>

      <Image
        src={getPortraitPath(portrait)}
        alt={name}
        width={200}
        height={200}
        className={styles.portrait}
      />
    </>
  );
}
