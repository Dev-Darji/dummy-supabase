import { supabase } from "@/lib/supabaseClient"
import PostCard from "./components/PostCard"

interface Post {
  id: string | number
  title: string
  content: string
  created_at?: string
}

function formatDate(dateStr?: string) {
  if (!dateStr) return ''
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  } catch (e) {
    return dateStr
  }
}

export default async function Home() {
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full rounded-2xl border border-red-200 bg-red-50 p-6 text-center shadow-sm">
          <h2 className="text-lg font-bold text-red-800">Error Loading Posts</h2>
          <p className="mt-2 text-sm text-red-600">{error.message}</p>
        </div>
      </main>
    )
  }

  const postsList: Post[] = posts || []

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-xl shadow-md shadow-indigo-200">
              P
            </div>
            <span className="font-semibold text-lg tracking-tight text-slate-900">Practice Blog</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Database
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Intro Hero */}
        <div className="relative overflow-hidden rounded-3xl bg-indigo-950 px-8 py-12 text-white shadow-xl lg:px-12 mb-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_45%)]" />
          <div className="relative max-w-2xl">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Sharing knowledge, one post at a time.
            </h1>
            <p className="mt-3 text-base text-indigo-200/90 leading-relaxed">
              A dynamically rendered practice blog powered by Next.js and Supabase.
            </p>
          </div>
        </div>

        {/* Post Feed */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-5">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Latest Articles
            </h2>
            <span className="text-sm font-medium text-slate-500">
              {postsList.length} {postsList.length === 1 ? 'article' : 'articles'} found
            </span>
          </div>

          {postsList.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center bg-white shadow-xs">
              <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">No posts found</h3>
              <p className="mt-2 text-sm text-slate-500">There are no posts in the database yet. Go to /admin to add one!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {postsList.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/60 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          &copy; {new Date().getFullYear()} Practice Blog. Powered by Next.js & Supabase.
        </div>
      </footer>
    </div>
  )
}