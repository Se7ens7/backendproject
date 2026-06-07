import type {FunctionComponent} from 'react'
import CrudTable from '@/components/crudTable'
import {Button} from '@/components/ui/button'
import {GetAllNations} from '@/dal/nations'
import {Plus} from 'lucide-react'
import {deleteNationAction} from '@/serverFunctions/nations'


const ManageNationsPage: FunctionComponent = async() => {

  const nations = await GetAllNations()
  const items = nations.map(nation => ({
    id: nation.id,
    name: nation.name,
    directory: "nation",
  }))


  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="mb-8 text-4xl font-serif">Manage Nations</h1>
          <Button asChild className="flex items-center gap-2">
            <a href="/manage/nation/create" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Nation
            </a>
          </Button>
        </div>

        <CrudTable items={items} deleteAction={deleteNationAction} detailPages={true}/>
      </div>
    </div>
  )
}

export default ManageNationsPage;
