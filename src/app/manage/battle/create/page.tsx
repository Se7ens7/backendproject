import {type FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Crown} from 'lucide-react'
import BattleForm from '@/components/custom/battleForm'
import {GetAllCampaigns} from '@/dal/campaigns'
import {GetAllRegiments} from '@/dal/regiments'


const CreateBattlePage : FunctionComponent =  async() => {

  const campaigns = await GetAllCampaigns()
  const items = campaigns.map(campaign => ({
    value: campaign.id,
    label: campaign.name,
  }))

  const regiments = await GetAllRegiments()
  const regimentSelectOptions = regiments.map(regiment => ({
    value: regiment.id,
    label: regiment.name,
  }))

  return(
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-3xl font-serif">Add a Battle</CardTitle>
          <CardDescription>
            Fill out the form below to add a new battle
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <BattleForm campaignSelectOptions={items} regimentOptions={regimentSelectOptions}/>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


export default CreateBattlePage

