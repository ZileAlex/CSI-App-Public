import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ScreenHeader } from '../../components/ScreenHeader';
import { Divider } from '../../components/Divider';
import { List } from '../../components/List';
import { ListButton } from '../../components/ListButton';
import { Icon } from '../../components/Icon';
import { fetchOffices } from '../../api/bookingApi';

export function OfficeListPage() {
  const navigate = useNavigate();
  const { data: offices } = useQuery({ queryKey: ['offices'], queryFn: fetchOffices });

  return (
    <div className="screen">
      <ScreenHeader
        title="Booking"
        right={
          <button className="icon-button" onClick={() => navigate('/')} aria-label="Home">
            <Icon name="back" />
          </button>
        }
      />
      <Divider />
      <div className="screen__body">
        {offices && offices.length > 0 ? (
          <List>
            {offices.map((office) => (
              <ListButton
                key={office.id}
                label={office.name}
                onClick={() => navigate(`/booking/offices/${office.id}`)}
              />
            ))}
          </List>
        ) : (
          <div style={{ padding: 16 }} className="text-muted">
            No offices yet
          </div>
        )}
      </div>
    </div>
  );
}
