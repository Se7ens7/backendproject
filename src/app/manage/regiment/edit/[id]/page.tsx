import {type FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Crown} from 'lucide-react'
import type {SelectOption} from '@/components/custom/formSelect'
import {GetRegimentWithEquipmentById} from '@/dal/regiments'
import {GetAllNations} from '@/dal/nations'
import RegimentForm from '@/components/custom/regimentForm'
import {GetAllEquipment} from '@/dal/equipment'


interface PageProps {
  params: Promise<{
    id: string
  }>
}

const EditRegimentPage: FunctionComponent<PageProps> = async ({params}) => {

  const {id} = await params
  const regiment = await GetRegimentWithEquipmentById(id)

  const regimentFormated = regiment ?
    {
      ...regiment,
      yearFormed: regiment.yearFormed?.toISOString().split('T')[0],
    } : undefined


  const nations = await GetAllNations()
  const nationSelectOptions:SelectOption[]  = nations.map(nation => ({
      value: nation.id,
      label: nation.name,
    }
  ))

  const equipment = await GetAllEquipment()
  const equipmentSelectOptions:SelectOption[] = equipment.map(equipment => ({
    value: equipment.id,
    label: equipment.name,
  }))


  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <Crown className="h-12 w-12 text-accent mb-2" />
          <CardTitle className="text-3xl font-serif">Edit Regiment</CardTitle>
          <CardDescription>
            Fill out the form below to edit the regiment.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <RegimentForm nationList={nationSelectOptions} initialData={regimentFormated} equipmentList={equipmentSelectOptions}/>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default EditRegimentPage