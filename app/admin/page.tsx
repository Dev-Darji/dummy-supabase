'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import EditableCard from './components/EditableCard'

interface Post {
  id: string | number
  title: string
  content: string
  isNew?: boolean
}

export default function Admin() {
  const [posts, setPosts] = useState<Post[]>([])
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [loadingPosts, setLoadingPosts] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function init() {
      const { data: userData } = await supabase.auth.getUser()
      if (!userData.user) {
        router.push('/login')
        return
      }
      setCheckingAuth(false)
      await fetchPosts()
    }
    init()
  }, [router])

  async function fetchPosts() {
    setLoadingPosts(true)
    const { data } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
    setPosts(data || [])
    setLoadingPosts(false)
  }

  function handleAddNew() {
    const tempId = `temp-${Date.now()}`
    setPosts([{ id: tempId, title: '', content: '', isNew: true }, ...posts])
  }

  function handleDiscardNew(id: string | number) {
    setPosts(posts.filter((p) => p.id !== id))
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (checkingAuth) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50">Checking authorization...</div>
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <Link href="/" className="font-semibold text-lg">Admin Panel</Link>
          <div className="flex items-center gap-3">
            <button
              onClick={handleAddNew}
              className="rounded-lg bg-indigo-600 text-white px-3 py-1.5 text-sm font-semibold"
            >
              + Add New
            </button>
            <Link href="/" className="text-xs font-semibold text-slate-600 px-3 py-1.5">View Site</Link>
            <button onClick={handleLogout} className="text-xs font-semibold border border-slate-300 rounded-lg px-3 py-1.5">
              Log Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 space-y-6">
        {loadingPosts ? (
          <p>Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="text-slate-500">No posts yet. Click "+ Add New" to create one.</p>
        ) : (
          posts.map((post) => (
            <EditableCard
              key={post.id}
              post={post}
              onSaved={fetchPosts}
              onDeleted={fetchPosts}
              onDiscardNew={handleDiscardNew}
            />
          ))
        )}
      </main>
    </div>
  )
}