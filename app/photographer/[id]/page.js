import { getPhotographer, getAllMediasForPhotographer } from "../../lib/prisma-db";
import { notFound } from "next/navigation";
import Header from "../../components/ui/Header/Header";
import PhotographerInfo from "../../components/photographer/PhotographerInfo/PhotographerInfo";
import PhotographerContent from "../../components/photographer/PhotographerContent/PhotographerContent";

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
        >
          <PhotographerInfo photographer={photographer} />
        </PhotographerContent>
      </main>
    </>
  );
}
