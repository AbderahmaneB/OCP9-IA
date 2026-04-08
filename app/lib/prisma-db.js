import { PrismaClient } from "@prisma/client";

// Singleton : evite de creer plusieurs connexions en mode developpement
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// Recuperer tous les photographes
export async function getAllPhotographers() {
  return prisma.photographer.findMany();
}

// Recuperer un photographe par son id
export async function getPhotographer(id) {
  return prisma.photographer.findUnique({
    where: { id: Number(id) },
  });
}

// Recuperer tous les medias d'un photographe
export async function getAllMediasForPhotographer(photographerId) {
  return prisma.media.findMany({
    where: { photographerId: Number(photographerId) },
  });
}

// Mettre a jour le nombre de likes d'un media
export async function updateNumberOfLikes(mediaId, newNumberOfLikes) {
  return prisma.media.update({
    where: { id: Number(mediaId) },
    data: { likes: newNumberOfLikes },
  });
}
