import Lorem from "./Lorem";
import type { Film } from "../data/archive";

export interface FilmArticleProps {
  film: Film;
}

function FilmArticleHeader({ film }: FilmArticleProps) {
  return (
    <header className="film-article-header" aria-labelledby="film-title">
      {film.poster ? <img src={film.poster} alt={film.posterAlt ?? ""} /> : null}
      <div className="titlewrap">
        <h2 id="film-title" data-field="title">
          {film.title}
        </h2>
        <p data-field="meta">
          <time className="film-year" dateTime={film.published}>
            {film.year}
          </time>
          {" · "}
          <span className="film-form">{film.form}</span>
          {" · "}
          <span className="film-country">{film.country}</span>
        </p>
      </div>
    </header>
  );
}

export function FilmArticle({ film }: FilmArticleProps) {
  return (
    <article className="film-story" aria-labelledby="film-title">
      <FilmArticleHeader film={film} />

      {/* Placeholder article: story content is not relevant to the prototype. */}
      <Lorem paragraphs={2} />
    </article>
  );
}

export default FilmArticle;
