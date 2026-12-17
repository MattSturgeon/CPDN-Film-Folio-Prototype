import Lorem from "./Lorem";

export interface FilmArticleProps {
  title: string;
  posterSrc: string;
  posterAlt: string;
}

function FilmArticleHeader({
  title,
  posterSrc,
  posterAlt,
}: Pick<FilmArticleProps, "title" | "posterSrc" | "posterAlt">) {
  return (
    <header className="film-article-header" aria-labelledby="film-title">
      <img src={posterSrc} alt={posterAlt} />
      <div className="titlewrap">
        <h2 id="film-title" data-field="title">
          {title}
        </h2>
        <p data-field="meta">
          <time className="film-year" dateTime="2023">
            2023
          </time>
          {" · "}
          <span className="film-form">Documentary</span>
          {" · "}
          <span className="film-country">Ireland</span>
        </p>
      </div>
    </header>
  );
}

export function FilmArticle({ title, posterSrc, posterAlt }: FilmArticleProps) {
  return (
    <article className="film-story" aria-labelledby="film-title">
      <FilmArticleHeader title={title} posterSrc={posterSrc} posterAlt={posterAlt} />

      {/* Placeholder article: story content is not relevant to the prototype. */}
      <Lorem paragraphs={2} />
    </article>
  );
}

export default FilmArticle;
