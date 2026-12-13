'use server';

import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

export async function createGiving(
  homeId: string, 
  amountLkr: number, 
  frequency: 'once' | 'monthly' | 'quarterly',
  childSupportReferenceId: string | null = null
) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('givings')
    .insert({
      patron_id: user.id,
      home_id: homeId,
      amount_lkr: amountLkr,
      frequency: frequency,
      status: 'active',
      child_support_reference_id: childSupportReferenceId
    });

  if (error) {
    console.error('Error creating giving:', error);
    return { error: error.message };
  }

  return { success: true };
}
