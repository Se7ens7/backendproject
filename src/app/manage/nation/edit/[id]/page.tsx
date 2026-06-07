import {type FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Crown} from 'lucide-react'
import {GetNationById} from '@/dal/nations'
import NationForm from '@/components/custom/nationForm'
import {GetNationTypes} from '@/dal/nationType'
import type {SelectOption} from '@/components/custom/formSelect'


interface PageProps {
  params: Promise<{
    id: string
  }>
}

const EditNationPage: FunctionComponent<PageProps> = async ({params}) => {

  const {id} = await params
  const nation = await GetNationById(id)

  const NationTypes= await GetNationTypes()
  const NationSelectOptions:SelectOption[]  = NationTypes.map(type => ({
      value: type.id,
      label: type.name
    }
  ))

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-3xl font-serif">Edit Nation</CardTitle>
          <CardDescription>
            Fill out the form below to edit the nation.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <NationForm initialData={nation} nationTypes={NationSelectOptions}/>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default EditNationPage