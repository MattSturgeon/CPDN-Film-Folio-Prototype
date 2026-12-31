import type {
  Archive,
  AwardRow,
  CompanyRow,
  CreditRow,
  FestivalRow,
  Film,
  FilmRow,
  HonourRow,
  PersonRow,
} from "./schema.ts";

export type FilmSourceTables = Omit<Archive, "filmTaxonomy">;

export interface ArchiveIndexes {
  peopleById: Map<string, PersonRow>;
  companiesById: Map<string, CompanyRow>;
  festivalsById: Map<string, FestivalRow>;
  awardsById: Map<string, AwardRow>;
  creditsByFilm: Map<string, CreditRow[]>;
  honoursByFilm: Map<string, HonourRow[]>;
}

export function indexArchive(tables: FilmSourceTables): ArchiveIndexes {
  const creditsByFilm = new Map<string, CreditRow[]>();
  for (const credit of tables.credits) {
    const credits = creditsByFilm.get(credit.filmId) ?? [];
    credits.push(credit);
    creditsByFilm.set(credit.filmId, credits);
  }

  const honoursByFilm = new Map<string, HonourRow[]>();
  for (const honour of tables.honours) {
    const honours = honoursByFilm.get(honour.filmId) ?? [];
    honours.push(honour);
    honoursByFilm.set(honour.filmId, honours);
  }

  return {
    peopleById: new Map(tables.people.map((person) => [person.id, person])),
    companiesById: new Map(tables.companies.map((company) => [company.id, company])),
    festivalsById: new Map(tables.festivals.map((festival) => [festival.id, festival])),
    awardsById: new Map(tables.awards.map((award) => [award.id, award])),
    creditsByFilm,
    honoursByFilm,
  };
}

export function mapFilm(film: FilmRow, indexes: ArchiveIndexes): Film {
  const credits = (indexes.creditsByFilm.get(film.id) ?? [])
    .toSorted((left, right) => left.billing - right.billing)
    .flatMap((credit) => {
      const person = indexes.peopleById.get(credit.personId);
      if (!person) return [];
      return [
        {
          personId: credit.personId,
          name: person.name,
          role: credit.role,
          billing: credit.billing,
        },
      ];
    });

  const companies = film.companyIds.flatMap((id) => {
    const company = indexes.companiesById.get(id);
    return company ? [company] : [];
  });

  const honours = (indexes.honoursByFilm.get(film.id) ?? []).flatMap((honour) => {
    const body =
      honour.bodyType === "Festival"
        ? indexes.festivalsById.get(honour.bodyId)
        : indexes.awardsById.get(honour.bodyId);
    if (!body) return [];
    return [
      {
        bodyId: honour.bodyId,
        bodyType: honour.bodyType,
        name: body.name,
        result: honour.result,
        year: honour.year,
        section: honour.section,
      },
    ];
  });

  return { ...film, credits, companies, honours };
}
