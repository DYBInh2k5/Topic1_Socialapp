interface AvatarProps {
  initials: string;
  color: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  withRing?: boolean;
}

const sizeMap = {
  sm: { outer: 'w-[60px] h-[60px]', inner: 'w-[54px] h-[54px]', text: 'text-sm font-bold' },
  md: { outer: 'w-11 h-11', inner: 'w-11 h-11', text: 'text-sm font-bold' },
  lg: { outer: 'w-20 h-20', inner: 'w-20 h-20', text: 'text-2xl font-bold' },
};

export default function Avatar({ initials, color, size = 'md', onClick, withRing = false }: AvatarProps) {
  const sizes = sizeMap[size];

  if (withRing) {
    return (
      <div
        className={`${sizes.outer} rounded-full border-2 border-accent flex items-center justify-center flex-shrink-0 cursor-pointer`}
        onClick={onClick}
      >
        <div
          className={`${sizes.inner} rounded-full flex items-center justify-center`}
          style={{ backgroundColor: color, width: '54px', height: '54px' }}
        >
          <span className={`${sizes.text} text-white`}>{initials}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${sizes.outer} rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer`}
      style={{ backgroundColor: color }}
      onClick={onClick}
    >
      <span className={`${sizes.text} text-white`}>{initials}</span>
    </div>
  );
}
