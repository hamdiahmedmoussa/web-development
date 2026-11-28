/** Le grand titre d'une section : une phrase, en Manrope très gras. */
export function Titre({ titre }: { titre: string }) {
  return (
    <header className="titre">
      <h2>{titre}</h2>
    </header>
  );
}
