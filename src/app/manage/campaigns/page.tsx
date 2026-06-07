import type {FunctionComponent} from 'react'
import CrudTable from '@/components/crudTable'
import {GetAllCampaigns} from '@/dal/campaigns'
import {Button} from '@/components/ui/button'
import {Plus} from 'lucide-react'
import {deleteCampaignAction} from '@/serverFunctions/campaigns'


const ManageCampaignsPage: FunctionComponent = async() => {

  const campaigns = await GetAllCampaigns()
  const items = campaigns.map(campaign => ({
    id: campaign.id,
    name: campaign.name,
    directory: "campaigns",
  }))


  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="mb-8 text-4xl font-serif">Manage Campaigns</h1>
          <Button asChild className="flex items-center gap-2">
            <a href="/manage/campaigns/create" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Campaign
            </a>
          </Button>
        </div>

        <CrudTable items={items} deleteAction={deleteCampaignAction} detailPages={true}/>
      </div>
    </div>
  )
}

export default ManageCampaignsPage;
