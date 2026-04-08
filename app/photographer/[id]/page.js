import { getPhotographer, getAllMediasForPhotographer } from "../../lib/prisma-db";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import PhotographerContent from "../../components/PhotographerContent";

export default async function PhotographerPage({ params }) {
  const { id } = await params;
  const photographer = await getPhotographer(id);

  if (!photographer) {
    notFound();
  }

  const media = await getAllMediasForPhotographer(photographer.id);

  return (
    <>
      <Header />
      <main id="main-content">
        <PhotographerContent
          photographer={photographer}
          initialMedia={media}
        />
      </main>
    </>
  );
}
