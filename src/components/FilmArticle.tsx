import Lorem from "./Lorem";

export interface FilmArticleProps {
  title: string;
  posterSrc: string;
  posterAlt: string;
}

export function FilmArticle({ title, posterSrc, posterAlt }: FilmArticleProps) {
  return (
    <article className="film-story" aria-labelledby="film-story-heading">
      <header>
        <h2 id="film-story-heading">{title}</h2>
      </header>

      <img src={posterSrc} alt={posterAlt} />

      {/* Placeholder article: story content is not relevant to the prototype. */}
      <Lorem paragraphs={2} />
    </article>
  );
}

export default FilmArticle;
