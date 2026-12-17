import Bouton from '../boutons/Bouton';

export default function BandeauCompte() {
  return (
    <div className="w-full bg-creme-200 rounded-bloc px-12 py-10 flex items-center justify-between gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-titre-01 font-semibold text-encre">
          Rejoignez nos 1 500 clients professionnels
        </h2>
        <p className="text-corps-l text-encre-secondaire">
          Vos prix négociés · un commercial attitré · vos commandes habituelles en un clic
        </p>
      </div>
      <Bouton variante="cta" href="/creer-un-compte">
        Créer un compte
      </Bouton>
    </div>
  );
}
