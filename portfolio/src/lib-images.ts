/*
  LES CAPTURES DES PROJETS EN DEUX TAILLES
  - « nom.webp »     : 1200 px de large (page du projet, grand écran)
  - « nom-640.webp » : 640 px de large (carte de la vitrine, téléphone)
  Le navigateur choisit lui-même la bonne avec srcset / sizes.
*/
export function petite(image: string): string {
  return image.replace(/\.webp$/, "-640.webp");
}

export function srcSet(image: string): string {
  return `${petite(image)} 640w, ${image} 1200w`;
}

let dejaPrecharge = false;

/** Charge à l'avance les petites captures (quand on approche de la section Projets). */
export function prechargerPetites(images: string[]) {
  if (dejaPrecharge) return;
  dejaPrecharge = true;
  for (const i of images) {
    const img = new Image();
    img.src = petite(i);
  }
}
