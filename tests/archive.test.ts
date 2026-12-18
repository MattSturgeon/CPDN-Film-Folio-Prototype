import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { z } from "zod";
import { indexArchive, mapFilm } from "../src/data/film-mapping.ts";
import { parseArchive } from "../src/data/validate-archive.ts";
import {
  awardRowSchema,
  companyRowSchema,
  creditRowSchema,
  festivalRowSchema,
  filmRowSchema,
  filmSchema,
  honourRowSchema,
  personRowSchema,
  taxonomyRowSchema,
} from "../src/data/schema.ts";

const archiveUrl = new URL("../src/data/archive/", import.meta.url);
const publicUrl = new URL("../public/", import.meta.url);

/**
 * Map sample data to the expected schema.
 */
const archiveTables = {
  films: { file: "films.json", schema: z.array(filmRowSchema) },
  credits: { file: "credits.json", schema: z.array(creditRowSchema) },
  people: { file: "people.json", schema: z.array(personRowSchema) },
  companies: { file: "companies.json", schema: z.array(companyRowSchema) },
  honours: { file: "honours.json", schema: z.array(honourRowSchema) },
  festivals: { file: "festivals.json", schema: z.array(festivalRowSchema) },
  awards: { file: "awards.json", schema: z.array(awardRowSchema) },
  filmTaxonomy: { file: "film-taxonomy.json", schema: z.array(taxonomyRowSchema) },
};

/**
 * Reads JSON from a file in `archivesUrl`, asserting that it is valid JSON.
 * @param file the filename
 * @returns the data
 */
async function readTable(file: string): Promise<unknown[]> {
  const value: unknown = JSON.parse(await readFile(new URL(file, archiveUrl), "utf8"));
  assert.ok(Array.isArray(value), `${file} must contain a JSON array`);
  return value;
}

test("archive data matches Zod schemas", async (context) => {
  const rawArchive: Record<string, unknown[]> = {};

  for (const [key, { file, schema }] of Object.entries(archiveTables)) {
    const rows = await readTable(file);
    rawArchive[key] = rows;

    await context.test(`${file} matches its row schema`, () => {
      const result = schema.safeParse(rows);
      assert.ok(result.success, result.success ? undefined : z.prettifyError(result.error));
      assert.equal(result.data.length, rows.length);
    });
  }

  await context.test("cross-table references and joined films are valid", () => {
    const archive = parseArchive(rawArchive);
    const indexes = indexArchive(archive);
    const films = archive.films.map((film) => mapFilm(film, indexes));

    assert.equal(films.length, archive.films.length);
    assert.equal(new Set(films.map((film) => film.id)).size, films.length);

    const invalidFilms = films.flatMap((film) => {
      const result = filmSchema.safeParse(film);
      return result.success ? [] : [{ id: film.id, error: z.prettifyError(result.error) }];
    });
    assert.deepEqual(invalidFilms, []);
  });

  // Check for broken references to poster files
  await context.test("every referenced poster exists", () => {
    const films = filmRowSchema.array().parse(rawArchive.films);
    const missingPosters = films.flatMap((film) =>
      film.poster && !existsSync(new URL(film.poster, publicUrl)) ? [film.poster] : [],
    );
    assert.deepEqual(missingPosters, []);
  });
});
