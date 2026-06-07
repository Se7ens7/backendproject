import {type FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Crown} from 'lucide-react'
import {GetUserById} from '@/dal/users'
import UserForm from '@/components/custom/userForm'


interface PageProps {
  params: Promise<{
    id: string
  }>
}

const EditUserPage: FunctionComponent<PageProps> = async ({params}) => {

  const {id} = await params
  const user = await GetUserById(id)
  console.log("Fetched user:", user)

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-3xl font-serif">Edit user</CardTitle>
          <CardDescription>
            Fill out the form below to edit the user.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <UserForm initialData={user}/>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default EditUserPage