import {z} from 'zod'


export const nationSchema = z.object({

  id: z
    .uuid(),

  name: z
    .string()
    .min(2, {error: 'Name must be at least 2 characters.'})
    .max(50, {error: 'Name cannot be more than 50 characters.'}),

  leader: z
    .string()
    .min(3, {error: 'Leader name must be at least 3 characters.'})
    .max(50, {error: 'Leader name cannot be more than 50 characters.'}),

  capital: z
    .string()
    .min(2, {error: 'Capital name must be at least 2 characters.'})
    .max(50, {error: 'Capital name cannot be more than 50 characters.'}),

  imageURL: z.preprocess(
    val => (val == '' ? undefined : val),
    z
      .url({error: "Must be a valid URL."})
      .optional()),

  major: z
    .coerce.boolean(),

  nationTypeId: z
    .uuid({error: "Nation TypeId must be a valid UUID."})

})


export const createNationSchema
  = nationSchema.omit({ id: true })

