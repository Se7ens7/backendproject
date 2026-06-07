import {z} from 'zod'
import {RegimentType} from '@/lib/nations-data'


export const regimentSchema = z.object({

  id: z
    .uuid(),

  name: z
    .string()
    .min(2, {error: 'Name must be at least 2 characters.'})
    .max(50, {error: 'Name cannot be more than 50 characters.'}),

  nickname: z.preprocess(
    val => (val == '' ? undefined : val),
    z
      .string()
      .max(30, {error: 'Cannot be longer than 30 characters.'})
      .optional()),

  yearFormed: z.preprocess(
    val => (val == '' ? undefined : val),
    z
      .coerce.date()
      .optional()),

  imageURL: z.preprocess(
    val => (val == '' ? undefined : val),
    z
      .url({error: "Must be a valid URL."})
      .optional()),

  imageCOA: z.preprocess(
    val => (val == '' ? undefined : val),
    z
      .url({error: "Must be a valid URL."})
      .optional()),

  manPower: z.preprocess(
    val => (val == '' ? undefined : val),
    z
      .coerce.number()
      .optional()),

  description: z.preprocess(
    val => (val == '' ? undefined : val),
    z
      .string()
      .max(300, {error: "Cannot be more than 300 characters."})
      .optional()),

  type: z
    .enum(Object.values(RegimentType)),

  equipmentIds: z.preprocess((val) => {
    if (val === undefined || val === null) return []
    if (Array.isArray(val)) return val
    return [val]
  }, z.array(z.string())),

  nationId: z
    .uuid({error: 'NationId must be a valid UUID.'})
})

export const createRegimentSchema = regimentSchema.omit({id: true})

