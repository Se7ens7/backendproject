import {type FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Crown} from 'lucide-react'
import CampaignForm from '@/components/custom/campaignForm'
import {GetAllNations} from '@/dal/nations'
import type {SelectOption} from '@/components/custom/formSelect'


const CreateCampaignPage : FunctionComponent =  async() => {

  const nations = await GetAllNations()
  const nationSelectOptions:SelectOption[] = nations.map(nation => ({
    value: nation.id,
    label: nation.name,
  }))

  return(
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-3xl font-serif">Add a Campaign</CardTitle>
          <CardDescription>
            Fill out the form below to add a new campaign
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <CampaignForm nationOptions={nationSelectOptions}/>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


export default CreateCampaignPage

