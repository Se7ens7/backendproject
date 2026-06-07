import type {FunctionComponent} from 'react'
import {Button} from '@/components/ui/button'
import {Plus} from 'lucide-react'
import CrudTable from '@/components/crudTable'
import {deleteRegimentAction} from '@/serverFunctions/regiments'
import {GetAllRegiments} from '@/dal/regiments'



const ManageRegimentsPage: FunctionComponent = async() => {

  const regiments = await GetAllRegiments()
  const items = regiments.map(regiment => ({
    id: regiment.id,
    name: regiment.name,
    directory: "regiment",
  }))

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="mb-8 text-4xl font-serif">Manage Regiments</h1>
          <Button asChild className="flex items-center gap-2">
            <a href="/manage/regiment/create" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Regiment
            </a>
          </Button>
        </div>

        <CrudTable items={items} deleteAction={deleteRegimentAction} detailPages={false}/>
      </div>
    </div>
  )
}


export default ManageRegimentsPage
