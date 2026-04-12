"use server";

import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function updateLikes(mediaId, newLikes) {
  return prisma.media.update({
    where: { id: Number(mediaId) },
    data: { likes: newLikes },
  });
}
