import { notFound } from "next/navigation"
import Image from "next/image"
import Link from 'next/link'
import {ArrowLeft, Users, Calendar, Shield, Swords, MapPin, Plus} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EquipmentItem } from "@/components/equipment-item"
import {GetNationById} from '@/dal/nations'
import {GetRegimentById} from '@/dal/regiments'
import AddFavoriteForm from '@/components/custom/addFavoriteForm'
import {getSessionProfile, GetUserWithFavorites} from '@/dal/users'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'

export default async function RegimentPage({ params }: { params: { id: string; regimentId: string } | Promise<{ id: string; regimentId: string }> }) {
  const { id, regimentId } = await params;
  if (!id || !regimentId) {
    notFound();
  }

  const nation = await GetNationById(id);
  const regiment = await GetRegimentById(regimentId);

  const profile = await getSessionProfileFromCookie()

  const userFavorites = await GetUserWithFavorites(profile.id)
  const alreadyFavorited = userFavorites?.favorites.some(fav => fav.id === regimentId)


  if (!nation || !regiment) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <Link
            href={`/nation/${nation.id}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {nation.name}
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <h1 className="text-3xl font-serif font-bold text-foreground tracking-tight text-balance">
                    {regiment.name}
                  </h1>
                  {regiment.nickname && <p className="text-lg text-muted-foreground mt-1">{regiment.nickname}</p>}
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={regiment.imageURL || "/placeholder.svg"}
                      alt={`${regiment.name} soldiers`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  {regiment.description && (
                    <p className="text-foreground leading-relaxed text-pretty">{regiment.description}</p>
                  )}
                </CardContent>
              </Card>
            </div>


            <div className="space-y-6">
              <Tabs defaultValue="info" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="info">Details</TabsTrigger>
                  <TabsTrigger value="equipment">Equipment</TabsTrigger>
                </TabsList>

                <TabsContent value="info" className="mt-4">
                  <Card>
                    <CardContent className="pt-6 space-y-6">
                      {/* Nation Info */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                          <Shield className="h-4 w-4 text-accent" />
                          Nation
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="relative w-16 h-10 shrink-0 rounded overflow-hidden border border-border">
                            <Image
                              src={nation.imageURL || "/placeholder.svg"}
                              alt={`Flag of ${nation.name}`}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <p className="font-semibold text-foreground">{nation.name}</p>
                        </div>
                      </div>

                      {/* Manpower */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                          <Users className="h-4 w-4 text-accent" />
                          Manpower
                        </div>
                        <p className="text-lg font-bold text-foreground">{regiment.manPower}</p>
                      </div>

                      {/* Year Formed */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                          <Calendar className="h-4 w-4 text-accent" />
                          Year Formed
                        </div>
                        <p className="text-lg font-bold text-foreground">{regiment.yearFormed?.getFullYear()}</p>
                      </div>

                      {/* Regiment Type */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                          <Swords className="h-4 w-4 text-accent" />
                          Regiment Type
                        </div>
                        <p className="text-foreground">{regiment.type}</p>
                      </div>


                      <div className="space-y-2">

                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                          <AddFavoriteForm id={regimentId} isInitiallyFavorite={alreadyFavorited}/>
                        </div>

                      </div>

                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="equipment" className="mt-4">
                  <Card>
                    <CardContent className="pt-6 space-y-3">
                      {regiment.equipment.map((item, index) => (
                        <EquipmentItem key={index} name={item.name} description={item.description || ""} />
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Campaigns - Full Width Below */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent" />
                Battles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {regiment.battlesAsAttacker.map((battle, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-foreground">{battle.name}</span>
                  </li>
                ))}

                {regiment.battlesAsDefender.map((battle, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-foreground">{battle.name}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
