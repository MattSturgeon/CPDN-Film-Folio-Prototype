import Collapsible from "./Collapsible";

function FilmFolio() {
  return (
    <section className="card film-folio" aria-labelledby="film-folio-heading">
      <h2 id="film-folio-heading">Film folio</h2>

      <section aria-labelledby="about-heading">
        <h3 id="about-heading">About the film</h3>
        <p>A mapmaker records disappearing paths along a changing coastline.</p>
      </section>

      <dl className="film-details" aria-label="Film details">
        <div className="film-year">
          <dt>Year</dt>
          <dd>2023</dd>
        </div>
        <div className="film-runtime">
          <dt>Runtime</dt>
          <dd>11:24</dd>
        </div>
        <div className="film-form">
          <dt>Form</dt>
          <dd>Documentary</dd>
        </div>
        <div className="film-genre">
          <dt>Genre</dt>
          <dd>Essay Film</dd>
        </div>
        <div className="film-country">
          <dt>Country</dt>
          <dd>Ireland</dd>
        </div>
        <div className="film-company">
          <dt>Production company</dt>
          <dd>Lantern Field Films</dd>
        </div>
      </dl>

      <Collapsible id="film-credits" summary="Credits" defaultOpen persist>
        <dl className="film-credits">
          <div>
            <dt>Director</dt>
            <dd>Amina Adebayo</dd>
          </div>
          <div>
            <dt>Producer</dt>
            <dd>Farah Jensen</dd>
          </div>
          <div>
            <dt>Cinematography</dt>
            <dd>Gia Chen</dd>
          </div>
          <div>
            <dt>Editing</dt>
            <dd>Hugo Flores</dd>
          </div>
        </dl>
      </Collapsible>
    </section>
  );
}

export default FilmFolio;
