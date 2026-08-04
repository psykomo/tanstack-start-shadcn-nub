import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <Badge variant="outline" className="mb-4">
        TanStack Start
      </Badge>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Your project name
      </h1>
      <p className="mt-4 max-w-xl text-base text-muted-foreground">
        A blank TanStack Start app with shadcn/ui (Base UI) ready to go. Add
        routes under <code className="rounded bg-muted px-1.5 py-0.5 text-sm">src/routes/</code>
        {' '}and components with{' '}
        <code className="rounded bg-muted px-1.5 py-0.5 text-sm">nub dlx -p shadcn shadcn add</code>.
      </p>
      <div className="mt-8 flex gap-3">
        <Button render={<Link to="/about" />} nativeButton={false}>
          Get started
        </Button>
        <Button variant="outline" render={<Link to="/about" />} nativeButton={false}>
          Learn more
        </Button>
      </div>
    </main>
  )
}
