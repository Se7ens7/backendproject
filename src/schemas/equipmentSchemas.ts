import {z} from 'zod'
import {EquipmentType} from '@/lib/nations-data'


export const equipmentSchema = z.object({

  id: z
    .uuid(),

  name: z
    .string(),

  description: z.preprocess(
    val => (val == '' ? undefined : val),
    z
      .string()
      .max(100, {error: "Cannot be more than 100 characters."})
      .optional()),

  imageURL: z.preprocess(
    val => (val == '' ? undefined : val),
    z
      .url({error: "Must be a valid URL."})
      .optional()),

  type: z.
    enum(Object.values(EquipmentType)),

})


export const createEquipmentSchema = equipmentSchema.omit({id: true})

