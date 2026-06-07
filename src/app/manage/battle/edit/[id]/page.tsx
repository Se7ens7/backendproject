import {type FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {GetBattleWithRegimentsById} from '@/dal/battles'
import {Crown} from 'lucide-react'
import BattleForm from '@/components/custom/battleForm'
import {GetAllCampaigns} from '@/dal/campaigns'
import {GetAllRegiments} from '@/dal/regiments'


interface PageProps {
  params: Promise<{
    id: string
  }>
}

const EditBattlePage: FunctionComponent<PageProps> = async ({params}) => {

  const {id} = await params
  const battle = await GetBattleWithRegimentsById(id)

  const battleFormated = battle ?
    {
      ...battle,
      startDate: battle.startDate?.toISOString().split('T')[0],
    } : undefined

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

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-3xl font-serif">Edit Battle</CardTitle>
          <CardDescription>
            Fill out the form below to edit a battle in the Napoleonic Era.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <BattleForm initialData={battleFormated} campaignSelectOptions={items} regimentOptions={regimentSelectOptions}/>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default EditBattlePage