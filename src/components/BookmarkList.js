import { Bookmark } from 'lucide-react'
import BookmarkItem from './BookmarkItem'

export default function BookmarkList({ bookmarks, onDelete }) {
  if (bookmarks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <Bookmark className="h-12 w-12 mb-4 opacity-30" />
        <p className="text-lg font-medium">No bookmarks yet</p>
        <p className="text-sm">Add your first bookmark above.</p>
      </div>
    )
  }

  return (
    <ul className="space-y-2">
      {bookmarks.map((bookmark) => (
        <BookmarkItem key={bookmark.id} bookmark={bookmark} onDelete={onDelete} />
      ))}
    </ul>
  )
}
