import {type FunctionComponent} from 'react'
import {Button} from '@/components/ui/button'
import {Plus} from 'lucide-react'
import CrudTable from '@/components/crudTable'
import {GetAllUsers} from '@/dal/users'
import {deleteUserAction} from '@/serverFunctions/users'

const ManageUsersPage: FunctionComponent = async() => {

  const users = await GetAllUsers()
  const items = users.map(user => ({
    id: user.id,
    name: user.username,
    directory: "user",
  }))

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="mb-8 text-4xl font-serif">Manage Users</h1>
          <Button asChild className="flex items-center gap-2">
            <a href="/manage/user/create" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add User
            </a>
          </Button>
        </div>

        <CrudTable items={items} deleteAction={deleteUserAction} detailPages={true}/>
      </div>
    </div>
  )
}


export default ManageUsersPage
