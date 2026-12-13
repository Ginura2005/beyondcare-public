'use server'

import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { revalidatePath } from 'next/cache'

export async function approveHome(homeId: string) {
  const supabaseAdmin = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { error } = await supabaseAdmin
    .from('homes')
    .update({ verified_at: new Date().toISOString() })
    .eq('id', homeId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/homes')
  revalidatePath('/admin')
  return { success: true }
}

export async function rejectHome(homeId: string) {
  const supabaseAdmin = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  // In this prototype, deleting the home or setting verified_at to a specific rejection flag.
  // We'll delete it to keep it simple, or perhaps there is a `status` column?
  // Our schema usually uses `verified_at = null` for pending. 
  // If we delete it, it removes it from the queue. Let's delete for now, or you could add a 'rejected' status.
  const { error } = await supabaseAdmin
    .from('homes')
    .delete()
    .eq('id', homeId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/homes')
  revalidatePath('/admin')
  return { success: true }
}
