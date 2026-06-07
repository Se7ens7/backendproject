import NationsGallery from '@/components/nations-gallery'


export default function Home() {

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground tracking-tight text-center">
            Napoleonic Nations
          </h1>
          <p className="text-center text-muted-foreground mt-2 text-balance">
            Powers of the Napoleonic Wars (1803-1815)
          </p>
        </div>
        <NationsGallery />
      </main>

      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground">
            A historical reference of nations during the Napoleonic era
          </p>
        </div>
      </footer>
    </div>
  )
}
