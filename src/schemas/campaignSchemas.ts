import {z} from 'zod'


export const campaignSchema = z.object({

  id: z
    .uuid(),

  name: z
    .string()
    .min(2, {error: 'Name must be at least 2 characters.'})
    .max(50, {error: 'Name cannot be more than 50 characters.'}),

  imageURL: z.preprocess(
    val => (val == '' ? undefined : val),
    z
    .url({error: "Must be a valid URL."})
    .optional()),

  description: z.preprocess(
    val => (val == '' ? undefined : val),
    z
    .string()
    .max(50, {error: 'Summary cannot be more than 50 characters.'})
    .optional()),

  descriptionLong: z
    .string()
    .min(10, {error: 'Description must be at least 10 characters.'})
    .max(3000, {error: 'Description cannot be more than 3000 characters.'}),

  startDate: z
    .coerce.date(),

  endDate: z
    .coerce.date(),

  attackerIds: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((val) => (val === undefined ? [] : Array.isArray(val) ? val : [val])),

  defenderIds: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((val) => (val === undefined ? [] : Array.isArray(val) ? val : [val])),

})


export const createCampaignSchema = campaignSchema.omit({id: true})

