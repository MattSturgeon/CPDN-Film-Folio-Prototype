import Collapsible from "./Collapsible";
import { formatRuntime } from "../lib/format-runtime";
import type { Film } from "../data/archive";

export interface FilmFolioProps {
  film: Film;
}

function FilmFolio({ film }: FilmFolioProps) {
  return (
    <section className="card film-folio" aria-labelledby="film-folio-heading">
      <h2 id="film-folio-heading">Film folio</h2>

      <section aria-labelledby="about-heading">
        <h3 id="about-heading">About the film</h3>
        <p>{film.synopsis}</p>
      </section>

      <dl className="film-details" aria-label="Film details">
        <div className="film-year">
          <dt>Year</dt>
          <dd>{film.year}</dd>
        </div>
        <div className="film-runtime">
          <dt>Runtime</dt>
          <dd>{formatRuntime(film.runtimeSeconds)}</dd>
        </div>
        <div className="film-form">
          <dt>Form</dt>
          <dd>{film.form}</dd>
        </div>
        <div className="film-genre">
          <dt>Genre</dt>
          <dd>{film.genres.join(", ")}</dd>
        </div>
        <div className="film-country">
          <dt>Country</dt>
          <dd>{film.country}</dd>
        </div>
        <div className="film-company">
          <dt>Production company</dt>
          <dd>{film.companies[0]?.name ?? "—"}</dd>
        </div>
      </dl>

      <Collapsible id="film-credits" summary="Credits" defaultOpen persist>
        <dl className="film-credits">
          {film.credits.map((credit) => (
            <div key={`${credit.personId}-${credit.billing}`}>
              <dt>{credit.role}</dt>
              <dd>{credit.name}</dd>
            </div>
          ))}
        </dl>
      </Collapsible>
    </section>
  );
}

export default FilmFolio;
