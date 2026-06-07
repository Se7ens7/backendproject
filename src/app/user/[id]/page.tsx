import type { FunctionComponent } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { GetUserWithFavorites } from '@/dal/users'
import { RegimentCard } from '@/components/regiment-card'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

const ProfilePage: FunctionComponent<PageProps> = async ({ params }) => {
  const { id } = await params
  const profile = await GetUserWithFavorites(id)

  return (
    <div className="max-w-3xl mx-auto mt-12 px-6 space-y-12">
      <h1 className="text-4xl font-extrabold text-center mb-8">Profile</h1>

      {/* Account Info Card */}
      <Card className="shadow-lg">
        <CardHeader className="border-b">
          <h2 className="text-2xl font-semibold">Account Information</h2>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3">
            <Badge variant="secondary">Username</Badge>
            <span className="text-lg text-foreground font-medium">{profile!.username}</span>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="secondary">Email</Badge>
            <span className="text-lg text-foreground font-medium">{profile!.email}</span>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="secondary">Role</Badge>
            <span className="text-lg text-foreground font-medium">{profile!.role}</span>
          </div>
        </CardContent>
      </Card>

      {/* Favorites Section */}
      {profile!.favorites && profile!.favorites.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-6 text-center">Favorite Regiments</h2>
          <div className="flex flex-col gap-6">
            <Card className="p-2 m-3">
            {profile!.favorites.map((regiment) => (
                  <RegimentCard regiment={regiment} nationId={regiment.nationId} />
            ))}
            </Card>
          </div>
        </section>
      )}
    </div>
  )
}

export default ProfilePage
