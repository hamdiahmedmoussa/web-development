/*
  PHOTOS D'ILLUSTRATION (Unsplash)
  Unsplash redimensionne l'image et l'envoie en WebP/AVIF : le navigateur choisit
  la taille adaptée à l'écran grâce à srcSet, ce qui reste léger sur une connexion mobile.
*/
const url = (id: string, largeur: number) => `https://images.unsplash.com/photo-${id}?w=${largeur}&q=75&auto=format`;

export function photo(id: string, largeurMax: number, sizes: string) {
  const largeurs = [320, 640, 960, 1280, 1800].filter((l) => l < largeurMax).concat(largeurMax);
  return {
    src: url(id, largeurMax),
    srcSet: largeurs.map((l) => `${url(id, l)} ${l}w`).join(", "),
    sizes,
  };
}
