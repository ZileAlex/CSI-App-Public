import { useState } from 'react';
import { BASE_PATH } from '../config';

interface IconProps {
  name: string;
  size?: number;
  alt?: string;
  className?: string;
}

export function Icon({ name, size = 20, alt = '', className }: IconProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className={className} style={{ width: size, height: size, display: 'inline-block' }} />;
  }

  return (
    <img
      src={`${BASE_PATH}icons/${name}.svg`}
      alt={alt}
      width={size}
      height={size}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
