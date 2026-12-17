interface Props { size?: number; className?: string }

export default function Panier({ size = 24, className }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M2 3H5L7.4 14.2C7.47013 14.5439 7.65864 14.8523 7.93271 15.0716C8.20679 15.2909 8.54908 15.4071 8.9 15.4H17.6C17.9373 15.4122 18.2689 15.3102 18.5411 15.1106C18.8133 14.911 19.0102 14.6254 19.1 14.3L21 7H6.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10.8 19.5C10.8 20.218 10.218 20.8 9.5 20.8C8.782 20.8 8.2 20.218 8.2 19.5C8.2 18.782 8.782 18.2 9.5 18.2C10.218 18.2 10.8 18.782 10.8 19.5Z" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M18.3 19.5C18.3 20.218 17.718 20.8 17 20.8C16.282 20.8 15.7 20.218 15.7 19.5C15.7 18.782 16.282 18.2 17 18.2C17.718 18.2 18.3 18.782 18.3 19.5Z" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}
