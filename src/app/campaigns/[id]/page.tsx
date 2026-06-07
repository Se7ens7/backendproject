import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowLeft, Swords, Shield, Users } from "lucide-react"
import Image from "next/image"
import Link from 'next/link'
import {notFound} from 'next/navigation'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {GetCampaignWithBattlesById} from '@/dal/campaigns'


function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

export default async function CampaignDetailPage({ params }: { params: { id: string} | Promise<{ id: string}> }){
  const {id} = await params
  if (!id) {
    notFound();
  }
  const campaign = await GetCampaignWithBattlesById(id)

  if (!campaign) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8">
          <h1 className="text-2xl font-serif font-bold text-foreground mb-4">Campaign Not Found</h1>
          <Link href="/campaigns">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Campaigns
            </Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <Link href="/campaigns">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Campaigns
          </Button>
        </Link>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card className="p-6">
              <h1 className="text-3xl font-serif font-bold text-foreground mb-4">{campaign.name}</h1>
              <div className="flex items-center gap-2 text-muted-foreground mb-6">
                <Calendar className="h-5 w-5" />
                <span>
                  {formatDate(campaign.startDate.toDateString())} - {formatDate(campaign.endDate.toDateString())}
                </span>
              </div>
              <div className="relative w-full h-64 rounded-lg overflow-hidden mb-6">
                <Image src={campaign.imageURL || "/placeholder.svg"} alt={campaign.name} fill className="object-cover" unoptimized/>
              </div>
              <p className="text-foreground leading-relaxed">{campaign.descriptionLong}</p>
            </Card>

            {/* Battles List */}
            <Card className="p-6">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                <Swords className="h-6 w-6" />
                Battles
              </h2>
              <div className="space-y-6">
                {campaign.battle.map((battle) => (
                  <Card key={battle.name} className="p-5 border border-border">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{battle.name}</h3>
                      </div>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed mb-4">{battle.description}</p>

                    {/* Casualties Section */}
                    {battle.casualtiesDefenders && battle.casualtiesAttackers && (
                      <div className="bg-muted/30 rounded-lg p-4 mb-4">
                        <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          Casualties
                        </h4>
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <p className="text-muted-foreground mb-1">Attacking Forces</p>
                            <p className="text-foreground font-medium">{battle.casualtiesAttackers}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-1">Defending Forces</p>
                            <p className="text-foreground font-medium">{battle.casualtiesDefenders}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Participating Regiments Section */}
                    {(battle.attackerRegiments.length > 0 || battle.defenderRegiments.length > 0) && (
                      <div className="space-y-3">
                        {battle.attackerRegiments.length > 0 && (
                          <div>
                            <h4 className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
                              <Swords className="h-3 w-3 text-red-600" />
                              Attacking Regiments
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {battle.attackerRegiments.map((regiment, idx) => (
                                <TooltipProvider key={idx}>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Link
                                        href={`/nation/${regiment.nation.id}/regiment/${regiment.id}`}
                                        className="hover:scale-110 transition-transform"
                                      >
                                        <Image
                                          src={regiment.imageCOA || "/placeholder.svg"}
                                          alt={regiment.name}
                                          width={48}
                                          height={48}
                                          className="rounded border-2 border-amber-200 hover:border-amber-400"
                                          unoptimized
                                        />
                                      </Link>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>{regiment.name}</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              ))}
                            </div>
                          </div>
                        )}

                        {battle.defenderRegiments.length > 0 && (
                          <div>
                            <h4 className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
                              <Shield className="h-3 w-3 text-blue-600" />
                              Defending Regiments
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {battle.defenderRegiments.map((regiment, idx) => (
                                <TooltipProvider key={idx}>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Link
                                        href={`/nation/${regiment.nation.id}/regiment/${regiment.id}`}
                                        className="hover:scale-110 transition-transform"
                                      >
                                        <Image
                                          src={regiment.imageCOA || "/placeholder.svg"}
                                          alt={regiment.name}
                                          width={48}
                                          height={48}
                                          className="rounded border-2 border-blue-200 hover:border-blue-400"
                                          unoptimized
                                        />
                                      </Link>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>{regiment.name}</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Attackers */}
            <Card className="p-6">
              <h2 className="text-xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                <Swords className="h-5 w-5 text-red-600" />
                Attacking Forces
              </h2>
              <div className="space-y-3">
                {campaign.attackers.map((nation) => (
                  <div key={nation.name} className="flex items-center gap-3">
                    <div className="relative w-12 h-8 rounded overflow-hidden border border-border flex-shrink-0">
                      <Image
                        src={nation.imageURL || "/placeholder.svg"}
                        alt={`${nation.name} flag`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground">{nation.name}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Defenders */}
            <Card className="p-6">
              <h2 className="text-xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Defending Forces
              </h2>
              <div className="space-y-3">
                {campaign.defenders.map((nation) => (
                  <div key={nation.name} className="flex items-center gap-3">
                    <div className="relative w-12 h-8 rounded overflow-hidden border border-border flex-shrink-0">
                      <Image
                        src={nation.imageURL || "/placeholder.svg"}
                        alt={`${nation.name} flag`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground">{nation.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
