'use server'

import {publicFormAction} from '@/lib/serverFunctions'
import {deleteSchema} from '@/schemas/defaultSchemas'
import {redirect} from 'next/navigation'
import {CreateEquipment, DeleteEquipment, GetEquipmentById, UpdateEquipment} from '@/dal/equipment'
import {createEquipmentSchema, equipmentSchema} from '@/schemas/equipmentSchemas'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'
import {Role} from '@/generated/prisma/enums'


export const createEquipmentAction = publicFormAction({
  schema: createEquipmentSchema,
  serverFn: async ({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling createEquipmentAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling createEquipmentAction, user: ${profile.id}`)
      return
    }


    const equipment = await CreateEquipment(data)
    logger.info(`New equipment created: ${equipment.id}`)


    redirect('/manage/equipment')
  },
  functionName: 'Create Equipment',
  globalErrorMessage: 'Failed to create equipment.',
})

export const deleteEquipmentAction= publicFormAction({
  schema: deleteSchema,
  serverFn: async ({data: {id}, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling deleteEquipmentAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling deleteEquipmentAction, user: ${profile.id}`)
      return
    }

    if (!id){
      throw new Error("Id not found")
    }

    await DeleteEquipment(id)
    logger.info(`Equipment with id: ${id} deleted.`)


    redirect('/manage/equipment')
  },
  functionName: 'Delete Equipment',
  globalErrorMessage: "Failed to delete equipment.",
})

export const updateEquipmentAction = publicFormAction({
  schema: equipmentSchema,
  serverFn: async ({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling updateEquipmentAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling updateEquipmentAction, user: ${profile.id}`)
      return
    }

    if (!await GetEquipmentById(data.id)){
      throw new Error("Equipment not found.")
    }

    await UpdateEquipment(data.id, data)
    logger.info(`Equipment with id: ${data.id} updated.`)

    redirect('/manage/equipment')
  },
  functionName: 'Update Equipment',
  globalErrorMessage: "Failed to update equipment.",
})
