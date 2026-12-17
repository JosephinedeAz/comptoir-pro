import Link from 'next/link';

type ItemId = 'tableau-de-bord' | 'mes-commandes' | 'commande-express' | 'mon-commercial' | 'mon-profil';

interface Props { actif: ItemId }

const items: { id: ItemId; label: string; href: string }[] = [
  { id: 'tableau-de-bord', label: 'Tableau de bord', href: '/espace/tableau-de-bord' },
  { id: 'mes-commandes', label: 'Mes commandes', href: '/espace/commandes' },
  { id: 'commande-express', label: 'Commande express', href: '/espace/commande-express' },
  { id: 'mon-commercial', label: 'Mon commercial', href: '/espace/commercial' },
  { id: 'mon-profil', label: 'Mon profil', href: '/espace/profil' },
];

export default function MenuEspaceClient({ actif }: Props) {
  return (
    <nav className="w-[260px] bg-creme-100 rounded-carte py-4 px-3 flex flex-col gap-1">
      <span className="text-petit text-encre-secondaire px-3 pb-2 block">Espace client</span>
      {items.map(item => (
        <Link
          key={item.id}
          href={item.href}
          aria-current={actif === item.id ? 'page' : undefined}
          className={[
            'flex items-center h-11 px-3 rounded-controle transition-colors duration-200',
            actif === item.id
              ? 'bg-vert-100 text-vert-700 text-[16px] font-semibold'
              : 'text-corps text-encre hover:bg-creme-200',
          ].join(' ')}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
