// Chemin vers un fichier media (photo ou video)
export function getMediaPath(filename) {
  return `/images/media/${filename}`;
}

// Chemin vers la photo de profil d'un photographe
export function getPortraitPath(filename) {
  return `/images/photographers/${filename}`;
}
