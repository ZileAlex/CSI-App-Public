import { Icon } from './Icon';
import type { ParticipantDto } from '../api/types';
import './ParticipantRow.css';

export function ParticipantRow({ participant }: { participant: ParticipantDto }) {
  return (
    <div className="participant-row">
      <span className="participant-row__text">
        <span className="participant-row__name">
          {participant.displayName}
        </span>
        <span className="participant-row__status text-muted">{participant.status || participant.roleName}</span>
      </span>
      <span className="participant-row__vote">
        {participant.voteStatus === 'NONE' && <Icon name="vote-cross" />}
        {participant.voteStatus === 'VOTED' && <Icon name="vote-check" />}
        {participant.voteStatus === 'REVEALED' && <span className="participant-row__value">{participant.revealedValue}</span>}
      </span>
    </div>
  );
}
