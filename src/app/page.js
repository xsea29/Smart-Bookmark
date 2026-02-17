'use client'

import { Loader2 } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { useBookmarks } from '@/hooks/useBookmarks'
import AuthPage from '@/components/AuthPage'
import Header from '@/components/Header'
import BookmarkForm from '@/components/BookmarkForm'
import BookmarkList from '@/components/BookmarkList'

export default function Home() {
  const { user, loading: authLoading, signInWithGoogle, signOut } = useAuth()
  const { bookmarks, loading: bookmarksLoading, addBookmark, deleteBookmark } = useBookmarks(user)

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) {
    return <AuthPage onSignIn={signInWithGoogle} loading={false} />
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onSignOut={signOut} />
      <main className="mx-auto max-w-2xl px-4 py-8">
        <BookmarkForm onAdd={addBookmark} loading={bookmarksLoading} />
        <BookmarkList bookmarks={bookmarks} onDelete={deleteBookmark} />
      </main>
    </div>
  )
}
