import { getAllPhotographers } from "./lib/prisma-db";
import Logo from "./components/ui/Logo/Logo";
import PhotographerCard from "./components/ui/PhotographerCard/PhotographerCard";
import styles from "./page.module.css";

export default async function HomePage() {
  const photographers = await getAllPhotographers();

  return (
    <>
      <header className={styles.header}>
        <Logo />
        <h1 className={styles.title}>Nos photographes</h1>
      </header>
      <main id="main-content">
        <section
          className={styles.photographerGrid}
          aria-label="Liste des photographes"
        >
          {photographers.map((p) => (
            <PhotographerCard key={p.id} photographer={p} />
          ))}
        </section>
      </main>
    </>
  );
}
