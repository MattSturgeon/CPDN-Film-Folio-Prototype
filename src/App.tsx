import FilmArticle from "./components/FilmArticle";
import FilmFolio from "./components/FilmFolio";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { useDocumentTitle } from "./lib/use-document-title";
import { film } from "./data/film";

const baseTitle = document.title;

function App() {
  useDocumentTitle(`${film.title} - ${baseTitle}`);

  return (
    <>
      <SiteHeader />

      <main>
        <div className="film-layout">
          <FilmArticle film={film} />
          <FilmFolio film={film} />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

export default App;
