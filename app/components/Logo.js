import Link from "next/link";
import styles from "./Logo.module.css";

export default function Logo() {
  return (
    <Link href="/" aria-label="Fisheye Home page">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo.png"
        alt="Fisheye Home page"
        className={styles.logo}
      />
    </Link>
  );
}
