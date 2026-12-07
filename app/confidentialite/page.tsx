import Link from 'next/link';

export const metadata = {
  title: 'Politique de confidentialité | GIPE Villemandeur',
  description:
    'Comment le GIPE Villemandeur utilise et protège les données personnelles des parents, des adhérents et des visiteurs du site.',
};

const EMAIL = 'contact@gipevillemandeur.com';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-2xl shadow-sm p-6 space-y-3">
      <h2 className="text-2xl font-bold text-maroon">{title}</h2>
      {children}
    </section>
  );
}

export default function ConfidentialitePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-6 text-gray-700 leading-relaxed">
        <div>
          <h1 className="text-4xl font-bold text-maroon mb-2">Politique de confidentialité</h1>
          <div className="w-12 h-1 bg-gold rounded mb-4"></div>
          <p className="text-sm text-gray-500">Dernière mise à jour : 7 décembre 2026</p>
        </div>

        <p>
          Le GIPE Villemandeur (Groupement Indépendant de Parents d&apos;Élèves du collège Lucie Aubrac) est une
          association de bénévoles. Nous utilisons quelques données personnelles pour faire vivre l&apos;association
          et représenter les parents. Cette page explique lesquelles, pourquoi, avec qui elles sont partagées, combien
          de temps nous les gardons et comment exercer vos droits.
        </p>

        <Section title="Qui est responsable de vos données ?">
          <p>
            Le responsable du traitement est l&apos;association <strong>GIPE Villemandeur</strong>, représentée par
            son président. Pour toute question : <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
          <p>
            Les coordonnées complètes de l&apos;association figurent dans les{' '}
            <Link className="underline" href="/mentions-legales">mentions légales</Link>.
          </p>
        </Section>

        <Section title="Quelles données, et pourquoi ?">
          <h3 className="font-bold text-maroon">1. Le formulaire de contact</h3>
          <p>
            Votre nom, votre adresse e-mail, le sujet et votre message, uniquement pour vous répondre.
          </p>

          <h3 className="font-bold text-maroon pt-2">2. L&apos;adhésion à l&apos;association</h3>
          <p>
            Les nom, prénom, adresse e-mail, téléphone et adresse du parent, ainsi que le nom, le prénom et la classe
            de ses enfants scolarisés au collège. Elles servent à gérer les adhésions et les cotisations, à vous
            informer de la vie de l&apos;association et à organiser la représentation des parents (conseils de
            classe, conseil d&apos;administration). Si vous vous portez volontaire pour les conseils de classe, nous
            le notons aussi.
          </p>
          <p>Base légale : votre adhésion à l&apos;association.</p>

          <h3 className="font-bold text-maroon pt-2">3. Les questionnaires avant les conseils de classe</h3>
          <p>
            Le nom de l&apos;élève, sa classe et vos réponses ; et, seulement si vous les indiquez, votre téléphone
            ou votre e-mail pour être recontacté. Vos réponses servent à préparer le conseil de classe. Le nom de
            l&apos;élève n&apos;est transmis qu&apos;aux parents délégués de <strong>sa</strong> classe, pour le
            suivi ; en séance, les remarques sont présentées de façon <strong>anonyme et globale</strong>.
          </p>
          <p>Base légale : votre consentement, quand vous choisissez de répondre.</p>

          <h3 className="font-bold text-maroon pt-2">4. La visite du site</h3>
          <p>
            Le site n&apos;utilise ni outil de mesure d&apos;audience, ni publicité. Il ne demande aucun compte aux
            visiteurs.
          </p>
        </Section>

        <Section title="Qui voit vos données ?">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Les <strong>membres du bureau</strong> de l&apos;association, chacun selon son rôle (par exemple, le
              trésorier pour les cotisations).
            </li>
            <li>
              Les <strong>parents délégués</strong> d&apos;une classe, pour les réponses aux questionnaires de cette
              classe uniquement.
            </li>
          </ul>
          <p>
            Nous ne vendons ni ne louons vos données, et nous ne les utilisons jamais à des fins commerciales.
          </p>
          <p>Pour fonctionner, nous faisons appel à des prestataires qui traitent les données pour notre compte :</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>HelloAsso</strong> : formulaire d&apos;adhésion et paiement en ligne.</li>
            <li><strong>Formspree</strong> : acheminement des messages du formulaire de contact jusqu&apos;à notre boîte e-mail.</li>
            <li><strong>Supabase</strong> : base de données de l&apos;association.</li>
            <li><strong>Google Workspace</strong> : messagerie, carnet d&apos;adresses et documents de l&apos;association.</li>
            <li><strong>Resend</strong> : envoi des e-mails de l&apos;association.</li>
            <li><strong>Vercel</strong> et <strong>GitHub</strong> : hébergement de l&apos;outil de gestion et du site.</li>
          </ul>
          <p>
            Certains de ces prestataires sont situés hors de l&apos;Union européenne, notamment aux États-Unis. Ces
            transferts sont encadrés par les garanties prévues par le RGPD (décision d&apos;adéquation ou clauses
            contractuelles types de la Commission européenne).
          </p>
        </Section>

        <Section title="Combien de temps les gardons-nous ?">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Messages du formulaire de contact</strong> : le temps de traiter votre demande, puis au plus
              1 an.
            </li>
            <li>
              <strong>Données d&apos;adhésion</strong> : pendant l&apos;année scolaire de l&apos;adhésion, puis
              archivées jusqu&apos;à 3 ans après la dernière adhésion pour le suivi de l&apos;association. Les pièces
              comptables (reçus, cotisations) sont conservées 10 ans, comme l&apos;exige la loi.
            </li>
            <li>
              <strong>Réponses aux questionnaires</strong> : supprimées une fois transmises aux parents délégués, et
              au plus tard à la fin de l&apos;année scolaire. Rien n&apos;est archivé.
            </li>
          </ul>
        </Section>

        <Section title="Cookies">
          <p>
            Le site lui-même ne dépose aucun cookie publicitaire ni de mesure d&apos;audience. La page{' '}
            <Link className="underline" href="/adhesion">Adhérer</Link> affiche le formulaire de HelloAsso, qui peut
            utiliser ses propres cookies nécessaires au paiement : ils sont régis par la politique de confidentialité
            de HelloAsso.
          </p>
        </Section>

        <Section title="Vos droits">
          <p>
            Vous pouvez à tout moment demander à <strong>accéder</strong> à vos données, les{' '}
            <strong>corriger</strong>, les <strong>effacer</strong>, en <strong>limiter</strong> l&apos;usage, vous{' '}
            <strong>opposer</strong> à leur utilisation ou les <strong>récupérer</strong> (portabilité). Vous pouvez
            aussi retirer votre consentement pour les questionnaires, et demander à ne plus recevoir nos e-mails.
          </p>
          <p>
            Il suffit d&apos;écrire à <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>. Nous répondons
            dans un délai d&apos;un mois.
          </p>
          <p>
            Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL :{' '}
            <a className="underline" href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">
              www.cnil.fr/fr/plaintes
            </a>
            .
          </p>
        </Section>

        <Section title="Sécurité">
          <p>
            L&apos;accès à l&apos;outil de gestion de l&apos;association est réservé aux membres du bureau, avec un
            compte personnel et des droits limités à leur rôle. Les échanges avec le site et l&apos;outil de gestion
            sont chiffrés (HTTPS).
          </p>
        </Section>
      </div>
    </div>
  );
}
