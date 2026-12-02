// Signing in and out, with real accounts in Supabase.
//
// The provider remembers who is signed in. It gives `undefined` while it is
// still checking, and `null` when nobody is signed in.

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>
}

export function useUser() {
  return useContext(AuthContext)
}

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  if (!data.session) {
    // Email confirmation is turned on in the Supabase project.
    throw new Error('Please check your email to confirm your account before signing in.')
  }
  return data.user
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data.user
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Turn Supabase's error into a short message in plain words.
export function authErrorMessage(error, action) {
  const message = String(error?.message ?? '').toLowerCase()

  if (message.includes('invalid login credentials')) {
    return 'That email and password don’t match. Please try again.'
  }
  if (message.includes('already registered') || message.includes('already been registered')) {
    return 'An account with that email already exists. Try signing in instead.'
  }
  if (message.includes('password') && (message.includes('6') || message.includes('characters') || message.includes('length'))) {
    return 'Your password needs at least 6 characters.'
  }
  if (message.includes('email not confirmed')) {
    return 'Please confirm your email before signing in. Ask me to switch off email confirmation in Supabase if you need to.'
  }
  if (message.includes('rate limit') || message.includes('too many')) {
    return 'Too many tries. Please wait a minute and try again.'
  }
  if (message.includes('invalid email') || message.includes('unable to validate email')) {
    return 'That email address doesn’t look right. Please check it.'
  }
  if (message.includes('check your email')) {
    return 'Please check your email to confirm your account before signing in.'
  }
  return action === 'signup'
    ? 'We could not create your account. Please try again.'
    : 'We could not sign you in. Please try again.'
}
