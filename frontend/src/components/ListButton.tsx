import type { ReactNode } from 'react';
import { Icon } from './Icon';
import './ListButton.css';

interface ListButtonProps {
  label: string;
  sublabel?: string;
  rightIcon?: string | null;
  rightSlot?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export function ListButton({ label, sublabel, rightIcon = 'chevron-right', rightSlot, onClick, disabled }: ListButtonProps) {
  return (
    <button className="list-button" onClick={onClick} disabled={disabled}>
      <span className="list-button__text">
        <span className="list-button__label">{label}</span>
        {sublabel && <span className="list-button__sublabel">{sublabel}</span>}
      </span>
      {rightSlot ?? (rightIcon && <Icon name={rightIcon} />)}
    </button>
  );
}
