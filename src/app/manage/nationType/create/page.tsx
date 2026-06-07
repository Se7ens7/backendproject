import {type FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Crown} from 'lucide-react'
import NationTypeForm from '@/components/custom/nationTypeForm'




const CreateNationTypePage: FunctionComponent = () => {


  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-3xl font-serif">Add a Nation Type</CardTitle>
          <CardDescription>
            Fill out the form below to create a new nation type.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <NationTypeForm/>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CreateNationTypePage