import { createClient } from '@supabase/supabase-js'

// The connection to the Supabase project. These two values are safe to have
// in the web page: the database rules (row level security) decide what each
// signed-in person is allowed to see and change.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
