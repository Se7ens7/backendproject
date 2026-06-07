'use server'

import {publicFormAction} from '@/lib/serverFunctions'
import {createRegimentSchema, regimentSchema} from '@/schemas/regimentSchemas'
import {CreateRegiment, DeleteRegiment, GetRegimentById, UpdateRegiment} from '@/dal/regiments'
import {redirect} from 'next/navigation'
import {deleteSchema} from '@/schemas/defaultSchemas'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'
import {Role} from '@/generated/prisma/enums'

export const createRegimentAction = publicFormAction({
  schema: createRegimentSchema,
  serverFn: async ({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling createRegimentAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling createRegimentAction, user: ${profile.id}`)
      return
    }

    const regiment = await CreateRegiment(data)
    logger.info(`New regiment created: ${regiment.id}`)

    redirect("/")
  },
  functionName: 'createRegiment',
  globalErrorMessage: "Failed to create regiment",
})

export const updateRegimentAction = publicFormAction({
  schema: regimentSchema,
  serverFn: async ({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling updateRegimentAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling updateRegimentAction, user: ${profile.id}`)
      return
    }

    if (!await GetRegimentById(data.id)){
      throw new Error("Regiment not found.")
    }

    await UpdateRegiment(data.id, data)
    logger.info(`Regiment updated: ${data.id}`)

    redirect('/manage/regiment')
  },
  functionName: 'Update Regiment',
  globalErrorMessage: "Failed to update regiment",
})

export const deleteRegimentAction = publicFormAction({
  schema: deleteSchema,
  serverFn: async ({data: {id}, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling deleteRegimentAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling deleteRegimentAction, user: ${profile.id}`)
      return
    }

    if (!id){
      throw new Error("Id not found")
    }

    await DeleteRegiment(id)
    logger.info(`NationType with id: ${id} deleted.`)


    redirect('/manage/regiment')
  },
  functionName: 'Deleted regiment.',
  globalErrorMessage: 'Failed to delete regiment.',
})
