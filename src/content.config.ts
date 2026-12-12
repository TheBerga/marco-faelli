import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The CMS may write an empty string for fields left blank: treat those as missing.
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === '' || value === null ? undefined : value), schema.optional());

// Dates are plain calendar days (yyyy-mm-dd), never converted across time zones.
const day = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.string().regex(/^\d{4}-\d{2}-\d{2}/, 'Data non valida (formato atteso: aaaa-mm-gg)'),
).transform((value) => value.slice(0, 10));

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    titolo: z.string(),
    data: day,
    tipo: z.enum(['Articolo', 'Saggio']).default('Articolo'),
    sommario: optional(z.string()),
    immagine: optional(z.string()),
    bozza: z.boolean().default(false),
    // Article built from blocks in the CMS; when present it replaces the Markdown body.
    blocchi: z
      .array(
        z.discriminatedUnion('_block', [
          z.object({ _block: z.literal('titolo'), testo: optional(z.string()) }),
          z.object({ _block: z.literal('paragrafo'), testo: optional(z.string()) }),
          z.object({
            _block: z.literal('immagine'),
            immagine: optional(z.string()),
            didascalia: optional(z.string()),
            descrizione: optional(z.string()),
            larghezza: optional(z.enum(['Nel testo', 'A tutta pagina'])),
          }),
          z.object({ _block: z.literal('citazione'), testo: optional(z.string()), autore: optional(z.string()) }),
        ]),
      )
      .nullish()
      .transform((list) => list ?? []),
  }),
});

const eventi = defineCollection({
  loader: glob({ base: './src/content/eventi', pattern: '**/*.md' }),
  schema: z.object({
    titolo: z.string(),
    data: day,
    data_fine: optional(day),
    ora: optional(z.string()),
    luogo: optional(z.string()),
    citta: optional(z.string()),
    ruolo: optional(z.string()),
    link: optional(z.string()),
    immagine: optional(z.string()),
  }),
});

const libri = defineCollection({
  loader: glob({ base: './src/content/libri', pattern: '**/*.md' }),
  schema: z.object({
    titolo: z.string(),
    sottotitolo: optional(z.string()),
    coautore: optional(z.string()),
    editore: optional(z.string()),
    anno: optional(z.union([z.string(), z.number()])),
    pagine: optional(z.union([z.string(), z.number()])),
    isbn: optional(z.string()),
    copertina: optional(z.string()),
    link_acquisto: optional(z.string()),
    citazione: optional(z.string()),
    ordine: z.coerce.number().catch(99),
    // Home page scroll scene: a portrait and the big word drifting behind it
    scena_immagine: optional(z.string()),
    scena_nome: optional(z.string()),
    scena_didascalia: optional(z.string()),
    presentazioni: z
      .array(
        z.object({
          luogo: z.string(),
          citta: optional(z.string()),
          data: optional(day),
          descrizione: optional(z.string()),
          foto: optional(z.string()),
        }),
      )
      .nullish()
      .transform((list) => list ?? []),
  }),
});

export const collections = { blog, eventi, libri };
