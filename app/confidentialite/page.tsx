import type { Metadata } from 'next';
import { SITE_URL, PROFILE_IMAGE_URL, PROFILE_IMAGE_ALT } from '../../lib/site-profile';
import styles from './confidentialite.module.css';

const title = 'Politique de confidentialité / Manassé Mukendi';
const description = 'Quelles informations ce site recueille, pourquoi, qui les reçoit et comment demander leur consultation, leur correction ou leur suppression.';
const url = `${SITE_URL}/confidentialite`;
const email = 'contact@manasse-mukendi.com';

// The root layout points to the home page: this page needs its own address.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'fr_CD', url, siteName: 'Manassé Mukendi', title, description, images: [{ url: PROFILE_IMAGE_URL, alt: PROFILE_IMAGE_ALT }] },
  twitter: { card: 'summary', title, description, images: [{ url: PROFILE_IMAGE_URL, alt: PROFILE_IMAGE_ALT }] },
};

// Keep this text in step with app/api/contact, lib/contact-notification.ts and PublicAnalytics.tsx.
export default function PrivacyPage() {
  return <div className={styles.page}>
    <header className={styles.header}>
      <a href="/">Manassé Mukendi</a>
      <a href="/#contact">Présenter mon projet</a>
    </header>
    <main className={styles.content}>
      <h1>Politique de confidentialité</h1>
      <p className={styles.updated}>Mise à jour le <time dateTime="2026-12-12">12 décembre 2026</time></p>
      <p className={styles.lead}>Vos informations servent à traiter votre demande et à vous répondre. Je ne les vends pas et je ne les publie pas.</p>

      <section>
        <h2>Qui est responsable de vos données ?</h2>
        <p>Manassé Mukendi, consultant en marketing et communication digitale. Pour toute question : <a href={`mailto:${email}`}>{email}</a>.</p>
      </section>

      <section>
        <h2>Les informations que vous envoyez</h2>
        <p>Le formulaire de contact recueille votre nom, votre adresse e-mail, votre numéro de téléphone ou WhatsApp, le service qui vous intéresse et la description de votre projet. Tous ces champs sont nécessaires pour que je puisse comprendre votre besoin et vous recontacter.</p>
        <p>Rien n’est envoyé avant que vous ayez relu et confirmé votre demande. Évitez d’y indiquer des mots de passe, des données bancaires ou d’autres informations sensibles.</p>
        <p>Si vous m’écrivez directement par e-mail ou sur WhatsApp, je reçois les informations que vous choisissez d’y partager.</p>
      </section>

      <section>
        <h2>Les informations techniques</h2>
        <ul>
          <li><strong>Protection contre les envois abusifs.</strong> À l’envoi du formulaire, votre adresse IP et votre adresse e-mail sont transformées en codes qui ne permettent pas de les relire, pour limiter le nombre de demandes par heure. Ces codes sont effacés à la première nouvelle demande reçue après 24 heures.</li>
          <li><strong>Mesure d’audience.</strong> Vercel Web Analytics compte les visites de manière globale, par exemple les pages vues, le pays ou le type d’appareil, sans déposer de cookie.</li>
          <li><strong>Google Tag Manager.</strong> Ce service est chargé sur le site, ce qui transmet à Google des données de connexion comme votre adresse IP. À la date de mise à jour de cette page, aucune balise de mesure ou de publicité n’y est active.</li>
        </ul>
        <p>Le site public ne dépose pas lui-même de cookie. Si cela change, cette page sera mise à jour et votre accord vous sera demandé lorsqu’il est nécessaire.</p>
      </section>

      <section>
        <h2>Qui reçoit vos informations ?</h2>
        <p>Je suis la seule personne à consulter vos demandes. Le site s’appuie sur des prestataires techniques qui traitent les données pour fonctionner :</p>
        <ul>
          <li><strong>Vercel</strong> héberge le site ;</li>
          <li><strong>Supabase</strong> conserve les demandes dans une base de données à accès privé ;</li>
          <li><strong>Resend ou FormSubmit</strong> me transmet votre demande par e-mail ;</li>
          <li><strong>Google</strong> fournit ma messagerie et Google Tag Manager.</li>
        </ul>
        <p>Si nous échangeons sur WhatsApp, Meta traite aussi ces échanges selon ses propres règles. Ces prestataires peuvent traiter des données en dehors de votre pays.</p>
      </section>

      <section>
        <h2>Combien de temps sont-elles conservées ?</h2>
        <p>Je conserve votre demande le temps de la traiter et d’assurer le suivi de nos échanges. Si nous travaillons ensemble, certaines informations peuvent être gardées plus longtemps pour la facturation et mes obligations légales. Vous pouvez demander la suppression de votre demande à tout moment.</p>
      </section>

      <section>
        <h2>Vos droits</h2>
        <p>Vous pouvez me demander de consulter, corriger ou supprimer vos informations, ou vous opposer à leur utilisation. Écrivez à <a href={`mailto:${email}?subject=${encodeURIComponent('Mes données personnelles')}`}>{email}</a> depuis l’adresse utilisée dans le formulaire, en indiquant si possible la référence de votre demande.</p>
        <p>Selon votre pays de résidence, vous pouvez aussi saisir l’autorité chargée de la protection des données.</p>
      </section>
    </main>
    <footer className={styles.footer}><a href="/">Retour à l’accueil</a></footer>
  </div>;
}
