import { Modal } from './Modal';

interface PokerHelpModalProps {
  open: boolean;
  onClose: () => void;
}

export function PokerHelpModal({ open, onClose }: PokerHelpModalProps) {
  return (
    <Modal title="Help" open={open} onClose={onClose}>
      <section style={{ marginBottom: 20 }}>
        <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 600 }}>Creating a room</h3>
        <p style={{ margin: 0, lineHeight: 1.45 }}>
          Enter a room name and a password (at least 5 characters). Pick a card set, then select which
          roles are allowed in the room. After that, choose <strong>your own</strong> role from those
          allowed roles — this is the role you join with as the creator.
        </p>
      </section>
      <section>
        <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 600 }}>Running a vote</h3>
        <p style={{ margin: 0, lineHeight: 1.45 }}>
          Everyone picks a card; the room creator can Reveal to show the votes. After reveal you see
          min, average and max for the round. Use the role filter to include only selected roles in
          those stats. Start a New round when you are ready for the next estimate.
        </p>
      </section>
    </Modal>
  );
}
