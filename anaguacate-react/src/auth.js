import { supabase } from './supabaseClient'

export async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { error }
  return { user: data.user }
}

export async function getUserProfile() {
  const { data: userData, error: userError } = await supabase.auth.getUser()
  if (userError) return { error: userError }
  if (!userData?.user) return { error: { message: 'No hay usuario logueado' } }

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userData.user.id)
    .single()

  if (error) return { error }
  return { profile }
}