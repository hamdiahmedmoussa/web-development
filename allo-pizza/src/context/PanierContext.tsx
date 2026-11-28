import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Panier } from "../types";

/*
  LE PANIER, PARTAGÉ PAR TOUT LE SITE
  La carte ajoute des pizzas, l'en-tête affiche le nombre d'articles,
  le tiroir « Ma commande » affiche le détail et prépare le message WhatsApp.
*/
interface ValeurPanier {
  panier: Panier;
  ajouter: (id: string) => void;
  retirer: (id: string) => void;
  vider: () => void;
  ouvert: boolean;
  ouvrir: () => void;
  fermer: () => void;
}

const Contexte = createContext<ValeurPanier | null>(null);

export function PanierProvider({ children }: { children: ReactNode }) {
  const [panier, setPanier] = useState<Panier>({});
  const [ouvert, setOuvert] = useState(false);

  const changer = useCallback((id: string, ecart: number) => {
    setPanier((p) => ({ ...p, [id]: Math.max(0, (p[id] ?? 0) + ecart) }));
  }, []);

  const valeur = useMemo<ValeurPanier>(
    () => ({
      panier,
      ajouter: (id) => changer(id, 1),
      retirer: (id) => changer(id, -1),
      vider: () => setPanier({}),
      ouvert,
      ouvrir: () => setOuvert(true),
      fermer: () => setOuvert(false),
    }),
    [panier, ouvert, changer],
  );

  return <Contexte.Provider value={valeur}>{children}</Contexte.Provider>;
}

// oxlint-disable-next-line react/only-export-components
export function usePanier(): ValeurPanier {
  const valeur = useContext(Contexte);
  if (!valeur) throw new Error("usePanier doit être utilisé dans <PanierProvider>");
  return valeur;
}
