'use client'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function PostCard({ post }: { post: any }) {
  const router = useRouter()

  async function handleDelete() {
    const confirmed = confirm('Delete this post?')
    if (!confirmed) return
    const { error } = await supabase.from('posts').delete().eq('id', post.id)
    if (!error) router.refresh()
  }

  return (
    <article style={{ marginBottom: '24px', borderBottom: '1px solid #ddd', paddingBottom: '16px' }}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <button onClick={handleDelete} style={{ color: 'red' }}>Delete</button>
    </article>
  )
}