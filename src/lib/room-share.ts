import { getSupabaseAdmin } from '@/lib/supabase-admin'

type Db = ReturnType<typeof getSupabaseAdmin>

/**
 * The display names of every other invite sharing this one's room.
 *
 * Invites sharing a room_share_id describe one physical room between them, so
 * they all carry the same room_counts and each answers its yes/no separately.
 * Any number can share: two singles in a double, three in the garden triple.
 *
 * Only display names are ever returned. Ids and passcodes must not reach the
 * guest, who is a different household with their own login.
 *
 * Ordered by name so the list reads the same on every page load rather than
 * shuffling with whatever order Postgres feels like returning.
 */
export async function getRoomShareNames(
  db: Db,
  roomShareId: string | null | undefined,
  selfInviteId: string,
): Promise<string[]> {
  if (!roomShareId) return []

  const { data } = await db
    .from('invites')
    .select('display_name')
    .eq('room_share_id', roomShareId)
    .neq('id', selfInviteId)
    .order('display_name', { ascending: true })

  return ((data ?? []) as { display_name: string }[]).map(r => r.display_name)
}
