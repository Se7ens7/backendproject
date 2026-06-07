import { notFound } from "next/navigation"
import Image from "next/image"
import Link from 'next/link'
import {Crown, ArrowLeft, Plus} from 'lucide-react'
import { RegimentCard } from "@/components/regiment-card"
import {GetNationById} from '@/dal/nations'
import {GetRegimentsByNation} from '@/dal/regiments'
import {type Nation, type Regiment, Role} from '@/generated/prisma/client'
import {Button} from '@/components/ui/button'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'


export default async function NationPage({
                                           params,
                                         }: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const nation:Nation = await GetNationById(id)

  if (!nation) {
    notFound()
  }

  const regiments:Regiment[] = await GetRegimentsByNation(id)

  const profile = await getSessionProfileFromCookie()


  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Nations
          </Link>
          <div className="flex items-center gap-4">
            <Crown className="h-8 w-8 text-accent shrink-0" />
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground tracking-tight">
                {nation.name}
              </h1>
              <p className="text-muted-foreground mt-1">
                {nation.capital} • {nation.leader}
              </p>
            </div>
          </div>
        </div>
      </header>


      <div className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-8">
          <div className="relative aspect-[3/2] max-w-3xl mx-auto overflow-hidden rounded-lg border border-border">
            <Image
              src={nation.imageURL || "/placeholder.svg"}
              alt={`Flag of ${nation.name}`}
              fill
              className="image object-contain"
              unoptimized
            />
          </div>
        </div>
      </div>


      <main className="container mx-auto px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
              Regiments
            </h2>
            <div className="h-1 w-24 bg-accent rounded-full"></div>
            <p className="text-muted-foreground mt-3">
              Military units of {nation.name} during the Napoleonic Wars
            </p>
          </div>

          {profile && profile.role != Role.User &&
            <Button className="flex items-center gap-2 shrink-0">
              <Link href={`/nation/${id}/regiment/create`} className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Regiment
              </Link>
            </Button>
          }

        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {regiments.map((regiment, index) => (
            <RegimentCard key={index} regiment={regiment} nationId={nation.id} />
          ))}
        </div>
      </main>
    </div>
  )
}
