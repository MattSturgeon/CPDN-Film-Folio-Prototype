import { indexArchive, mapFilm, type FilmSourceTables } from "./film-mapping.ts";
import awards from "./archive/awards.json";
import companies from "./archive/companies.json";
import credits from "./archive/credits.json";
import festivals from "./archive/festivals.json";
import filmsJson from "./archive/films.json";
import honours from "./archive/honours.json";
import people from "./archive/people.json";

export type { Film } from "./schema.ts";

// The vendored snapshot is validated against the Zod schemas by the test suite before builds.
const tables = {
  films: filmsJson,
  credits,
  people,
  companies,
  honours,
  festivals,
  awards,
} as FilmSourceTables;

const indexes = indexArchive(tables);
const filmRowsById = new Map(tables.films.map((film) => [film.id, film]));

export const filmIds = tables.films.map((film) => film.id);

export function getFilm(id: string) {
  const filmRow = filmRowsById.get(id);
  if (!filmRow) throw new Error(`Unknown film id: ${id}`);
  return mapFilm(filmRow, indexes);
}
