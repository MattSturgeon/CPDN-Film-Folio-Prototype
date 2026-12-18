import { z } from "zod";

const filmIdSchema = z.string();
const personIdSchema = z.string();
const companyIdSchema = z.string();
const festivalIdSchema = z.string();
const awardIdSchema = z.string();

export const filmRowSchema = z.strictObject({
  id: filmIdSchema,
  title: z.string(),
  slug: z.string(),
  year: z.number().int(),
  published: z.iso.date(),
  editorialType: z.string(),
  synopsis: z.string(),
  runtimeSeconds: z.number().int().nonnegative().nullable(),
  form: z.string(),
  genres: z.array(z.string()),
  themes: z.array(z.string()),
  techniques: z.array(z.string()),
  country: z.string(),
  filmingCountry: z.string(),
  storyLocation: z.string(),
  shootingFormat: z.string(),
  colour: z.string(),
  aspectRatio: z.string(),
  popularity: z.number().int().nonnegative(),
  directorIds: z.array(personIdSchema),
  companyIds: z.array(companyIdSchema),
  poster: z.string().nullable(),
  posterAlt: z.string().nullable(),
});

export const creditRowSchema = z.strictObject({
  filmId: filmIdSchema,
  personId: personIdSchema,
  role: z.string(),
  character: z.string().nullable(),
  billing: z.number().int().positive(),
});

export const personRowSchema = z.strictObject({
  id: personIdSchema,
  name: z.string(),
  slug: z.string(),
  primaryRole: z.string(),
  biography: z.string().nullable(),
  country: z.string(),
});

export const companyRowSchema = z.strictObject({
  id: companyIdSchema,
  name: z.string(),
  slug: z.string(),
  country: z.string(),
  foundedYear: z.number().int(),
});

export const honourRowSchema = z.strictObject({
  filmId: filmIdSchema,
  bodyId: z.string(),
  bodyType: z.enum(["Festival", "Award"]),
  result: z.string(),
  year: z.number().int(),
  section: z.string(),
});

export const festivalRowSchema = z.strictObject({
  id: festivalIdSchema,
  name: z.string(),
  slug: z.string(),
  city: z.string(),
  country: z.string(),
  foundedYear: z.number().int(),
  usualMonth: z.string(),
  format: z.array(z.string()),
  focus: z.array(z.string()),
  description: z.string(),
  website: z.url(),
});

export const awardRowSchema = z.strictObject({
  id: awardIdSchema,
  name: z.string(),
  slug: z.string(),
  category: z.string(),
  description: z.string(),
});

export const taxonomyRowSchema = z.strictObject({
  filmId: filmIdSchema,
  taxonomy: z.enum(["genre", "theme", "technique", "form", "country", "storyLocation"]),
  term: z.string(),
});

export const archiveSchema = z.strictObject({
  films: z.array(filmRowSchema),
  credits: z.array(creditRowSchema),
  people: z.array(personRowSchema),
  companies: z.array(companyRowSchema),
  honours: z.array(honourRowSchema),
  festivals: z.array(festivalRowSchema),
  awards: z.array(awardRowSchema),
  filmTaxonomy: z.array(taxonomyRowSchema),
});

export const filmCreditSchema = z.strictObject({
  personId: personIdSchema,
  name: z.string(),
  role: z.string(),
  billing: z.number().int().positive(),
});

export const filmHonourSchema = z.strictObject({
  bodyId: z.string(),
  bodyType: honourRowSchema.shape.bodyType,
  name: z.string(),
  result: z.string(),
  year: z.number().int(),
  section: z.string(),
});

export const filmSchema = filmRowSchema.extend({
  credits: z.array(filmCreditSchema),
  companies: z.array(companyRowSchema),
  honours: z.array(filmHonourSchema),
});

export type Archive = z.infer<typeof archiveSchema>;
export type FilmRow = z.infer<typeof filmRowSchema>;
export type CreditRow = z.infer<typeof creditRowSchema>;
export type PersonRow = z.infer<typeof personRowSchema>;
export type CompanyRow = z.infer<typeof companyRowSchema>;
export type HonourRow = z.infer<typeof honourRowSchema>;
export type FestivalRow = z.infer<typeof festivalRowSchema>;
export type AwardRow = z.infer<typeof awardRowSchema>;
export type Film = z.infer<typeof filmSchema>;
