import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useMessages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchMessages() {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false })

      if (cancelled) return

      if (error) {
        setError(error.message)
      } else {
        setMessages(data || [])
      }
      setLoading(false)
    }

    fetchMessages()

    return () => { cancelled = true }
  }, [])

  async function refetch() {
    setLoading(true)
    setError(null)

    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setMessages(data || [])
    }
    setLoading(false)
  }

  return { messages, loading, error, refetch }
}

export async function submitContactMessage({ name, email, message }) {
  const { error } = await supabase
    .from('messages')
    .insert([{ name, email, message }])

  if (error) throw new Error(error.message)
}

export async function markMessageAsRead(id) {
  const { error } = await supabase
    .from('messages')
    .update({ is_read: true })
    .eq('id', id)

  if (error) throw new Error(error.message)
}

export async function deleteMessage(id) {
  const { error } = await supabase
    .from('messages')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
}
