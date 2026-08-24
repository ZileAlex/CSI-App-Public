import { useNavigate } from 'react-router-dom';
import { ScreenHeader } from '../components/ScreenHeader';
import { Divider } from '../components/Divider';
import { List } from '../components/List';
import { ListButton } from '../components/ListButton';
import { Icon } from '../components/Icon';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="screen">
      <ScreenHeader
        title="CSI App"
        right={
          <button className="icon-button" onClick={() => navigate('/settings')} aria-label="Menu">
            <Icon name="menu" />
          </button>
        }
      />
      <Divider />
      <div className="screen__body">
        <List>
          <ListButton label="Poker" onClick={() => navigate('/poker')} />
          <ListButton label="Booking" onClick={() => navigate('/booking')} />
        </List>
      </div>
    </div>
  );
}
