import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useProjects(featuredOnly = false) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchProjects() {
      if (!cancelled) setLoading(true)
      setError(null)

      let query = supabase
        .from('projects')
        .select('*')
        .order('order', { ascending: true })

      if (featuredOnly) {
        query = query.eq('featured', true)
      }

      const { data, error } = await query

      if (cancelled) return

      if (error) {
        setError(error.message)
      } else {
        setProjects(data || [])
      }
      setLoading(false)
    }

    fetchProjects()

    return () => { cancelled = true }
  }, [featuredOnly])

  return { projects, loading, error }
}

export async function createProject(project) {
  const { data, error } = await supabase
    .from('projects')
    .insert([project])
    .select()

  if (error) throw new Error(error.message)
  return data[0]
}

export async function updateProject(id, updates) {
  const { data, error } = await supabase
    .from('projects')
    .update(updates)
    .eq('id', id)
    .select()

  if (error) throw new Error(error.message)
  return data[0]
}

export async function deleteProject(id) {
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
}
