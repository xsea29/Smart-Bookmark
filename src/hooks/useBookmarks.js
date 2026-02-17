'use client'

import { useState, useEffect } from 'react'

export function useBookmarks(user) {
  const [bookmarks, setBookmarks] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      fetchBookmarks()
    }
  }, [user])

  const fetchBookmarks = async () => {
    try {
      const response = await fetch('/api/bookmarks')
      if (!response.ok) throw new Error('Failed to fetch')
      const { bookmarks } = await response.json()
      setBookmarks(bookmarks || [])
    } catch (error) {
      console.error('Error fetching bookmarks:', error)
    }
  }

  const addBookmark = async (title, url) => {
    setLoading(true)
    try {
      const response = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, url }),
      })

      if (!response.ok) throw new Error('Failed to add bookmark')
      
      await fetchBookmarks()
      return { success: true }
    } catch (error) {
      console.error('Error adding bookmark:', error)
      return { success: false, error }
    } finally {
      setLoading(false)
    }
  }

  const deleteBookmark = async (id) => {
    try {
      const response = await fetch(`/api/bookmarks/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete bookmark')
      
      await fetchBookmarks()
      return { success: true }
    } catch (error) {
      console.error('Error deleting bookmark:', error)
      return { success: false, error }
    }
  }

  return { bookmarks, loading, addBookmark, deleteBookmark }
}
