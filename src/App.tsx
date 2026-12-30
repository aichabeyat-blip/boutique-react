import { Entete } from "./components/Entete";
import { Catalogue } from "./components/catalogue.tsx";
import { catalogue } from "./catalogue.ts";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />

      <Catalogue produits={catalogue} />
    </>
  );
}

export default App;