import FilmArticle from "./components/FilmArticle";
import FilmFolio from "./components/FilmFolio";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { film } from "./data/film";

function App() {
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
