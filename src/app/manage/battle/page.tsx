import type {FunctionComponent} from 'react'
import CrudTable from '@/components/crudTable'
import {Button} from '@/components/ui/button'
import {GetAllBattles} from '@/dal/battles'
import {Plus} from 'lucide-react'
import {deleteBattleAction} from '@/serverFunctions/battles'

const ManageBattlesPage: FunctionComponent = async() => {

  const battles = await GetAllBattles()
  const items = battles.map(battle => ({
    id: battle.id,
    name: battle.name,
    directory: "battle",
  }))


  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="mb-8 text-4xl font-serif">Manage Battles</h1>
          <Button asChild className="flex items-center gap-2">
            <a href="/manage/battle/create" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Battle
            </a>
          </Button>
        </div>

        <CrudTable items={items} deleteAction={deleteBattleAction} detailPages={false}/>
      </div>
    </div>
  )
}

export default ManageBattlesPage;
