import { useState } from "react";

import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/catalogue.tsx";

import { catalogue } from "./catalogue.ts";

import type { Produit, LignePanier } from "./types.ts";
import { Panier } from "./components/Panier.tsx";

import {
  ajouterAuPanier,
  nombreArticles,
  retirerDuPanier
} from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }
  function retirer(idProduit: number): void {
  setPanier(retirerDuPanier(panier, idProduit));
}

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <Catalogue
            produits={catalogue}
            onAjouter={ajouter}
          />
        </section>

        <Panier
          lignes={panier}
          onRetirer={retirer}
        />
      </main>
    </>
  );
}

export default App;