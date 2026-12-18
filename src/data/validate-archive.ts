import { archiveSchema, type Archive } from "./schema.ts";

function checkUniqueIds(label: string, ids: string[], errors: string[]) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) errors.push(`Duplicate ${label} id: ${id}`);
    seen.add(id);
  }
}

function checkKnownId(label: string, id: string, knownIds: Set<string>, errors: string[]) {
  if (!knownIds.has(id)) errors.push(`Unknown ${label} id: ${id}`);
}

function validateReferences(archive: Archive): string[] {
  const errors: string[] = [];

  checkUniqueIds(
    "film",
    archive.films.map((film) => film.id),
    errors,
  );
  checkUniqueIds(
    "person",
    archive.people.map((person) => person.id),
    errors,
  );
  checkUniqueIds(
    "company",
    archive.companies.map((company) => company.id),
    errors,
  );
  checkUniqueIds(
    "festival",
    archive.festivals.map((festival) => festival.id),
    errors,
  );
  checkUniqueIds(
    "award",
    archive.awards.map((award) => award.id),
    errors,
  );

  const filmIds = new Set(archive.films.map((film) => film.id));
  const personIds = new Set(archive.people.map((person) => person.id));
  const companyIds = new Set(archive.companies.map((company) => company.id));
  const festivalIds = new Set(archive.festivals.map((festival) => festival.id));
  const awardIds = new Set(archive.awards.map((award) => award.id));

  for (const film of archive.films) {
    for (const id of film.directorIds)
      checkKnownId(`director person for ${film.id}`, id, personIds, errors);
    for (const id of film.companyIds)
      checkKnownId(`company for ${film.id}`, id, companyIds, errors);
    if ((film.poster === null) !== (film.posterAlt === null)) {
      errors.push(`Poster and posterAlt must both be present or null for ${film.id}`);
    }
  }

  for (const credit of archive.credits) {
    checkKnownId("film for credit", credit.filmId, filmIds, errors);
    checkKnownId("person for credit", credit.personId, personIds, errors);
  }

  for (const honour of archive.honours) {
    checkKnownId("film for honour", honour.filmId, filmIds, errors);
    const bodyIds = honour.bodyType === "Festival" ? festivalIds : awardIds;
    checkKnownId(`${honour.bodyType.toLowerCase()} for honour`, honour.bodyId, bodyIds, errors);
  }

  for (const row of archive.filmTaxonomy) {
    checkKnownId("film for taxonomy", row.filmId, filmIds, errors);
  }

  return errors;
}

/** Validate raw archive tables and their cross-table references. */
export function parseArchive(input: unknown): Archive {
  const archive = archiveSchema.parse(input);
  const errors = validateReferences(archive);
  if (errors.length > 0) {
    throw new Error(`Archive reference validation failed:\n- ${errors.join("\n- ")}`);
  }
  return archive;
}
