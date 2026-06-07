import type {FunctionComponent} from 'react'
import {Button} from '@/components/ui/button'
import {Plus} from 'lucide-react'
import CrudTable from '@/components/crudTable'
import {deleteNationTypeAction} from '@/serverFunctions/nations'
import {GetNationTypes} from '@/dal/nationType'



const ManageNationTypesPage: FunctionComponent = async() => {

  const nationTypes = await GetNationTypes()
  const items = nationTypes.map(type => ({
    id: type.id,
    name: type.name,
    directory: "nationType",
  }))

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="mb-8 text-4xl font-serif">Manage Nation Types</h1>
          <Button asChild className="flex items-center gap-2">
            <a href="/manage/nationType/create" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Nation Type
            </a>
          </Button>
        </div>

        <CrudTable items={items} deleteAction={deleteNationTypeAction} detailPages={false}/>
      </div>
    </div>
  )
}


export default ManageNationTypesPage
