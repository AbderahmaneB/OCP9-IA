import { updateNumberOfLikes } from "../../lib/prisma-db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { mediaId, newLikes } = await request.json();
    const updated = await updateNumberOfLikes(mediaId, newLikes);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: "Erreur lors de la mise a jour des likes" },
      { status: 500 }
    );
  }
}
