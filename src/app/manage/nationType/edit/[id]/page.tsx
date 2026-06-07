import {type FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Crown} from 'lucide-react'
import NationTypeForm from '@/components/custom/nationTypeForm'
import {GetNationType} from '@/dal/nationType'


interface PageProps {
  params: Promise<{
    id: string
  }>
}

const EditNationTypePage: FunctionComponent<PageProps> = async ({params}) => {

  const {id} = await params
  const nationType = await GetNationType(id)

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-3xl font-serif">Edit Nation Type</CardTitle>
          <CardDescription>
            Fill out the form below to edit the nation type.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <NationTypeForm initialData={nationType}/>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default EditNationTypePage