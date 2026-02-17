import { ExternalLink, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function BookmarkItem({ bookmark, onDelete }) {
  return (
    <li className="group flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:bg-accent">
      <a
        href={bookmark.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 min-w-0 flex-1"
      >
        <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" />
        <div className="min-w-0">
          <p className="font-medium truncate">{bookmark.title}</p>
          <p className="text-sm text-muted-foreground truncate">{bookmark.url}</p>
        </div>
      </a>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(bookmark.id)}
        className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </li>
  )
}
