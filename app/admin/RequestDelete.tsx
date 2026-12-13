'use client';
import { useActionState } from 'react';
import { deleteRequest } from './request-actions';
import s from './admin.module.css';

export default function RequestDelete({ id, version }: { id: string; version: string }) {
  const [state, action, pending] = useActionState(deleteRequest.bind(null, id), { error: '' });
  return <details className={s.dangerZone}>
    <summary>Supprimer cette demande</summary>
    <p>Cette action est définitive : la demande et vos notes privées seront effacées. Les e-mails d’alerte déjà reçus restent dans vos messageries ; supprimez-les aussi si la personne demande l’effacement de ses données.</p>
    <form action={action}>
      <input type="hidden" name="version" value={version}/>
      <label className={s.check}><input type="checkbox" name="confirm" value="yes" required/>Je confirme la suppression de cette demande.</label>
      {state.error && <p role="alert" className={s.error}>{state.error}</p>}
      <button type="submit" className={s.danger} disabled={pending}>{pending ? 'Suppression…' : 'Supprimer définitivement'}</button>
    </form>
  </details>;
}
