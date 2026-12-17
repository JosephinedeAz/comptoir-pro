type TypeMessage = 'info' | 'alerte' | 'erreur' | 'succes';

interface Props {
  type: TypeMessage;
  children: React.ReactNode;
}

const config: Record<TypeMessage, { bg: string; text: string; icone: string; role?: string }> = {
  info: { bg: 'bg-vert-100', text: 'text-vert-700', icone: 'i' },
  alerte: { bg: 'bg-alerte-fond', text: 'text-alerte', icone: '⚠' },
  erreur: { bg: 'bg-erreur-fond', text: 'text-erreur', icone: '⚠', role: 'alert' },
  succes: { bg: 'bg-succes-fond', text: 'text-succes', icone: '✓', role: 'status' },
};

export default function Message({ type, children }: Props) {
  const { bg, text, icone, role } = config[type];
  return (
    <div
      role={role}
      className={`flex items-start gap-2 px-3 py-[10px] rounded-controle text-label font-medium ${bg} ${text}`}
    >
      <span aria-hidden="true" className="shrink-0 font-semibold">{icone}</span>
      <span>{children}</span>
    </div>
  );
}
