'use server'

import {deleteSchema} from '@/schemas/defaultSchemas'
import {publicFormAction} from '@/lib/serverFunctions'
import {redirect} from 'next/navigation'
import {CreateBattle, DeleteBattle, GetBattle, UpdateBattle} from '@/dal/battles'
import {battleSchema, createBattleSchema} from '@/schemas/battleSchemas'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'
import {Role} from '@/generated/prisma/enums'


export const createBattleAction = publicFormAction({
  schema: createBattleSchema,
  serverFn: async({data: data, logger}) => {
    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling createBattleAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling createBattleAction, user: ${profile.id}`)
      return
    }

    const battle = await CreateBattle(data)
    logger.info(`Created new battle: ${battle.id}.`)


    redirect('/manage/battle')
  },
  functionName: 'Create Battle',
  globalErrorMessage: "Failed to create battle",
})


export const updateBattleAction = publicFormAction({
  schema: battleSchema,
  serverFn: async({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling updateBattleAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling updateBattleAction, user: ${profile.id}`)
      return
    }

    if (!await GetBattle(data.id)){
      throw new Error("battle with this id not found")
    }

    await UpdateBattle(data.id, data)
    logger.info(`Updated battle: ${data.id}.`)

    redirect('/manage/battle')
  },
  functionName: 'Update Battle',
  globalErrorMessage: "Failed to update battle",
})


export const deleteBattleAction = publicFormAction({
  schema: deleteSchema,
  serverFn: async({data: {id}, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling deleteBattleAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling deleteBattleAction, user: ${profile.id}`)
      return
    }

    if (!id){
      throw new Error("Id not found.")
    }

    await DeleteBattle(id)
    logger.info(`Battle with id: ${id} deleted.`)


    redirect('/manage/battle')
  },
  functionName: "Delete Battle",
  globalErrorMessage: "Failed to delete battle."
})