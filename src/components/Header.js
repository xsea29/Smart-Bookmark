import { Bookmark, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header({ onSignOut }) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Bookmark className="h-4.5 w-4.5 text-primary-foreground" />
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">Smart Bookmark</h1>
        </div>
        <Button variant="ghost" size="sm" onClick={onSignOut} className="gap-2 text-muted-foreground">
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Sign out</span>
        </Button>
      </div>
    </header>
  )
}
