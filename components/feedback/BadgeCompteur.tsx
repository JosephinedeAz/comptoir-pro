interface Props { nb: number }

export default function BadgeCompteur({ nb }: Props) {
  return (
    <span className="inline-flex items-center justify-center min-w-5 min-h-[22px] px-[6px] py-0.5 rounded-plein bg-terracotta-700 text-blanc text-[13px] font-semibold leading-none">
      {nb}
    </span>
  );
}
