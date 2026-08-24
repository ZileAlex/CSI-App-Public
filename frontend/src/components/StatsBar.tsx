import './StatsBar.css';

export interface RoundStats {
  minValue: string | null;
  maxValue: string | null;
  average: number;
}

export function StatsBar({ stats }: { stats: RoundStats }) {
  return (
    <div className="stats-bar">
      <span className="stats-bar__edge">{stats.minValue ?? '-'}</span>
      <span className="stats-bar__line" />
      <span className="stats-bar__avg">{stats.average}</span>
      <span className="stats-bar__line" />
      <span className="stats-bar__edge">{stats.maxValue ?? '-'}</span>
    </div>
  );
}
