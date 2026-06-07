import {z} from 'zod'


export const nationTypeSchema = z.object({

  id: z
    .uuid(),

  name: z
    .string()
    .max(25, {error: "Cannot be more than 25 characters."}),

  description: z
    .string()
    .max(50, {error: "Cannot be more than 50 characters."}),

})


export const createNationTypeSchema = nationTypeSchema.omit({id: true})

