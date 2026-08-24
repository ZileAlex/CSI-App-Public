import './CardRow.css';

interface CardRowProps {
  values: { id: number; value: string }[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  disabled?: boolean;
}

export function CardRow({ values, selectedId, onSelect, disabled }: CardRowProps) {
  return (
    <div className="card-row">
      {values.map((card) => (
        <button
          key={card.id}
          className={`card-tile ${selectedId === card.id ? 'card-tile--selected' : ''}`}
          onClick={() => onSelect(card.id)}
          disabled={disabled}
        >
          {card.value}
        </button>
      ))}
    </div>
  );
}
