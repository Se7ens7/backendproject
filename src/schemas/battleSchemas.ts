import {z} from 'zod'


export const battleSchema = z.object({

  id: z
    .uuid(),

  name: z
    .string()
    .max(50, {error: 'Cannot be longer than 50 characters.'}),

  description: z.preprocess(
    val => (val == '' ? undefined : val),
    z
    .string()
    .max(100, {error: "Cannot be longer than 100 characters."})
    .optional()),

  attackerVictory: z
    .coerce.boolean(),

  startDate: z
    .coerce.date(),

  casualtiesAttackers: z.preprocess(
    val => (val == '' ? undefined : val),
    z
    .coerce.number()
    .optional()),

  casualtiesDefenders: z.preprocess(
    val => (val == '' ? undefined : val),
    z
    .coerce.number()
    .optional()),

  attackerIds: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((val) => (val === undefined ? [] : Array.isArray(val) ? val : [val])),

  defenderIds: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((val) => (val === undefined ? [] : Array.isArray(val) ? val : [val])),

  campaignId: z
    .uuid()
})

export const createBattleSchema = battleSchema.omit({id: true})

