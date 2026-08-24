import type { ReactNode } from 'react';

interface ScreenHeaderProps {
  left?: ReactNode;
  title: string;
  sublabel?: string;
  right?: ReactNode;
}

export function ScreenHeader({ left, title, sublabel, right }: ScreenHeaderProps) {
  return (
    <div className="screen__header">
      <span style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        {left}
        <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <span className="screen__header-title">{title}</span>
          {sublabel && <span className="screen__header-sub">{sublabel}</span>}
        </span>
      </span>
      {right}
    </div>
  );
}
