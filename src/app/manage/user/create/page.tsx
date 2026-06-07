import {type FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import UserForm from '@/components/custom/userForm'
import {Crown} from 'lucide-react'




const CreateUserPage: FunctionComponent = () => {


  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-3xl font-serif">Create new user</CardTitle>
          <CardDescription>
            Fill out the form below to create a new user.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <UserForm/>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CreateUserPage