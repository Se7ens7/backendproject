import {type FunctionComponent} from 'react'
import {GetAllCampaigns} from '@/dal/campaigns'
import {type Campaign, Role} from '@/generated/prisma/client'
import CampaignCard from '@/components/campaign-card'
import {Button} from '@/components/ui/button'
import Link from 'next/link'
import {Plus} from 'lucide-react'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'


const CampaignsPage: FunctionComponent =  async() => {

  const campaigns: Campaign[] = await GetAllCampaigns()

  const profile = await getSessionProfileFromCookie()

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-serif font-bold text-foreground tracking-tight text-center">Campaigns</h1>
          <p className="text-center text-muted-foreground mt-2 text-balance">
            The military campaigns of the Napoleonic Wars
          </p>
        </div>

        {profile && profile.role != Role.User &&
        <div className="flex justify-end mb-6">
          <Button className="flex items-center gap-2 shrink-0">
            <Link href="/manage/campaigns/create" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Campaign
            </Link>
          </Button>
        </div>
        }

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
              <CampaignCard campaign={campaign}/>
            ))}
        </div>
      </main>

      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground">
            A historical reference of campaigns during the Napoleonic era
          </p>
        </div>
      </footer>
    </div>
  )
}


export default CampaignsPage

