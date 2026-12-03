import { createClient } from '@/lib/supabase/server'
import { getOwner } from '@/lib/page-data'

// The signed-in person, but only if they own this site. getUser() asks Supabase whether the sign-in is
// genuine; getSession() would simply believe the cookie.
export async function getSignedInSiteOwner() {
  const { data: { user } } = await (await createClient()).auth.getUser()
  if (!user) return null
  const owner = await getOwner()
  return owner && owner.user_id === user.id ? owner : null
}
