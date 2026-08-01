import { Link } from '@tanstack/react-router'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
        <Link to="/" className="text-sm font-semibold tracking-tight">
          nub-demo
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link to="/" className="transition hover:text-foreground" activeOptions={{ exact: true }}>
            Home
          </Link>
          <Link to="/about" className="transition hover:text-foreground">
            About
          </Link>
        </nav>
      </div>
    </header>
  )
}
