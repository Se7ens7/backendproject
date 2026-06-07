import {type FunctionComponent} from 'react'
import ManageCardList from '@/components/manage-card-list'


const ManagePage: FunctionComponent = () => {
  return(
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-serif">Manage</h1>
          <ManageCardList/>
      </div>
    </div>

  )
}


export default ManagePage;
