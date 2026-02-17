import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function BookmarkForm({ onAdd, loading }) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !url.trim()) return

    const result = await onAdd(title, url)
    if (result.success) {
      setTitle('')
      setUrl('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1"
          required
        />
        <Input
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          type="url"
          className="flex-1"
          required
        />
        <Button type="submit" disabled={loading} className="gap-2 shrink-0 w-full sm:w-auto">
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </div>
    </form>
  )
}
