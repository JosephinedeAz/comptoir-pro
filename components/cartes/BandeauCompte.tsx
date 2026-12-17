import Bouton from '../boutons/Bouton';

interface Props {
  fond?: 'creme' | 'vert';
  titre?: string;
  href?: string;
}

export default function BandeauCompte({
  fond = 'creme',
  titre = 'Rejoignez nos 1 500 clients professionnels',
  href = '/creer-un-compte',
}: Props) {
  return (
    <div
      className={[
        'w-full rounded-bloc px-12 py-10 flex items-center justify-between gap-10',
        fond === 'vert' ? 'bg-vert-100' : 'bg-creme-200',
      ].join(' ')}
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-titre-01 font-semibold text-encre">{titre}</h2>
        <p className="text-corps-l text-encre-secondaire">
          Vos prix négociés · un commercial attitré · vos commandes habituelles en un clic
        </p>
      </div>
      <Bouton variante="cta" href={href}>
        Créer un compte
      </Bouton>
    </div>
  );
}
