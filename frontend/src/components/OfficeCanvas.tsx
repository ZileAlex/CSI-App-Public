import { Icon } from './Icon';
import type { DeskState, DeskStateDto, LayoutElementDto } from '../api/types';
import './OfficeCanvas.css';

const ELEMENT_ICONS: Record<string, string> = {
  WINDOW: 'window',
  DOOR: 'door',
  SHELF: 'shelf',
  SOFA: 'sofa',
  PLANT: 'plant',
  COOLER: 'cooler',
  BLACKBOARD: 'blackboard',
  WARDROBE: 'wardrobe',
  CASH: 'cash',
};

const DESK_LABELS: Record<DeskState, string> = {
  FREE: 'free',
  BOOKED: 'booked',
  ASSIGNED: 'assigned',
  OWN: 'yours',
};

interface OfficeCanvasProps {
  aspectWidth: number;
  aspectHeight: number;
  elements: LayoutElementDto[];
  desks: DeskStateDto[];
  selectedDeskId: number | null;
  onDeskClick: (desk: DeskStateDto) => void;
}

export function OfficeCanvas({
  aspectWidth,
  aspectHeight,
  elements,
  desks,
  selectedDeskId,
  onDeskClick,
}: OfficeCanvasProps) {
  return (
    <div className="office-canvas" style={{ aspectRatio: `${aspectWidth} / ${aspectHeight}` }}>
      {elements.map((el) => {
        const isWall = el.type === 'WALL';
        return (
          <div
            key={el.id}
            className={`office-canvas__element ${isWall ? 'office-canvas__element--wall' : ''}`}
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              width: `${el.width}%`,
              height: `${el.height}%`,
              transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
            }}
          >
            {!isWall && ELEMENT_ICONS[el.type] && <Icon name={ELEMENT_ICONS[el.type]} size={18} />}
            {!isWall && el.label && <span className="office-canvas__element-label">{el.label}</span>}
          </div>
        );
      })}
      {desks.map((desk) => {
        const isSelected = desk.state === 'FREE' && selectedDeskId === desk.id;
        const stateClass = isSelected ? 'selected' : desk.state.toLowerCase();
        return (
          <button
            key={desk.id}
            type="button"
            className={`office-canvas__desk office-canvas__desk--${stateClass}`}
            style={{
              left: `${desk.x}%`,
              top: `${desk.y}%`,
              width: `${desk.width}%`,
              height: `${desk.height}%`,
            }}
            onClick={() => onDeskClick(desk)}
          >
            <span className="office-canvas__desk-code">{desk.code}</span>
            <span className="office-canvas__desk-label">{isSelected ? 'selected' : DESK_LABELS[desk.state]}</span>
          </button>
        );
      })}
    </div>
  );
}
