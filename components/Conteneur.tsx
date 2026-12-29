export default function Conteneur({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full mx-auto max-w-[1392px] px-10">
      {children}
    </div>
  );
}
