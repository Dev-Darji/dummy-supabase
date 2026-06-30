'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

interface Post {
  id: string | number
  title: string
  content: string
  isNew?: boolean
}

export default function EditableCard({
  post,
  onSaved,
  onDeleted,
  onDiscardNew,
}: {
  post: Post
  onSaved: () => void
  onDeleted: () => void
  onDiscardNew: (id: string | number) => void
}) {
  const [title, setTitle] = useState(post.title)
  const [content, setContent] = useState(post.content)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const isDirty = title !== post.title || content !== post.content || post.isNew

  async function handleSave() {
    if (!title.trim()) {
      setError('Title is required.')
      return
    }
    setError('')
    setSaving(true)

    if (post.isNew) {
      const { error } = await supabase.from('posts').insert([{ title, content }])
      if (error) setError(error.message)
      else onSaved()
    } else {
      const { error } = await supabase
        .from('posts')
        .update({ title, content })
        .eq('id', post.id)
      if (error) setError(error.message)
      else onSaved()
    }
    setSaving(false)
  }

  function handleDiscard() {
    if (post.isNew) {
      onDiscardNew(post.id)
    } else {
      setTitle(post.title)
      setContent(post.content)
      setError('')
    }
  }

  async function handleDelete() {
    const confirmed = confirm('Delete this post?')
    if (!confirmed) return
    const { error } = await supabase.from('posts').delete().eq('id', post.id)
    if (!error) onDeleted()
  }

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Post title"
        className="block w-full text-lg font-bold rounded-lg border border-slate-300 px-3 py-2"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Post content"
        rows={4}
        className="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        {!post.isNew ? (
          <button onClick={handleDelete} className="text-xs font-semibold text-red-600 hover:text-red-700">
            Delete
          </button>
        ) : <span />}

        <div className="flex gap-2">
          <button
            onClick={handleDiscard}
            disabled={!isDirty}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 text-slate-600 disabled:opacity-40"
          >
            Discard
          </button>
          <button
            onClick={handleSave}
            disabled={!isDirty || saving}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white disabled:opacity-40"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}