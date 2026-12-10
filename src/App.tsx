import { useEffect } from "react";

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLDetailsElement>("details[data-persist=true]");

    /**
     * Initialize a persistent `<details>` element:
     * - Load its open/closed state from `localStorage`.
     * - Register event handlers to persist its open/closed state to `localStorage`.
     */
    function initPersistentDetailsElement(elem: HTMLDetailsElement) {
      const id = elem.getAttribute("id");
      if (!id) {
        console.warn("Details element has no id. Skipping.", elem);
        return undefined;
      }
      const key = `details-${id}-open`;
      loadDetailsOpenState(key, elem);
      const handleToggle = () => {
        saveDetailsOpenState(key, elem);
      };
      elem.addEventListener("toggle", handleToggle);
      return () => {
        elem.removeEventListener("toggle", handleToggle);
      };
    }

    /**
     * Load the open/closed state of a `<details>` element from `localStorage` and apply it.
     */
    function loadDetailsOpenState(key: string, elem: HTMLDetailsElement) {
      try {
        const savedState = window.localStorage.getItem(key);
        switch (savedState) {
          case null:
            // No saved state; retain HTML default.
            break;
          case "open":
            elem.open = true;
            break;
          case "closed":
            elem.open = false;
            break;
          default:
            console.warn(`Unexpected saved state for key "${key}": ${savedState}`);
            break;
        }
      } catch (error) {
        console.warn(`Unable to read the saved details open state for key "${key}": ${error}`);
      }
    }

    /**
     * Save the open/closed state of a `<details>` element to `localStorage`.
     */
    function saveDetailsOpenState(key: string, elem: HTMLDetailsElement) {
      try {
        window.localStorage.setItem(key, elem.open ? "open" : "closed");
      } catch (error) {
        console.warn(`Unable to save details open state for key "${key}": ${error}`);
      }
    }

    // Initialize persistent `<details>` elements.
    const cleanups = Array.from(elements, initPersistentDetailsElement).filter(
      (cleanup): cleanup is () => void => cleanup !== undefined,
    );
    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <>
      <header className="site-header" aria-labelledby="site-heading">
        <h1 id="site-heading">The Quiet Cartographer</h1>
      </header>

      <main>
        <div className="film-layout">
          <article className="film-story" aria-labelledby="film-story-heading">
            <header>
              <h2 id="film-story-heading">Story</h2>
            </header>

            <img src="/images/film-01.svg" alt="Poster artwork for The Quiet Cartographer" />

            {/* Placeholder article: story content is not relevant to the prototype. */}
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante
              venenatis dapibus posuere velit aliquet.
            </p>
            <p>
              Curabitur blandit tempus porttitor. Maecenas faucibus mollis interdum. Donec
              ullamcorper nulla non metus auctor fringilla.
            </p>
          </article>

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

            <details id="film-credits" data-persist="true" open>
              <summary>Credits</summary>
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
            </details>
          </section>
        </div>
      </main>

      <footer>
        <p className="copyright">© Matt Sturgeon 2026</p>
      </footer>
    </>
  );
}

export default App;
