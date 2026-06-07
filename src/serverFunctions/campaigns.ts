'use server'

import {publicFormAction} from '@/lib/serverFunctions'
import {campaignSchema, createCampaignSchema} from '@/schemas/campaignSchemas'
import {CreateCampaign, DeleteCampaign, GetCampaignById, UpdateCampaign} from '@/dal/campaigns'
import {redirect} from 'next/navigation'
import {deleteSchema} from '@/schemas/defaultSchemas'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'
import {Role} from '@/generated/prisma/enums'


export const createCampaignAction = publicFormAction({
  schema: createCampaignSchema,
  serverFn: async ({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling createCampaignAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling createCampaignAction, user: ${profile.id}`)
      return
    }


    const campaign = await CreateCampaign(data)
    logger.info(`New campaign created: ${campaign.id}`)


    redirect("/campaigns")
  },
  functionName: 'Create campaign',
  globalErrorMessage: "Failed to create campaign.",
})

export const deleteCampaignAction = publicFormAction({
  schema: deleteSchema,
  serverFn: async ({data: {id}, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling deleteCampaignAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling deleteCampaignAction, user: ${profile.id}`)
      return
    }

    if (!id){
      throw new Error("Id not found")
    }

    await DeleteCampaign(id)
    logger.info(`Campaign with id: ${id} deleted.`)

    redirect("/manage/campaigns")
  },
  functionName: 'Delete campaign',
  globalErrorMessage: "Failed to delete campaign.",
})

export const updateCampaignAction = publicFormAction({
  schema: campaignSchema,
  serverFn: async ({data: data, logger}) => {

    const profile = await getSessionProfileFromCookie()
    if (!profile)
    {
      logger.error(`Unauthenticated user tried calling updateCampaignAction`)
      return
    }
    if (profile.role == Role.User)
    {
      logger.error(`Unauthorized user tried calling updateCampaignAction, user: ${profile.id}`)
      return
    }

    if (!await GetCampaignById(data.id)){
      throw new Error('Campaign not found.')
    }

    await UpdateCampaign(data.id, data)
    logger.info(`Campaign with id: ${data.id} updated.`)

    redirect('/manage/campaigns')
  },
  functionName: 'Update campaign',
  globalErrorMessage: "Failed to update campaign.",
})

