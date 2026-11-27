import { useEffect, useState } from "react";

/** La date actuelle, mise à jour chaque minute (pour la saison des requins-baleines). */
export function useMaintenant(): Date {
  const [maintenant, setMaintenant] = useState(() => new Date());
  useEffect(() => {
    const minuteur = window.setInterval(() => setMaintenant(new Date()), 60_000);
    return () => window.clearInterval(minuteur);
  }, []);
  return maintenant;
}
