import FilmArticle from "./components/FilmArticle";
import FilmFolio from "./components/FilmFolio";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";

function App() {
  return (
    <>
      <SiteHeader />

      <main>
        <div className="film-layout">
          <FilmArticle
            title="The Quiet Cartographer"
            posterSrc="/images/film-01.svg"
            posterAlt="Poster artwork for The Quiet Cartographer"
          />

          <FilmFolio />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

export default App;
