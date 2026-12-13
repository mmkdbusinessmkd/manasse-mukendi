'use server';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '../../lib/admin/supabase';
import { getRequest } from '../../lib/admin/requests';
import { notifyRequestOwner } from '../../lib/contact-notification';

export type FollowUpState = { error: string; saved: boolean; version: string };
export type NotificationState = { error: string; accepted: boolean };
export type DeleteState = { error: string };
export async function resendRequestNotification(id: string, _previous: NotificationState): Promise<NotificationState> {
  // getRequest authenticates the owner and checks the request belongs to that account.
  const request = await getRequest(id);
  const result = await notifyRequestOwner(request.id, request, { idempotencyKey: `contact-request/${request.id}/manual/${randomUUID()}` });
  if (result.reason === 'configuration') return { accepted: false, error: 'Le service d’e-mail doit être activé dans les réglages privés. La demande reste enregistrée.' };
  if (!result.accepted) return { accepted: false, error: result.reason === 'activation_required'
    ? 'Le service d’e-mail demande une activation. Vérifiez vos boîtes de réception.'
    : 'Le service d’e-mail est momentanément indisponible. La demande reste enregistrée ; vous pourrez réessayer.' };
  return { accepted: true, error: '' };
}
const schema = z.object({ id: z.string().uuid(), status: z.enum(['nouveau', 'en_cours', 'contacte', 'archive']), notes: z.string().trim().max(5000), version: z.iso.datetime({ offset: true }) });
export async function updateRequest(id: string, previous: FollowUpState, form: FormData): Promise<FollowUpState> {
  const { db, user } = await requireAdmin();
  const result = schema.safeParse({ id, status: form.get('status'), notes: form.get('notes'), version: previous.version });
  if (!result.success) return { ...previous, saved: false, error: 'Vérifiez le statut et la longueur de la note.' };
  const { status, notes, version } = result.data;
  const { data, error } = await db.from('contact_requests').update({ status, notes }).eq('id', id).eq('owner_id', user.id).eq('updated_at', version).select('updated_at').maybeSingle();
  if (error) return { ...previous, saved: false, error: 'Le suivi n’a pas pu être enregistré. Réessayez.' };
  if (!data) return { ...previous, saved: false, error: 'Cette fiche a changé. Rechargez-la avant de modifier le suivi.' };
  revalidatePath('/admin/demandes', 'layout'); revalidatePath('/admin');
  return { error: '', saved: true, version: data.updated_at };
}
const deletion = z.object({ id: z.string().uuid(), confirm: z.literal('yes'), version: z.iso.datetime({ offset: true }) });
export async function deleteRequest(id: string, _previous: DeleteState, form: FormData): Promise<DeleteState> {
  const { db, user } = await requireAdmin();
  const result = deletion.safeParse({ id, confirm: form.get('confirm'), version: form.get('version') });
  if (!result.success) return { error: 'Cochez la confirmation avant de supprimer.' };
  const { data, error } = await db.from('contact_requests').delete().eq('id', id).eq('owner_id', user.id).eq('updated_at', result.data.version).select('id').maybeSingle();
  // 42501: the deletion rule (202612120001) has not been applied to the database.
  if (error?.code === '42501') return { error: 'La suppression n’est pas encore autorisée dans la base de données. La demande est conservée.' };
  if (error) return { error: 'La suppression n’a pas pu être confirmée. Rechargez la page pour vérifier avant de réessayer.' };
  if (!data) return { error: 'Cette fiche a changé ou a déjà été supprimée. Rechargez la page avant de réessayer.' };
  revalidatePath('/admin/demandes', 'layout'); revalidatePath('/admin');
  redirect('/admin/demandes');
}
