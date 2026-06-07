'use server'

import {publicFormAction} from '@/lib/serverFunctions'
import {createNationSchema, nationSchema} from '@/schemas/nationSchemas'
import {CreateNation, DeleteNation, GetNationById, UpdateNation} from '@/dal/nations'
import {redirect} from 'next/navigation'
import {deleteSchema} from '@/schemas/defaultSchemas'
import {createNationTypeSchema, nationTypeSchema} from '@/schemas/nationTypeSchemas'
import {CreateNationType, DeleteNationType, GetNationType, UpdateNationType} from '@/dal/nationType'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'
import {Role} from '@/generated/prisma/enums'



export const createNationAction = publicFormAction({
  schema: createNationSchema,
  serverFn: async ({data : data, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling createNationAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling createNationAction, user: ${profile.id}`)
      return
    }

    const nation = await CreateNation(data)
    logger.info(`New nation created: ${nation.id}`)


    redirect('/')
  },
  functionName: 'Create Nation.',
  globalErrorMessage: 'Failed to create nation.',

})

export const updateNationAction = publicFormAction({
  schema: nationSchema,
  serverFn: async({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling updateNationAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling updateNationAction, user: ${profile.id}`)
      return
    }

    if (!await GetNationById(data.id)){
      throw new Error("Nation not found.")
    }

    await UpdateNation(data.id, data)
    logger.info(`Nation created: ${data.id} updated.`)

    redirect('/manage/nation')
  },
  functionName: 'Update Nation.',
  globalErrorMessage: 'Failed to update nation.',
})

export const deleteNationAction = publicFormAction({
  schema: deleteSchema,
  serverFn: async ({data: {id}, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling deleteNationAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling deleteNationAction, user: ${profile.id}`)
      return
    }

    if (!id) {
      throw new Error("Id not found")
    }

    await DeleteNation(id)
    logger.info(`Nation with id: ${id} deleted.`)

    redirect('/manage/nation')
  },
  functionName: 'Deleted Nation.',
  globalErrorMessage: 'Failed to delete Nation.',
})


export const createNationTypeAction = publicFormAction({
  schema: createNationTypeSchema,
  serverFn: async ({data: data, logger}) => {
    const nationType = await CreateNationType(data)
    logger.info(`New nationType created: ${nationType.id}`)

    redirect('/manage/nationType')
  },
  functionName: 'Create Nation type.',
  globalErrorMessage: 'Failed to create nation type.',
})


export const deleteNationTypeAction = publicFormAction({
  schema: deleteSchema,
  serverFn: async ({data: {id}, logger}) => {
    if (!id){
      throw new Error("Id not found")
    }

    await DeleteNationType(id)
    logger.info(`NationType with id: ${id} deleted.`)


    redirect('/manage/nationType')
  },
  functionName: 'Deleted Nation type.',
  globalErrorMessage: 'Failed to delete Nation type.',
})


export const updateNationTypeAction = publicFormAction({
  schema: nationTypeSchema,
  serverFn: async ({data: data, logger}) => {

    if (!await GetNationType(data.id)){
      throw new Error("No nation type with this id.")
    }

    await UpdateNationType(data.id, data)
    logger.info(`NationType with id: ${data.id} updated.`)

    redirect('/manage/nationType')
  },
  functionName: 'Update Nation type.',
  globalErrorMessage: 'Failed to update Nation type.',
})


