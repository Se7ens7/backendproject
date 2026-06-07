import type {FunctionComponent} from 'react'
import CrudTable from '@/components/crudTable'
import {Button} from '@/components/ui/button'
import {Plus} from 'lucide-react'
import {deleteEquipmentAction} from '@/serverFunctions/equipment'
import {GetAllEquipment} from '@/dal/equipment'


const ManageEquipmentPage: FunctionComponent = async() => {

  const equipment = await GetAllEquipment()
  const items = equipment.map(equipment => ({
    id: equipment.id,
    name: equipment.name,
    directory: "equipment",
  }))


  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="mb-8 text-4xl font-serif">Manage Equipment</h1>
          <Button asChild className="flex items-center gap-2">
            <a href="/manage/equipment/create" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Equipment
            </a>
          </Button>
        </div>

        <CrudTable items={items} deleteAction={deleteEquipmentAction} detailPages={false}/>
      </div>
    </div>
  )
}

export default ManageEquipmentPage;
