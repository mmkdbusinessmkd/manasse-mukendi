import type { Metadata } from 'next';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page introuvable / Manassé Mukendi',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <main className={styles.page}>
    <p className={styles.code}>Erreur 404</p>
    <h1>Cette page est introuvable.</h1>
    <p className={styles.text}>Le lien est peut-être incorrect ou la page a été déplacée. Vous pouvez revenir à l’accueil ou me présenter votre projet.</p>
    <div className={styles.links}><a href="/">Retour à l’accueil</a><a href="/#contact">Présenter mon projet</a></div>
  </main>;
}
