import Link from 'next/link';

const colonnes = [
  {
    titre: null,
    logo: 'COMPTOIR PRO',
    description: 'Distributeur indépendant d\'équipement et de consommables CHR depuis 25 ans.',
    liens: [],
  },
  {
    titre: 'Catalogue',
    logo: null,
    description: null,
    liens: ['Vaisselle', 'Petit matériel', 'Hygiène', 'Emballages'],
  },
  {
    titre: 'Comptoir Pro',
    logo: null,
    description: null,
    liens: ['Nos services', 'Créer un compte', 'Contact'],
  },
  {
    titre: 'Aide',
    logo: null,
    description: null,
    liens: ['Livraison', 'Conditions de vente', 'Mentions légales'],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-encre px-[100px] py-14">
      <div className="grid grid-cols-4 gap-12">
        {colonnes.map((col, i) => (
          <div key={i} className="flex flex-col gap-3">
            {col.logo && (
              <span className="text-titre-03 font-semibold text-creme-100">{col.logo}</span>
            )}
            {col.description && (
              <p className="text-corps text-creme-200">{col.description}</p>
            )}
            {col.titre && (
              <span className="text-label font-medium text-creme-100">{col.titre}</span>
            )}
            {col.liens.map(lien => (
              <Link
                key={lien}
                href="#"
                className="text-corps text-creme-200 hover:text-creme-100 transition-colors duration-200"
              >
                {lien}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
